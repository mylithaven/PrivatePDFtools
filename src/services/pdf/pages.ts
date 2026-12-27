import { t } from '../../i18n/runtime';
import { ToolkitError, normalizeError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import {
  STANDARD_PAGE_SIZES,
  loadPdfJs,
  loadPdfLib,
  loadPdfLibDocument,
  mapPdfJsError,
  openPdfJsDocument,
  uint8ToPdfBlob,
  type PdfOutputFile,
} from './loaders';

export interface PdfThumbnailResult {
  thumbnailUrl: string;
  pageCount: number;
}

export async function renderPdfFirstPageThumbnail(
  file: File,
  targetWidth = 112,
  password?: string
): Promise<PdfThumbnailResult> {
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
    const page = await pdfDoc.getPage(1);
    const baseViewport = page.getViewport({ scale: 1 });
    const scale = Math.min(2, Math.max(0.1, targetWidth / Math.max(1, baseViewport.width)));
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

    const thumbnailUrl = canvas.toDataURL('image/jpeg', 0.82);
    canvas.width = 0;
    canvas.height = 0;

    return { thumbnailUrl, pageCount };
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

export interface PdfPageThumbnail {
  pageNumber: number;
  thumbnailUrl: string;
}

export async function renderPdfPageThumbnails(
  file: File,
  options: {
    targetWidth?: number;
    onProgress?: (completed: number, total: number) => void;
    signal?: AbortSignal;
    password?: string;
  } = {}
): Promise<PdfPageThumbnail[]> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  const targetWidth = options.targetWidth ?? 200;
  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;

  try {
    pdfjs = await loadPdfJs();
    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);

    loadingTask = openPdfJsDocument(pdfjs, data, options.password);
    const pdfDoc = await loadingTask.promise;
    const total = pdfDoc.numPages;
    const thumbnails: PdfPageThumbnail[] = [];

    for (let pageNumber = 1; pageNumber <= total; pageNumber++) {
      if (options.signal?.aborted) {
        break;
      }

      const page = await pdfDoc.getPage(pageNumber);
      const baseViewport = page.getViewport({ scale: 1 });
      const scale = Math.min(2, Math.max(0.1, targetWidth / Math.max(1, baseViewport.width)));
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

      thumbnails.push({
        pageNumber,
        thumbnailUrl: canvas.toDataURL('image/jpeg', 0.78),
      });

      canvas.width = 0;
      canvas.height = 0;
      options.onProgress?.(pageNumber, total);
    }

    await pdfDoc.cleanup();
    return thumbnails;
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

export interface PageEditSpec {
  sourcePageNumber: number;
  rotation: number;
}

export async function applyPdfPageEdits(
  file: File,
  pages: PageEditSpec[],
  outputFilename?: string,
  onProgress?: (progress: number, message: string) => void,
  password?: string
): Promise<PdfOutputFile> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }
  if (pages.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Keep at least one page before saving.');
  }

  try {
    onProgress?.(5, 'Loading PDF engine…');
    const { PDFDocument, degrees } = await loadPdfLib();
    const sourcePdf = await loadPdfLibDocument(file, password, onProgress);
    const totalSourcePages = sourcePdf.getPageCount();
    const outDoc = await PDFDocument.create();

    for (let i = 0; i < pages.length; i++) {
      const spec = pages[i];
      if (spec.sourcePageNumber < 1 || spec.sourcePageNumber > totalSourcePages) {
        throw new ToolkitError(
          'INVALID_FILE',
          `Page ${spec.sourcePageNumber} is outside this document (1–${totalSourcePages}).`
        );
      }

      const pct = 42 + Math.round((i / pages.length) * 46);
      onProgress?.(pct, `Building page ${i + 1} of ${pages.length}…`);

      const [copiedPage] = await outDoc.copyPages(sourcePdf, [spec.sourcePageNumber - 1]);
      const normalizedDelta = ((spec.rotation % 360) + 360) % 360;
      if (normalizedDelta !== 0) {
        const currentAngle = copiedPage.getRotation().angle;
        copiedPage.setRotation(degrees((currentAngle + normalizedDelta) % 360));
      }
      outDoc.addPage(copiedPage);
    }

    onProgress?.(92, 'Saving edited PDF…');
    const bytes = await outDoc.save();
    const baseName = getBaseName(file.name, { extension: '.pdf', fallback: 'document' });
    const cleaned = outputFilename?.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '') ?? '';
    const name = cleaned
      ? cleaned.toLowerCase().endsWith('.pdf')
        ? cleaned
        : `${cleaned}.pdf`
      : `${baseName}-edited.pdf`;

    onProgress?.(100, `Saved ${pages.length} page${pages.length === 1 ? '' : 's'}`);
    return {
      name,
      blob: uint8ToPdfBlob(bytes),
      pageCount: pages.length,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}

export type StandardPdfPageSize = 'a4' | 'letter';
export type BlankPageSizeOption = 'match' | StandardPdfPageSize;
export type BlankPagePlacement = 'start' | 'before' | 'after' | 'end';

export interface InsertBlankPagesOptions {
  enabled: boolean;
  placement: BlankPagePlacement;
  /** 1-based page reference for 'before' and 'after' placements */
  pageNumber: number;
  count: number;
  pageSize?: BlankPageSizeOption;
}

export interface ResizePdfPagesOptions {
  enabled: boolean;
  targetSize: StandardPdfPageSize;
  keepOrientation?: boolean;
}

export interface PdfPageToolsOptions {
  insertBlank?: InsertBlankPagesOptions;
  resizePages?: ResizePdfPagesOptions;
  password?: string;
}

export async function applyPdfPageTools(
  file: File,
  options: PdfPageToolsOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfOutputFile> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  const insertOpt = options.insertBlank?.enabled ? options.insertBlank : null;
  const resizeOpt = options.resizePages?.enabled ? options.resizePages : null;

  if (!insertOpt && !resizeOpt) {
    throw new ToolkitError(
      'INVALID_FILE',
      'Enable inserting blank pages or resizing pages before building the PDF.'
    );
  }

  try {
    onProgress?.(5, 'Loading PDF engine…');
    const { PDFDocument, degrees } = await loadPdfLib();
    const sourcePdf = await loadPdfLibDocument(file, options.password, onProgress);
    const totalSourcePages = sourcePdf.getPageCount();
    const outDoc = await PDFDocument.create();

    const insertCount = insertOpt
      ? Math.max(1, Math.min(100, Math.round(insertOpt.count)))
      : 0;

    let insertIndex = totalSourcePages;
    if (insertOpt) {
      const refPage = Math.max(1, Math.min(totalSourcePages, Math.round(insertOpt.pageNumber || 1)));
      switch (insertOpt.placement) {
        case 'start':
          insertIndex = 0;
          break;
        case 'before':
          insertIndex = refPage - 1;
          break;
        case 'after':
          insertIndex = refPage;
          break;
        case 'end':
        default:
          insertIndex = totalSourcePages;
          break;
      }
    }

    const resolveTargetDims = (srcWidth: number, srcHeight: number): [number, number] => {
      if (!resizeOpt) return [srcWidth, srcHeight];
      const [shortSide, longSide] = STANDARD_PAGE_SIZES[resizeOpt.targetSize];
      const keepOrientation = resizeOpt.keepOrientation ?? true;
      const isLandscape = keepOrientation && srcWidth > srcHeight;
      return isLandscape ? [longSide, shortSide] : [shortSide, longSide];
    };

    const resolveBlankDims = (): [number, number] => {
      if (resizeOpt) {
        return STANDARD_PAGE_SIZES[resizeOpt.targetSize];
      }
      const sizeOpt = insertOpt?.pageSize ?? 'match';
      if (sizeOpt === 'a4' || sizeOpt === 'letter') {
        return STANDARD_PAGE_SIZES[sizeOpt];
      }
      // Match adjacent page (or page 1 when inserting at index 0)
      const refIdx = Math.max(0, Math.min(totalSourcePages - 1, insertIndex > 0 ? insertIndex - 1 : 0));
      const refPage = sourcePdf.getPage(refIdx);
      const { width, height } = refPage.getSize();
      const rot = ((refPage.getRotation().angle % 360) + 360) % 360;
      return rot === 90 || rot === 270 ? [height, width] : [width, height];
    };

    const appendBlankPages = () => {
      if (!insertOpt || insertCount <= 0) return;
      const [blankW, blankH] = resolveBlankDims();
      for (let b = 0; b < insertCount; b++) {
        outDoc.addPage([blankW, blankH]);
      }
    };

    const totalOutputEstimate = totalSourcePages + insertCount;

    for (let i = 0; i < totalSourcePages; i++) {
      if (insertOpt && i === insertIndex) {
        appendBlankPages();
      }

      const pct = 42 + Math.round(((i + 1) / Math.max(1, totalOutputEstimate)) * 46);
      onProgress?.(
        pct,
        t('pageTools.statusProcessingPage')
          .replace('{done}', String(i + 1))
          .replace('{total}', String(totalSourcePages))
      );

      const srcPage = sourcePdf.getPage(i);

      if (!resizeOpt) {
        const [copiedPage] = await outDoc.copyPages(sourcePdf, [i]);
        outDoc.addPage(copiedPage);
        continue;
      }

      const { width: rawW, height: rawH } = srcPage.getSize();
      const rotAngle = ((srcPage.getRotation().angle % 360) + 360) % 360;
      const visualW = rotAngle === 90 || rotAngle === 270 ? rawH : rawW;
      const visualH = rotAngle === 90 || rotAngle === 270 ? rawW : rawH;
      const [targetVisualW, targetVisualH] = resolveTargetDims(visualW, visualH);

      const pageW = rotAngle === 90 || rotAngle === 270 ? targetVisualH : targetVisualW;
      const pageH = rotAngle === 90 || rotAngle === 270 ? targetVisualW : targetVisualH;

      const hasContents = Boolean(srcPage.node.Contents());
      if (!hasContents) {
        const blankPage = outDoc.addPage([pageW, pageH]);
        if (rotAngle !== 0) {
          blankPage.setRotation(degrees(rotAngle));
        }
        continue;
      }

      try {
        const embedded = await outDoc.embedPage(srcPage);
        const scale = Math.min(pageW / Math.max(1, embedded.width), pageH / Math.max(1, embedded.height));
        const drawW = embedded.width * scale;
        const drawH = embedded.height * scale;

        const outPage = outDoc.addPage([pageW, pageH]);
        outPage.drawPage(embedded, {
          x: (pageW - drawW) / 2,
          y: (pageH - drawH) / 2,
          width: drawW,
          height: drawH,
        });
        if (rotAngle !== 0) {
          outPage.setRotation(degrees(rotAngle));
        }
      } catch (embedErr) {
        // Blank/contentless pages throw MissingPageContentsEmbeddingError in pdf-lib
        const msg = embedErr instanceof Error ? embedErr.message : '';
        if (msg.includes('MissingPageContentsEmbeddingError') || msg.includes('missing Contents')) {
          const blankPage = outDoc.addPage([pageW, pageH]);
          if (rotAngle !== 0) {
            blankPage.setRotation(degrees(rotAngle));
          }
        } else {
          throw embedErr;
        }
      }
    }

    if (insertOpt && insertIndex >= totalSourcePages) {
      appendBlankPages();
    }

    onProgress?.(92, t('pageTools.statusSaving'));
    const saved = await outDoc.save();
    const baseName = getBaseName(file.name, { extension: '.pdf', fallback: 'document' });
    const outCount = outDoc.getPageCount();

    onProgress?.(
      100,
      t(outCount === 1 ? 'pageTools.statusSavedOne' : 'pageTools.statusSavedMany').replace(
        '{count}',
        String(outCount)
      )
    );
    return {
      name: `${baseName}-pages.pdf`,
      blob: uint8ToPdfBlob(saved),
      pageCount: outCount,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}
