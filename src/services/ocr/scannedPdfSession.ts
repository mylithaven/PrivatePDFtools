import { ToolkitError, normalizeError } from '../../lib/errors';
import { loadPdfJs, mapPdfJsError, openPdfJsDocument } from '../pdfService';
import type { ScannedPdfOcrPage, ScannedPdfOcrResult } from './ocrConfig';
import type { OcrWorkerSession } from './ocrSession';

export interface ScannedPdfPageProgress {
  phase: 'rendering' | 'recognizing' | 'done';
  pageNumber: number;
  totalPages: number;
  pageProgress: number;
}

export interface RunScannedPdfWithSessionOptions {
  dpi?: number;
  password?: string;
  signal?: AbortSignal;
  onPageProgress?: (info: ScannedPdfPageProgress) => void;
}

/**
 * Renders one PDF page at a time to a temporary canvas, runs OCR on the
 * provided reused Tesseract worker session, and immediately frees every page
 * and canvas buffer after recognition (PERF-1, PERF-2, PRIV-6).
 * Does NOT terminate the shared session — the caller/hook owns its lifecycle.
 */
export async function runScannedPdfWithSession(
  file: File,
  session: OcrWorkerSession,
  options: RunScannedPdfWithSessionOptions = {}
): Promise<ScannedPdfOcrResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }
  if (options.signal?.aborted) {
    throw new DOMException('OCR cancelled.', 'AbortError');
  }

  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;
  let pdfDoc: Awaited<ReturnType<typeof import('pdfjs-dist').getDocument>['promise']> | null = null;

  const ensureNotAborted = () => {
    if (options.signal?.aborted) {
      throw new DOMException('OCR cancelled.', 'AbortError');
    }
  };

  try {
    pdfjs = await loadPdfJs();
    ensureNotAborted();

    const buffer = await file.arrayBuffer();
    ensureNotAborted();

    loadingTask = openPdfJsDocument(pdfjs, new Uint8Array(buffer), options.password);
    pdfDoc = await loadingTask.promise;
    ensureNotAborted();

    const totalPages = pdfDoc.numPages;
    const dpi = Math.max(72, Math.min(300, options.dpi ?? 200));
    const scale = dpi / 72;

    const pages: ScannedPdfOcrPage[] = [];
    let characterCount = 0;
    let wordCount = 0;
    let confidenceSum = 0;

    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      ensureNotAborted();

      options.onPageProgress?.({
        phase: 'rendering',
        pageNumber,
        totalPages,
        pageProgress: 0,
      });

      const page = await pdfDoc.getPage(pageNumber);
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(viewport.width));
      canvas.height = Math.max(1, Math.round(viewport.height));

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        page.cleanup();
        canvas.width = 0;
        canvas.height = 0;
        throw new ToolkitError(
          'FILE_TOO_LARGE',
          'Not enough browser memory to render this page at the selected DPI.'
        );
      }

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      try {
        await page.render({ canvas, viewport }).promise;
      } finally {
        page.cleanup();
      }

      if (options.signal?.aborted) {
        canvas.width = 0;
        canvas.height = 0;
        throw new DOMException('OCR cancelled.', 'AbortError');
      }

      options.onPageProgress?.({
        phase: 'recognizing',
        pageNumber,
        totalPages,
        pageProgress: 0,
      });

      let pageResult;
      try {
        pageResult = await session.recognize(canvas, (pct) => {
          if (options.signal?.aborted) return;
          options.onPageProgress?.({
            phase: 'recognizing',
            pageNumber,
            totalPages,
            pageProgress: Math.max(0, Math.min(100, Math.round(pct))),
          });
        });
      } finally {
        canvas.width = 0;
        canvas.height = 0;
      }

      ensureNotAborted();

      pages.push({
        pageNumber,
        text: pageResult.text,
        confidence: pageResult.confidence,
      });
      characterCount += pageResult.characterCount;
      wordCount += pageResult.wordCount;
      confidenceSum += pageResult.confidence;
    }

    const avgConfidence = totalPages > 0 ? Math.round(confidenceSum / totalPages) : 0;
    options.onPageProgress?.({
      phase: 'done',
      pageNumber: totalPages,
      totalPages,
      pageProgress: 100,
    });

    return {
      pages,
      pageCount: totalPages,
      confidence: avgConfidence,
      wordCount,
      characterCount,
      hasText: characterCount > 0,
    };
  } catch (err) {
    if (options.signal?.aborted || (err instanceof Error && err.name === 'AbortError')) {
      throw new DOMException('OCR cancelled.', 'AbortError');
    }
    if (pdfjs) {
      throw mapPdfJsError(err, pdfjs, Boolean(options.password));
    }
    throw normalizeError(err);
  } finally {
    if (pdfDoc) {
      try {
        await pdfDoc.cleanup();
      } catch {
        // Ignore cleanup errors
      }
    }
    if (loadingTask) {
      try {
        await loadingTask.destroy();
      } catch {
        // Ignore destroy errors
      }
    }
  }
}
