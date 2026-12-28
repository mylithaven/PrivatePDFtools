import { t } from '../../i18n/runtime';
import { ToolkitError, normalizeError } from '../../lib/errors';
import { loadPdfJs, mapPdfJsError, openPdfJsDocument } from './loaders';

export interface PdfTextPage {
  pageNumber: number;
  text: string;
}

export interface PdfToTextOptions {
  password?: string;
  maxPages?: number;
  signal?: AbortSignal;
}

export interface PdfToTextResult {
  pages: PdfTextPage[];
  pageCount: number;
  characterCount: number;
  wordCount: number;
  hasText: boolean;
}

export async function extractTextFromPdf(
  file: File,
  options: PdfToTextOptions = {},
  onProgress?: (progress: number, message: string) => void
): Promise<PdfToTextResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;

  try {
    onProgress?.(5, 'Loading PDF engine…');
    pdfjs = await loadPdfJs();
    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);

    loadingTask = openPdfJsDocument(pdfjs, data, options.password);
    const pdfDoc = await loadingTask.promise;
    const totalPages = pdfDoc.numPages;
    const pageLimit =
      options.maxPages && options.maxPages > 0
        ? Math.min(totalPages, options.maxPages)
        : totalPages;
    const pages: PdfTextPage[] = [];
    let characterCount = 0;
    let wordCount = 0;

    for (let pageNumber = 1; pageNumber <= pageLimit; pageNumber++) {
      if (options.signal?.aborted) break;
      const pct = 10 + Math.round(((pageNumber - 1) / pageLimit) * 82);
      onProgress?.(
        pct,
        t('pdfToText.statusExtractingPage')
          .replace('{done}', String(pageNumber))
          .replace('{total}', String(pageLimit))
      );

      const page = await pdfDoc.getPage(pageNumber);
      const content = await page.getTextContent();
      page.cleanup();

      let pageText = '';
      let lastY: number | null = null;

      for (const item of content.items) {
        if (!('str' in item)) continue;
        const str = item.str;
        const currentY = Array.isArray(item.transform) ? Number(item.transform[5]) : null;
        const itemHeight = typeof item.height === 'number' && item.height > 0 ? item.height : 10;

        if (
          lastY !== null &&
          currentY !== null &&
          Math.abs(currentY - lastY) > itemHeight * 0.5 &&
          pageText.length > 0 &&
          !pageText.endsWith('\n')
        ) {
          pageText += '\n';
        } else if (
          str.length > 0 &&
          pageText.length > 0 &&
          !pageText.endsWith('\n') &&
          !pageText.endsWith(' ') &&
          !str.startsWith(' ')
        ) {
          pageText += ' ';
        }

        pageText += str;

        if (item.hasEOL && !pageText.endsWith('\n')) {
          pageText += '\n';
        }

        if (currentY !== null && (str.trim().length > 0 || lastY === null)) {
          lastY = currentY;
        }
      }

      const cleaned = pageText
        .split('\n')
        .map((line) => line.replace(/[ \t]+$/g, ''))
        .join('\n')
        .trim();

      pages.push({ pageNumber, text: cleaned });

      const nonSpaceChars = cleaned.replace(/\s+/g, '').length;
      characterCount += nonSpaceChars;
      if (cleaned.length > 0) {
        wordCount += cleaned.split(/\s+/).filter(Boolean).length;
      }
    }

    await pdfDoc.cleanup();
    onProgress?.(
      100,
      t(totalPages === 1 ? 'pdfToText.statusExtractedOne' : 'pdfToText.statusExtractedMany').replace(
        '{count}',
        String(totalPages)
      )
    );

    return {
      pages,
      pageCount: totalPages,
      characterCount,
      wordCount,
      hasText: characterCount > 0,
    };
  } catch (err) {
    if (pdfjs) {
      throw mapPdfJsError(err, pdfjs, Boolean(options.password));
    }
    throw normalizeError(err);
  } finally {
    if (loadingTask) {
      try {
        await loadingTask.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}
