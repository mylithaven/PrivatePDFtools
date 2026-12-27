import { t } from '../../i18n/runtime';
import { ToolkitError, normalizeError } from '../../lib/errors';
import { computeDiff, type DiffOptions, type DiffSummary } from '../../lib/textDiff';
import { loadPdfJs, mapPdfJsError, openPdfJsDocument } from './loaders';
import { extractTextFromPdf, type PdfTextPage } from './text';

export const PDF_COMPARE_PAGE_WARNING = 50;

export interface PdfPageDiff {
  pageNumber: number;
  hasLeftPage: boolean;
  hasRightPage: boolean;
  leftText: string;
  rightText: string;
  diff: DiffSummary;
  hasChanges: boolean;
}

export interface PdfCompareResult {
  leftPageCount: number;
  rightPageCount: number;
  maxPageCount: number;
  leftHasText: boolean;
  rightHasText: boolean;
  pages: PdfPageDiff[];
  changedPages: number;
  totalAdded: number;
  totalRemoved: number;
  exceedsPageWarning: boolean;
}

export function comparePdfPageTexts(
  leftPages: ReadonlyArray<PdfTextPage>,
  rightPages: ReadonlyArray<PdfTextPage>,
  options: DiffOptions
): PdfCompareResult {
  const leftPageCount = leftPages.length;
  const rightPageCount = rightPages.length;
  const maxPageCount = Math.max(leftPageCount, rightPageCount);
  const leftHasText = leftPages.some((p) => p.text.trim().length > 0);
  const rightHasText = rightPages.some((p) => p.text.trim().length > 0);

  const pages: PdfPageDiff[] = [];
  let changedPages = 0;
  let totalAdded = 0;
  let totalRemoved = 0;

  for (let pageNumber = 1; pageNumber <= maxPageCount; pageNumber++) {
    const leftEntry = leftPages[pageNumber - 1];
    const rightEntry = rightPages[pageNumber - 1];
    const hasLeftPage = Boolean(leftEntry);
    const hasRightPage = Boolean(rightEntry);
    const leftText = leftEntry?.text ?? '';
    const rightText = rightEntry?.text ?? '';
    const diff = computeDiff(leftText, rightText, options);
    const hasChanges =
      diff.added > 0 || diff.removed > 0 || hasLeftPage !== hasRightPage;

    if (hasChanges) changedPages += 1;
    totalAdded += diff.added;
    totalRemoved += diff.removed;

    pages.push({
      pageNumber,
      hasLeftPage,
      hasRightPage,
      leftText,
      rightText,
      diff,
      hasChanges,
    });
  }

  return {
    leftPageCount,
    rightPageCount,
    maxPageCount,
    leftHasText,
    rightHasText,
    pages,
    changedPages,
    totalAdded,
    totalRemoved,
    exceedsPageWarning: maxPageCount > PDF_COMPARE_PAGE_WARNING,
  };
}

export interface ComparePdfDocsOptions {
  leftPassword?: string;
  rightPassword?: string;
  diffOptions: DiffOptions;
  onProgress?: (progress: number, message: string) => void;
}

export interface ExtractedCompareData {
  leftPages: PdfTextPage[];
  rightPages: PdfTextPage[];
  comparison: PdfCompareResult;
}

export class PdfCompareSideError extends Error {
  readonly side: 'left' | 'right';
  readonly toolkitError: ToolkitError;

  constructor(side: 'left' | 'right', toolkitError: ToolkitError) {
    super(toolkitError.message);
    this.name = 'PdfCompareSideError';
    this.side = side;
    this.toolkitError = toolkitError;
  }
}

export async function extractAndComparePdfs(
  leftFile: File,
  rightFile: File,
  options: ComparePdfDocsOptions
): Promise<ExtractedCompareData> {
  const { leftPassword, rightPassword, diffOptions, onProgress } = options;

  let leftResult;
  try {
    leftResult = await extractTextFromPdf(
      leftFile,
      { password: leftPassword },
      (pct, msg) => onProgress?.(Math.round(pct * 0.45), `PDF A: ${msg}`)
    );
  } catch (err) {
    const normalized = normalizeError(err);
    if (normalized.code === 'ENCRYPTED_PDF' || normalized.code === 'WRONG_PASSWORD') {
      throw new PdfCompareSideError('left', normalized);
    }
    throw normalized;
  }

  let rightResult;
  try {
    rightResult = await extractTextFromPdf(
      rightFile,
      { password: rightPassword },
      (pct, msg) => onProgress?.(45 + Math.round(pct * 0.45), `PDF B: ${msg}`)
    );
  } catch (err) {
    const normalized = normalizeError(err);
    if (normalized.code === 'ENCRYPTED_PDF' || normalized.code === 'WRONG_PASSWORD') {
      throw new PdfCompareSideError('right', normalized);
    }
    throw normalized;
  }

  onProgress?.(94, t('comparePdfs.statusComparing'));
  const comparison = comparePdfPageTexts(leftResult.pages, rightResult.pages, diffOptions);
  onProgress?.(
    100,
    t(
      comparison.maxPageCount === 1
        ? 'comparePdfs.serviceComparedOne'
        : 'comparePdfs.serviceComparedMany'
    ).replace('{total}', String(comparison.maxPageCount))
  );

  return {
    leftPages: leftResult.pages,
    rightPages: rightResult.pages,
    comparison,
  };
}

/**
 * Renders a single PDF page to a PNG/JPEG Blob for side-by-side preview and
 * immediately releases the pdf.js page and canvas memory.
 */
export async function renderSinglePdfPagePreview(
  file: File,
  pageNumber: number,
  options: { password?: string; maxWidth?: number } = {}
): Promise<Blob | null> {
  const { password, maxWidth = 520 } = options;
  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;

  try {
    pdfjs = await loadPdfJs();
    const data = new Uint8Array(await file.arrayBuffer());
    loadingTask = openPdfJsDocument(pdfjs, data, password);
    const pdfDoc = await loadingTask.promise;

    if (pageNumber < 1 || pageNumber > pdfDoc.numPages) {
      await pdfDoc.cleanup();
      return null;
    }

    const page = await pdfDoc.getPage(pageNumber);
    const baseViewport = page.getViewport({ scale: 1 });
    const scale = Math.min(2, Math.max(0.2, maxWidth / Math.max(1, baseViewport.width)));
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(viewport.width));
    canvas.height = Math.max(1, Math.round(viewport.height));

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      page.cleanup();
      await pdfDoc.cleanup();
      throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to render page preview.');
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({ canvas, viewport }).promise;
    page.cleanup();
    await pdfDoc.cleanup();

    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.82);
    });

    canvas.width = 0;
    canvas.height = 0;
    return blob;
  } catch (err) {
    if (pdfjs) {
      throw mapPdfJsError(err, pdfjs, Boolean(password));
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
