import { t } from '../i18n/runtime';
import { ToolkitError, normalizeError } from '../lib/errors';
import { getBaseName } from '../lib/fileNames';
import {
  loadPdfJs,
  loadPdfLib,
  mapPdfJsError,
  openPdfJsDocument,
  parsePageRanges,
  type PdfOutputFile,
} from './pdfService';

export interface NormalizedCropBox {
  /** Normalized fractions (0..1) from top-left of visual displayed page */
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface RenderedCropPage {
  dataUrl: string;
  pageCount: number;
  pageNumber: number;
  pageWidthPt: number;
  pageHeightPt: number;
  rotation: number;
}

export interface CropPdfOptions {
  applyMode: 'all' | 'range';
  rangeInput?: string;
  password?: string;
  outputFilename?: string;
}

export interface CropPdfResult extends PdfOutputFile {
  croppedPageCount: number;
  originalWidthPt: number;
  originalHeightPt: number;
  croppedWidthPt: number;
  croppedHeightPt: number;
}


function clampCropBox(box: NormalizedCropBox): NormalizedCropBox {
  const minSpan = 0.05;
  const left = Math.max(0, Math.min(1 - minSpan, box.left));
  const top = Math.max(0, Math.min(1 - minSpan, box.top));
  const right = Math.max(left + minSpan, Math.min(1, box.right));
  const bottom = Math.max(top + minSpan, Math.min(1, box.bottom));
  return { left, top, right, bottom };
}

async function loadUnlockedPdfDocument(
  file: File,
  password?: string,
  onProgress?: (progress: number, message: string) => void
): Promise<import('pdf-lib').PDFDocument> {
  const { PDFDocument } = await loadPdfLib();
  const bytes = await file.arrayBuffer();

  try {
    return await PDFDocument.load(bytes);
  } catch (loadErr) {
    const normalized = normalizeError(loadErr);
    if (normalized.code !== 'ENCRYPTED_PDF') {
      throw normalized;
    }
  }

  if (!password) {
    throw new ToolkitError(
      'ENCRYPTED_PDF',
      'This PDF is password-protected. Enter the password to unlock it.'
    );
  }

  const pdfjs = await loadPdfJs();
  let loadingTask: ReturnType<typeof pdfjs.getDocument> | null = null;
  try {
    loadingTask = openPdfJsDocument(pdfjs, new Uint8Array(bytes.slice(0)), password);
    const pdfDoc = await loadingTask.promise;
    const totalPages = pdfDoc.numPages;
    const unlockedDoc = await PDFDocument.create();

    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      onProgress?.(
        Math.round((pageNumber / totalPages) * 40),
        `Unlocking page ${pageNumber} of ${totalPages}…`
      );
      const page = await pdfDoc.getPage(pageNumber);
      const baseViewport = page.getViewport({ scale: 1 });
      const renderViewport = page.getViewport({ scale: 2 });

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(renderViewport.width));
      canvas.height = Math.max(1, Math.round(renderViewport.height));
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        page.cleanup();
        throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to unlock this PDF.');
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvas, viewport: renderViewport }).promise;
      page.cleanup();

      const jpgBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) =>
            b
              ? resolve(b)
              : reject(new ToolkitError('FILE_TOO_LARGE', 'Could not decode unlocked PDF page.')),
          'image/jpeg',
          0.92
        );
      });
      canvas.width = 0;
      canvas.height = 0;

      const jpgBytes = await jpgBlob.arrayBuffer();
      const embedded = await unlockedDoc.embedJpg(jpgBytes);
      const newPage = unlockedDoc.addPage([baseViewport.width, baseViewport.height]);
      newPage.drawImage(embedded, {
        x: 0,
        y: 0,
        width: baseViewport.width,
        height: baseViewport.height,
      });
    }
    await pdfDoc.cleanup();
    return unlockedDoc;
  } catch (err) {
    throw mapPdfJsError(err, pdfjs, Boolean(password));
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

export async function renderPdfPageForCrop(
  file: File,
  pageNumber: number,
  password?: string,
  targetMaxWidth = 820
): Promise<RenderedCropPage> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;

  try {
    pdfjs = await loadPdfJs();
    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);

    loadingTask = openPdfJsDocument(pdfjs, data, password);
    const pdfDoc = await loadingTask.promise;
    const pageCount = pdfDoc.numPages;
    const safePage = Math.max(1, Math.min(pageCount, Math.round(pageNumber)));
    const page = await pdfDoc.getPage(safePage);

    const baseViewport = page.getViewport({ scale: 1 });
    const scale = Math.min(2.5, Math.max(0.4, targetMaxWidth / Math.max(1, baseViewport.width)));
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(viewport.width));
    canvas.height = Math.max(1, Math.round(viewport.height));

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    await page.render({ canvas, viewport }).promise;
    page.cleanup();
    await pdfDoc.cleanup();

    const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
    canvas.width = 0;
    canvas.height = 0;

    return {
      dataUrl,
      pageCount,
      pageNumber: safePage,
      pageWidthPt: baseViewport.width,
      pageHeightPt: baseViewport.height,
      rotation: ((page.rotate % 360) + 360) % 360,
    };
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

/**
 * Converts a normalized visual crop box (top-left origin, 0..1) into unrotated
 * PDF user space coordinates intersecting the page's current visible box.
 */
function mapVisualCropToPdfBox(
  bx: number,
  by: number,
  bw: number,
  bh: number,
  angle: number,
  box: NormalizedCropBox
): { x: number; y: number; width: number; height: number } {
  const normalized = ((angle % 360) + 360) % 360;
  let uLeft = box.left;
  let uRight = box.right;
  let uBottom = 1 - box.bottom;
  let uTop = 1 - box.top;

  if (normalized === 90) {
    uLeft = box.top;
    uRight = box.bottom;
    uBottom = box.left;
    uTop = box.right;
  } else if (normalized === 180) {
    uLeft = 1 - box.right;
    uRight = 1 - box.left;
    uBottom = box.top;
    uTop = box.bottom;
  } else if (normalized === 270) {
    uLeft = 1 - box.bottom;
    uRight = 1 - box.top;
    uBottom = 1 - box.right;
    uTop = 1 - box.left;
  }

  return {
    x: bx + uLeft * bw,
    y: by + uBottom * bh,
    width: Math.max(1, (uRight - uLeft) * bw),
    height: Math.max(1, (uTop - uBottom) * bh),
  };
}

export async function cropPdfPages(
  file: File,
  cropBox: NormalizedCropBox,
  options: CropPdfOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<CropPdfResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  const safeCrop = clampCropBox(cropBox);

  try {
    onProgress?.(8, 'Loading PDF engine…');
    const doc = await loadUnlockedPdfDocument(file, options.password, onProgress);
    const totalPages = doc.getPageCount();

    let targetPages: number[];
    if (options.applyMode === 'range') {
      const groups = parsePageRanges(options.rangeInput ?? '', totalPages);
      targetPages = Array.from(new Set(groups.flat())).sort((a, b) => a - b);
    } else {
      targetPages = Array.from({ length: totalPages }, (_, idx) => idx + 1);
    }

    if (targetPages.length === 0) {
      throw new ToolkitError('INVALID_FILE', 'Select at least one page to crop.');
    }

    let originalWidthPt = 0;
    let originalHeightPt = 0;
    let croppedWidthPt = 0;
    let croppedHeightPt = 0;

    for (let i = 0; i < targetPages.length; i++) {
      const pageNum = targetPages[i];
      const page = doc.getPage(pageNum - 1);
      const mediaBox = page.getMediaBox();
      const currentCrop = page.getCropBox();

      const bx = Math.max(mediaBox.x, currentCrop.x);
      const by = Math.max(mediaBox.y, currentCrop.y);
      const bx2 = Math.min(mediaBox.x + mediaBox.width, currentCrop.x + currentCrop.width);
      const by2 = Math.min(mediaBox.y + mediaBox.height, currentCrop.y + currentCrop.height);
      const bw = Math.max(1, bx2 - bx);
      const bh = Math.max(1, by2 - by);
      const angle = ((page.getRotation().angle % 360) + 360) % 360;

      const nextBox = mapVisualCropToPdfBox(bx, by, bw, bh, angle, safeCrop);
      page.setCropBox(nextBox.x, nextBox.y, nextBox.width, nextBox.height);

      if (i === 0) {
        const isSwapped = angle === 90 || angle === 270;
        originalWidthPt = isSwapped ? bh : bw;
        originalHeightPt = isSwapped ? bw : bh;
        croppedWidthPt = isSwapped ? nextBox.height : nextBox.width;
        croppedHeightPt = isSwapped ? nextBox.width : nextBox.height;
      }

      if (i % 10 === 0 || i === targetPages.length - 1) {
        const pct = 45 + Math.round(((i + 1) / targetPages.length) * 42);
        onProgress?.(
          pct,
          t('cropPdf.statusCroppingPage')
            .replace('{done}', String(i + 1))
            .replace('{total}', String(targetPages.length))
        );
      }
    }

    onProgress?.(92, t('cropPdf.statusSaving'));
    const saved = await doc.save();
    const cleanedName = (options.outputFilename ?? '').trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
    const outputName = cleanedName
      ? cleanedName.toLowerCase().endsWith('.pdf')
        ? cleanedName
        : `${cleanedName}.pdf`
      : `${getBaseName(file.name, { extension: '.pdf', sanitize: true, fallback: 'document' })}-cropped.pdf`;

    onProgress?.(
      100,
      t(targetPages.length === 1 ? 'cropPdf.statusCroppedOne' : 'cropPdf.statusCroppedMany').replace(
        '{count}',
        String(targetPages.length)
      )
    );
    return {
      name: outputName,
      blob: new Blob([saved.slice().buffer], { type: 'application/pdf' }),
      pageCount: totalPages,
      croppedPageCount: targetPages.length,
      originalWidthPt,
      originalHeightPt,
      croppedWidthPt,
      croppedHeightPt,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}
