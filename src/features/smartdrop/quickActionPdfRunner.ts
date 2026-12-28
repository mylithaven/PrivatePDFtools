import { ToolkitError, normalizeError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import {
  compressPdf,
  imagesToPdf,
  mergePdfFiles,
  splitPdfEveryPage,
} from '../../services/pdfService';
import type {
  PdfQuickWorkerRequest,
  PdfQuickWorkerResponse,
} from '../../workers/pdfQuick.worker';
import type { QuickActionSettings } from './quickActionConfig';
import type { QuickActionOutputItemMeta } from './quickActionNaming';

export interface QuickActionProcessedItem extends QuickActionOutputItemMeta {
  id: string;
  blob: Blob;
  originalSize: number;
  newSize: number;
  targetMet?: boolean;
}

export interface QuickActionProgress {
  percent: number;
  currentFile: number;
  totalFiles: number;
  detail: string;
}

export interface QuickActionRunResult {
  items: QuickActionProcessedItem[];
  totalOriginalSize: number;
  totalNewSize: number;
}

export class QuickActionCancelledError extends Error {
  constructor() {
    super('Cancelled');
    this.name = 'QuickActionCancelledError';
  }
}

export function isQuickActionCancelledError(err: unknown): boolean {
  if (err instanceof QuickActionCancelledError) return true;
  if (err instanceof Error && err.message.toLowerCase().includes('cancel')) return true;
  return false;
}

export function checkQuickActionAborted(signal?: AbortSignal): void {
  if (signal?.aborted) {
    throw new QuickActionCancelledError();
  }
}

function supportsPdfQuickWorker(): boolean {
  return typeof window !== 'undefined' && typeof Worker !== 'undefined';
}

async function runPdfQuickFallback(
  req: PdfQuickWorkerRequest,
  onProgress: (p: QuickActionProgress) => void,
  signal?: AbortSignal
): Promise<QuickActionProcessedItem[]> {
  checkQuickActionAborted(signal);

  if (req.type === 'merge') {
    const totalOriginal = req.files.reduce((s, f) => s + f.size, 0);
    const merged = await mergePdfFiles(req.files, (pct, msg) => {
      onProgress({
        percent: pct,
        currentFile: 1,
        totalFiles: req.files.length,
        detail: msg,
      });
    });
    checkQuickActionAborted(signal);
    const firstStem = getBaseName(req.files[0].name, {
      extension: '.pdf',
      fallback: 'merged',
      sanitize: true,
    });
    return [
      {
        id: 'merged-0',
        stem: firstStem,
        ext: 'pdf',
        sourceName: req.files[0].name,
        blob: merged.blob,
        originalSize: totalOriginal,
        newSize: merged.blob.size,
        totalPages: merged.pageCount,
      },
    ];
  }

  if (req.type === 'images-to-pdf') {
    const totalOriginal = req.files.reduce((s, f) => s + f.size, 0);
    const pdf = await imagesToPdf(
      req.files,
      { pageSize: req.pageSize, marginPt: req.marginPt },
      (pct, msg) => {
        onProgress({
          percent: pct,
          currentFile: 1,
          totalFiles: req.files.length,
          detail: msg,
        });
      }
    );
    checkQuickActionAborted(signal);
    const firstStem = getBaseName(req.files[0].name, { fallback: 'images', sanitize: true });
    return [
      {
        id: 'combined-0',
        stem: firstStem,
        ext: 'pdf',
        sourceName: req.files[0].name,
        blob: pdf.blob,
        originalSize: totalOriginal,
        newSize: pdf.blob.size,
        totalPages: pdf.pageCount,
      },
    ];
  }

  const items: QuickActionProcessedItem[] = [];
  for (let fileIdx = 0; fileIdx < req.files.length; fileIdx += 1) {
    checkQuickActionAborted(signal);
    const file = req.files[fileIdx];
    const pages = await splitPdfEveryPage(file, (pct) => {
      const span = 100 / req.files.length;
      onProgress({
        percent: Math.round(fileIdx * span + (pct / 100) * span),
        currentFile: fileIdx + 1,
        totalFiles: req.files.length,
        detail: file.name,
      });
    });
    checkQuickActionAborted(signal);
    const stem = getBaseName(file.name, { extension: '.pdf', fallback: 'document', sanitize: true });
    const approxOrig =
      pages.length > 0 ? Math.max(1, Math.round(file.size / pages.length)) : file.size;

    pages.forEach((p, pageIdx) => {
      items.push({
        id: `split-${fileIdx}-${pageIdx}`,
        stem,
        ext: 'pdf',
        sourceName: file.name,
        blob: p.blob,
        originalSize: approxOrig,
        newSize: p.blob.size,
        pageNumber: pageIdx + 1,
        totalPages: pages.length,
      });
    });
  }
  return items;
}

export async function runInPdfQuickWorker(
  req: PdfQuickWorkerRequest,
  onProgress: (p: QuickActionProgress) => void,
  signal?: AbortSignal
): Promise<QuickActionRunResult> {
  checkQuickActionAborted(signal);

  const buildResult = (items: QuickActionProcessedItem[]): QuickActionRunResult => {
    const totalOriginalSize =
      req.type === 'split'
        ? req.files.reduce((s, f) => s + f.size, 0)
        : items.reduce((s, item) => s + item.originalSize, 0);
    const totalNewSize = items.reduce((s, item) => s + item.newSize, 0);
    return { items, totalOriginalSize, totalNewSize };
  };

  if (!supportsPdfQuickWorker()) {
    const items = await runPdfQuickFallback(req, onProgress, signal);
    return buildResult(items);
  }

  let worker: Worker;
  try {
    worker = new Worker(new URL('../../workers/pdfQuick.worker.ts', import.meta.url), {
      type: 'module',
    });
  } catch {
    const items = await runPdfQuickFallback(req, onProgress, signal);
    return buildResult(items);
  }

  return new Promise<QuickActionRunResult>((resolve, reject) => {
    let settled = false;

    const cleanup = () => {
      signal?.removeEventListener('abort', handleAbort);
    };

    const handleAbort = () => {
      if (settled) return;
      settled = true;
      worker.terminate();
      cleanup();
      reject(new QuickActionCancelledError());
    };

    signal?.addEventListener('abort', handleAbort, { once: true });

    worker.onmessage = (event: MessageEvent<PdfQuickWorkerResponse>) => {
      if (settled) return;
      const msg = event.data;
      if (msg.type === 'progress') {
        onProgress({
          percent: msg.progress,
          currentFile: msg.currentFile,
          totalFiles: msg.totalFiles,
          detail: msg.detail,
        });
      } else if (msg.type === 'done') {
        settled = true;
        worker.terminate();
        cleanup();
        onProgress({
          percent: 100,
          currentFile: req.files.length,
          totalFiles: req.files.length,
          detail: '',
        });
        const items: QuickActionProcessedItem[] = msg.outputs.map((out, idx) => ({
          id: `pdf-out-${idx}`,
          stem: out.stem,
          ext: out.ext,
          sourceName: out.sourceName,
          blob: out.blob,
          originalSize: out.originalSize,
          newSize: out.blob.size,
          pageNumber: out.pageNumber,
          totalPages: out.totalPages,
        }));
        resolve(buildResult(items));
      } else if (msg.type === 'error') {
        settled = true;
        worker.terminate();
        cleanup();
        reject(normalizeError(new Error(msg.message)));
      }
    };

    worker.onerror = () => {
      if (settled) return;
      settled = true;
      worker.terminate();
      cleanup();
      runPdfQuickFallback(req, onProgress, signal).then(
        (items) => resolve(buildResult(items)),
        reject
      );
    };

    worker.postMessage(req);
  });
}

export async function runPdfCompressOneByOne(
  files: readonly File[],
  settings: QuickActionSettings,
  onProgress: (p: QuickActionProgress) => void,
  signal?: AbortSignal
): Promise<QuickActionRunResult> {
  const items: QuickActionProcessedItem[] = [];
  const dpi = settings.pdfCompressMode === 'compact' ? 100 : 120;
  const quality = settings.pdfCompressMode === 'compact' ? 0.55 : 0.72;
  const targetSizeBytes =
    settings.pdfCompressMode === 'target'
      ? Math.max(20, Math.round(settings.pdfTargetKb)) * 1024
      : undefined;

  for (let i = 0; i < files.length; i += 1) {
    checkQuickActionAborted(signal);
    const file = files[i];
    const startPct = Math.round((i / files.length) * 100);
    const span = 100 / files.length;

    try {
      const compressed = await compressPdf(
        file,
        { dpi, quality, targetSizeBytes, signal },
        (subPct) => {
          onProgress({
            percent: Math.min(99, Math.round(startPct + (subPct / 100) * span)),
            currentFile: i + 1,
            totalFiles: files.length,
            detail: file.name,
          });
        }
      );
      checkQuickActionAborted(signal);

      items.push({
        id: `pdf-cmp-${i}`,
        stem: getBaseName(file.name, { extension: '.pdf', fallback: 'document', sanitize: true }),
        ext: 'pdf',
        sourceName: file.name,
        blob: compressed.blob,
        originalSize: compressed.originalSize,
        newSize: compressed.compressedSize,
        targetMet: compressed.targetMet,
      });
    } catch (err) {
      if (signal?.aborted) {
        throw new QuickActionCancelledError();
      }
      throw err instanceof ToolkitError ? err : normalizeError(err);
    }
  }

  onProgress({
    percent: 100,
    currentFile: files.length,
    totalFiles: files.length,
    detail: '',
  });

  const totalOriginalSize = items.reduce((s, item) => s + item.originalSize, 0);
  const totalNewSize = items.reduce((s, item) => s + item.newSize, 0);
  return { items, totalOriginalSize, totalNewSize };
}
