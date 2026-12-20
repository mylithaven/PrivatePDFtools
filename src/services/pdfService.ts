import { ToolkitError, normalizeError } from '../lib/errors';

let pdfLibPromise: Promise<typeof import('pdf-lib')> | null = null;
let pdfJsPromise: Promise<typeof import('pdfjs-dist')> | null = null;

export function loadPdfLib(): Promise<typeof import('pdf-lib')> {
  if (!pdfLibPromise) {
    pdfLibPromise = import('pdf-lib');
  }
  return pdfLibPromise;
}

export async function loadPdfJs(): Promise<typeof import('pdfjs-dist')> {
  if (!pdfJsPromise) {
    pdfJsPromise = (async () => {
      const [pdfjs, workerModule] = await Promise.all([
        import('pdfjs-dist'),
        import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
      ]);
      pdfjs.GlobalWorkerOptions.workerSrc = workerModule.default;
      return pdfjs;
    })();
  }
  return pdfJsPromise;
}

export interface PdfThumbnailResult {
  thumbnailUrl: string;
  pageCount: number;
}

export async function renderPdfFirstPageThumbnail(
  file: File,
  targetWidth = 112
): Promise<PdfThumbnailResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  let loadingTask: ReturnType<Awaited<ReturnType<typeof loadPdfJs>>['getDocument']> | null = null;

  try {
    const pdfjs = await loadPdfJs();
    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);

    loadingTask = pdfjs.getDocument({ data });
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

export interface MergePdfResult {
  blob: Blob;
  pageCount: number;
}

export async function mergePdfFiles(
  files: File[],
  onProgress?: (progress: number, message: string) => void
): Promise<MergePdfResult> {
  if (files.length < 2) {
    throw new ToolkitError('INVALID_FILE', 'Please select at least 2 PDF files to merge.');
  }

  try {
    onProgress?.(5, 'Loading PDF engine…');
    const { PDFDocument } = await loadPdfLib();
    const mergedPdf = await PDFDocument.create();

    let totalPages = 0;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file || file.size === 0) {
        throw new ToolkitError('INVALID_FILE', `"${file?.name ?? 'File'}" appears to be empty.`);
      }

      const stepProgress = 10 + Math.round((i / files.length) * 75);
      onProgress?.(stepProgress, `Reading ${i + 1} of ${files.length}…`);

      const bytes = await file.arrayBuffer();
      const sourcePdf = await PDFDocument.load(bytes);
      const copiedPages = await mergedPdf.copyPages(sourcePdf, sourcePdf.getPageIndices());

      for (const page of copiedPages) {
        mergedPdf.addPage(page);
        totalPages += 1;
      }
    }

    onProgress?.(92, 'Saving merged PDF…');
    const mergedBytes = await mergedPdf.save();
    const arrayBuffer = mergedBytes.buffer.slice(
      mergedBytes.byteOffset,
      mergedBytes.byteOffset + mergedBytes.byteLength
    ) as ArrayBuffer;
    const blob = new Blob([arrayBuffer], { type: 'application/pdf' });

    onProgress?.(100, `Merged ${totalPages} page${totalPages === 1 ? '' : 's'}`);
    return { blob, pageCount: totalPages };
  } catch (err) {
    throw normalizeError(err);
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
  } = {}
): Promise<PdfPageThumbnail[]> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  const targetWidth = options.targetWidth ?? 200;
  let loadingTask: ReturnType<Awaited<ReturnType<typeof loadPdfJs>>['getDocument']> | null = null;

  try {
    const pdfjs = await loadPdfJs();
    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);

    loadingTask = pdfjs.getDocument({ data });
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

export function parsePageRanges(input: string, maxPages: number): number[][] {
  const cleaned = input.trim();
  if (!cleaned) {
    throw new ToolkitError('INVALID_FILE', 'Enter at least one page number or range (for example: 1-3, 5).');
  }

  const parts = cleaned.split(',').map((part) => part.trim()).filter(Boolean);
  if (parts.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Enter at least one page number or range (for example: 1-3, 5).');
  }

  const groups: number[][] = [];

  for (const part of parts) {
    if (part.includes('-')) {
      const bounds = part.split('-').map((s) => s.trim());
      if (bounds.length !== 2 || !/^\d+$/.test(bounds[0]) || !/^\d+$/.test(bounds[1])) {
        throw new ToolkitError('INVALID_FILE', `Invalid range "${part}". Use formats like 1-3 or 5.`);
      }
      const start = Number(bounds[0]);
      const end = Number(bounds[1]);
      if (start < 1 || end < 1 || start > maxPages || end > maxPages) {
        throw new ToolkitError(
          'INVALID_FILE',
          `Range "${part}" is outside this document (1–${maxPages}).`
        );
      }
      if (start > end) {
        throw new ToolkitError(
          'INVALID_FILE',
          `Range "${part}" must go from a smaller page number to a larger one.`
        );
      }
      const group: number[] = [];
      for (let p = start; p <= end; p++) {
        group.push(p);
      }
      groups.push(group);
    } else {
      if (!/^\d+$/.test(part)) {
        throw new ToolkitError('INVALID_FILE', `Invalid page "${part}". Enter numbers like 1, 3, or 4-6.`);
      }
      const page = Number(part);
      if (page < 1 || page > maxPages) {
        throw new ToolkitError(
          'INVALID_FILE',
          `Page ${page} is outside this document (1–${maxPages}).`
        );
      }
      groups.push([page]);
    }
  }

  return groups;
}

function getBaseFilename(filename: string): string {
  return filename.replace(/\.pdf$/i, '').trim() || 'document';
}

function uint8ToPdfBlob(bytes: Uint8Array): Blob {
  const arrayBuffer = bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength
  ) as ArrayBuffer;
  return new Blob([arrayBuffer], { type: 'application/pdf' });
}

export interface PdfOutputFile {
  name: string;
  blob: Blob;
  pageCount: number;
}

export async function splitPdfByGroups(
  file: File,
  groups: number[][],
  onProgress?: (progress: number, message: string) => void
): Promise<PdfOutputFile[]> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }
  if (groups.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'No pages selected to split.');
  }

  try {
    onProgress?.(5, 'Loading PDF engine…');
    const { PDFDocument } = await loadPdfLib();
    const sourceBytes = await file.arrayBuffer();
    const sourcePdf = await PDFDocument.load(sourceBytes);
    const totalSourcePages = sourcePdf.getPageCount();
    const baseName = getBaseFilename(file.name);
    const outputs: PdfOutputFile[] = [];

    for (let i = 0; i < groups.length; i++) {
      const group = groups[i];
      const indices = group.map((p) => {
        if (p < 1 || p > totalSourcePages) {
          throw new ToolkitError(
            'INVALID_FILE',
            `Page ${p} is outside this document (1–${totalSourcePages}).`
          );
        }
        return p - 1;
      });

      const pct = 10 + Math.round((i / groups.length) * 75);
      onProgress?.(pct, `Creating part ${i + 1} of ${groups.length}…`);

      const outDoc = await PDFDocument.create();
      const copied = await outDoc.copyPages(sourcePdf, indices);
      for (const page of copied) {
        outDoc.addPage(page);
      }

      const bytes = await outDoc.save();
      const label =
        group.length === 1
          ? `page-${group[0]}`
          : `pages-${group[0]}-${group[group.length - 1]}`;

      outputs.push({
        name: `${baseName}-${label}.pdf`,
        blob: uint8ToPdfBlob(bytes),
        pageCount: group.length,
      });
    }

    onProgress?.(88, `Created ${outputs.length} PDF file${outputs.length === 1 ? '' : 's'}`);
    return outputs;
  } catch (err) {
    throw normalizeError(err);
  }
}

export async function splitPdfEveryPage(
  file: File,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfOutputFile[]> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  try {
    onProgress?.(5, 'Loading PDF engine…');
    const { PDFDocument } = await loadPdfLib();
    const sourceBytes = await file.arrayBuffer();
    const sourcePdf = await PDFDocument.load(sourceBytes);
    const totalPages = sourcePdf.getPageCount();
    const baseName = getBaseFilename(file.name);
    const padLength = String(totalPages).length;
    const outputs: PdfOutputFile[] = [];

    for (let i = 0; i < totalPages; i++) {
      const pct = 10 + Math.round((i / totalPages) * 75);
      onProgress?.(pct, `Splitting page ${i + 1} of ${totalPages}…`);

      const outDoc = await PDFDocument.create();
      const [copied] = await outDoc.copyPages(sourcePdf, [i]);
      outDoc.addPage(copied);
      const bytes = await outDoc.save();
      const pageNum = String(i + 1).padStart(padLength, '0');

      outputs.push({
        name: `${baseName}-page-${pageNum}.pdf`,
        blob: uint8ToPdfBlob(bytes),
        pageCount: 1,
      });
    }

    onProgress?.(88, `Split into ${totalPages} PDF file${totalPages === 1 ? '' : 's'}`);
    return outputs;
  } catch (err) {
    throw normalizeError(err);
  }
}

export async function extractPdfPages(
  file: File,
  pageNumbers: number[],
  outputFilename?: string,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfOutputFile> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }
  if (pageNumbers.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Select at least one page to extract.');
  }

  try {
    onProgress?.(10, 'Loading PDF engine…');
    const { PDFDocument } = await loadPdfLib();
    const sourceBytes = await file.arrayBuffer();
    const sourcePdf = await PDFDocument.load(sourceBytes);
    const totalPages = sourcePdf.getPageCount();

    const indices = pageNumbers.map((p) => {
      if (p < 1 || p > totalPages) {
        throw new ToolkitError(
          'INVALID_FILE',
          `Page ${p} is outside this document (1–${totalPages}).`
        );
      }
      return p - 1;
    });

    onProgress?.(45, `Extracting ${indices.length} page${indices.length === 1 ? '' : 's'}…`);
    const outDoc = await PDFDocument.create();
    const copied = await outDoc.copyPages(sourcePdf, indices);
    for (const page of copied) {
      outDoc.addPage(page);
    }

    onProgress?.(85, 'Saving PDF…');
    const bytes = await outDoc.save();
    const baseName = getBaseFilename(file.name);
    const name = outputFilename?.trim()
      ? outputFilename.trim().toLowerCase().endsWith('.pdf')
        ? outputFilename.trim()
        : `${outputFilename.trim()}.pdf`
      : `${baseName}-extracted.pdf`;

    onProgress?.(100, `Extracted ${indices.length} page${indices.length === 1 ? '' : 's'}`);
    return {
      name,
      blob: uint8ToPdfBlob(bytes),
      pageCount: indices.length,
    };
  } catch (err) {
    throw normalizeError(err);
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
  onProgress?: (progress: number, message: string) => void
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
    const sourceBytes = await file.arrayBuffer();
    const sourcePdf = await PDFDocument.load(sourceBytes);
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

      const pct = 10 + Math.round((i / pages.length) * 75);
      onProgress?.(pct, `Building page ${i + 1} of ${pages.length}…`);

      // Copy one page at a time so duplicated pages remain independent objects.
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
    const baseName = getBaseFilename(file.name);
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

export type ImageToPdfPageSize = 'fit' | 'a4' | 'letter';

export interface ImagesToPdfOptions {
  pageSize: ImageToPdfPageSize;
  marginPt: number;
  outputFilename?: string;
}

const STANDARD_PAGE_SIZES: Record<Exclude<ImageToPdfPageSize, 'fit'>, [number, number]> = {
  a4: [595.28, 841.89],
  letter: [612, 792],
};

async function imageFileToEmbedBytes(
  file: File
): Promise<{ bytes: Uint8Array; kind: 'png' | 'jpg' }> {
  const mime = file.type.toLowerCase();
  if (mime === 'image/jpeg' || mime === 'image/jpg') {
    const buffer = await file.arrayBuffer();
    return { bytes: new Uint8Array(buffer), kind: 'jpg' };
  }
  if (mime === 'image/png') {
    const buffer = await file.arrayBuffer();
    return { bytes: new Uint8Array(buffer), kind: 'png' };
  }

  // Fallback: decode any browser-supported image (e.g. WebP, GIF, BMP) onto a canvas as PNG
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new ToolkitError('UNSUPPORTED_FORMAT', `Could not decode "${file.name}".`));
      el.src = objectUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new ToolkitError('UNKNOWN', 'Could not create a canvas context for image conversion.');
    }
    ctx.drawImage(img, 0, 0);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new ToolkitError('UNSUPPORTED_FORMAT', `Could not convert "${file.name}".`))),
        'image/png'
      );
    });
    canvas.width = 0;
    canvas.height = 0;

    const buffer = await pngBlob.arrayBuffer();
    return { bytes: new Uint8Array(buffer), kind: 'png' };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function imagesToPdf(
  files: File[],
  options: ImagesToPdfOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfOutputFile> {
  if (files.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Please select at least one image.');
  }

  try {
    onProgress?.(5, 'Loading PDF engine…');
    const { PDFDocument } = await loadPdfLib();
    const pdfDoc = await PDFDocument.create();

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file || file.size === 0) {
        throw new ToolkitError('INVALID_FILE', `"${file?.name ?? 'Image'}" appears to be empty.`);
      }

      const pct = 10 + Math.round((i / files.length) * 78);
      onProgress?.(pct, `Adding image ${i + 1} of ${files.length}…`);

      const { bytes, kind } = await imageFileToEmbedBytes(file);
      const embedded =
        kind === 'jpg' ? await pdfDoc.embedJpg(bytes) : await pdfDoc.embedPng(bytes);

      const imgWidth = embedded.width;
      const imgHeight = embedded.height;
      const margin = Math.max(0, options.marginPt);

      let pageWidth: number;
      let pageHeight: number;

      if (options.pageSize === 'fit') {
        pageWidth = imgWidth + margin * 2;
        pageHeight = imgHeight + margin * 2;
      } else {
        const [shortSide, longSide] = STANDARD_PAGE_SIZES[options.pageSize];
        const isLandscape = imgWidth > imgHeight;
        pageWidth = isLandscape ? longSide : shortSide;
        pageHeight = isLandscape ? shortSide : longSide;
      }

      const maxDrawWidth = Math.max(1, pageWidth - margin * 2);
      const maxDrawHeight = Math.max(1, pageHeight - margin * 2);
      const scale = Math.min(maxDrawWidth / imgWidth, maxDrawHeight / imgHeight);
      const drawWidth = imgWidth * scale;
      const drawHeight = imgHeight * scale;

      const page = pdfDoc.addPage([pageWidth, pageHeight]);
      page.drawImage(embedded, {
        x: (pageWidth - drawWidth) / 2,
        y: (pageHeight - drawHeight) / 2,
        width: drawWidth,
        height: drawHeight,
      });
    }

    onProgress?.(92, 'Saving PDF…');
    const saved = await pdfDoc.save();
    const cleaned = options.outputFilename?.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '') ?? '';
    const name = cleaned
      ? cleaned.toLowerCase().endsWith('.pdf')
        ? cleaned
        : `${cleaned}.pdf`
      : 'images.pdf';

    onProgress?.(100, `Created PDF with ${files.length} page${files.length === 1 ? '' : 's'}`);
    return {
      name,
      blob: uint8ToPdfBlob(saved),
      pageCount: files.length,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}

export type PdfImageFormat = 'image/jpeg' | 'image/png';

export interface PdfToImageResult {
  name: string;
  blob: Blob;
  pageNumber: number;
  width: number;
  height: number;
}

export interface PdfToImagesOptions {
  format: PdfImageFormat;
  dpi: number;
  quality?: number;
  signal?: AbortSignal;
}

export async function pdfToImages(
  file: File,
  options: PdfToImagesOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfToImageResult[]> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  let loadingTask: ReturnType<Awaited<ReturnType<typeof loadPdfJs>>['getDocument']> | null = null;

  try {
    onProgress?.(5, 'Loading PDF renderer…');
    const pdfjs = await loadPdfJs();
    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);

    loadingTask = pdfjs.getDocument({ data });
    const pdfDoc = await loadingTask.promise;
    const totalPages = pdfDoc.numPages;
    const baseName = getBaseFilename(file.name);
    const padLength = String(totalPages).length;
    const ext = options.format === 'image/png' ? 'png' : 'jpg';
    const scale = Math.max(0.5, options.dpi / 72);
    const quality = options.format === 'image/jpeg' ? Math.max(0.1, Math.min(1, options.quality ?? 0.88)) : undefined;

    const results: PdfToImageResult[] = [];

    // Process strictly one page at a time and release canvas memory immediately after each page.
    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      if (options.signal?.aborted) {
        throw new ToolkitError('UNKNOWN', 'Conversion cancelled.');
      }

      const pct = 8 + Math.round(((pageNumber - 1) / totalPages) * 80);
      onProgress?.(pct, `Converting page ${pageNumber} of ${totalPages}…`);

      const page = await pdfDoc.getPage(pageNumber);
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(viewport.width));
      canvas.height = Math.max(1, Math.round(viewport.height));

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        page.cleanup();
        throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to render this page at the selected DPI.');
      }

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvas, viewport }).promise;
      page.cleanup();

      const width = canvas.width;
      const height = canvas.height;
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new ToolkitError('FILE_TOO_LARGE', 'Could not encode rendered page. Try a lower DPI.'))),
          options.format,
          quality
        );
      });

      canvas.width = 0;
      canvas.height = 0;

      const padded = String(pageNumber).padStart(padLength, '0');
      results.push({
        name: `${baseName}-page-${padded}.${ext}`,
        blob,
        pageNumber,
        width,
        height,
      });
    }

    await pdfDoc.cleanup();
    onProgress?.(88, `Converted ${results.length} page${results.length === 1 ? '' : 's'}`);
    return results;
  } catch (err) {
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
