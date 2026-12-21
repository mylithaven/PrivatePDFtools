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

export function setPdfJsLoaderForTests(
  loader: (() => Promise<typeof import('pdfjs-dist')>) | null
): void {
  pdfJsPromise = loader ? loader() : null;
}

export function mapPdfJsError(
  err: unknown,
  pdfjs: typeof import('pdfjs-dist'),
  hadPassword: boolean
): ToolkitError {
  if (err && typeof err === 'object' && 'name' in err && (err as { name: unknown }).name === 'PasswordException') {
    const code = 'code' in err ? Number((err as { code: unknown }).code) : NaN;
    if (hadPassword || code === pdfjs.PasswordResponses.INCORRECT_PASSWORD) {
      return new ToolkitError('WRONG_PASSWORD', 'Incorrect password. Please try again.', err);
    }
    return new ToolkitError(
      'ENCRYPTED_PDF',
      'This PDF is password-protected. Enter the password to unlock it.',
      err
    );
  }
  return normalizeError(err);
}

/**
 * Loads a PDF into pdf-lib. For unencrypted PDFs, loads directly (vector-preserving).
 * For password-protected PDFs (which pdf-lib v1 cannot decrypt natively), unlocks
 * via pdf.js in memory and rebuilds an unencrypted pdf-lib document page by page.
 */
async function loadPdfLibDocument(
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
    loadingTask = pdfjs.getDocument({ data: new Uint8Array(bytes.slice(0)), password });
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
      const scale = 2;
      const renderViewport = page.getViewport({ scale });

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

      const jpgBytes = new Uint8Array(await jpgBlob.arrayBuffer());
      const embedded = await unlockedDoc.embedJpg(jpgBytes);
      const outPage = unlockedDoc.addPage([baseViewport.width, baseViewport.height]);
      outPage.drawImage(embedded, {
        x: 0,
        y: 0,
        width: baseViewport.width,
        height: baseViewport.height,
      });
    }

    await pdfDoc.cleanup();
    return unlockedDoc;
  } catch (err) {
    throw mapPdfJsError(err, pdfjs, true);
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

    loadingTask = pdfjs.getDocument(password ? { data, password } : { data });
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

export interface MergePdfResult {
  blob: Blob;
  pageCount: number;
}

export async function mergePdfFiles(
  files: File[],
  onProgress?: (progress: number, message: string) => void,
  passwords?: Array<string | undefined>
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

      const sourcePdf = await loadPdfLibDocument(file, passwords?.[i], onProgress);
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

    loadingTask = pdfjs.getDocument(
      options.password ? { data, password: options.password } : { data }
    );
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
  onProgress?: (progress: number, message: string) => void,
  password?: string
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
    const sourcePdf = await loadPdfLibDocument(file, password, onProgress);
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

      const pct = 42 + Math.round((i / groups.length) * 44);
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
  onProgress?: (progress: number, message: string) => void,
  password?: string
): Promise<PdfOutputFile[]> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  try {
    onProgress?.(5, 'Loading PDF engine…');
    const { PDFDocument } = await loadPdfLib();
    const sourcePdf = await loadPdfLibDocument(file, password, onProgress);
    const totalPages = sourcePdf.getPageCount();
    const baseName = getBaseFilename(file.name);
    const padLength = String(totalPages).length;
    const outputs: PdfOutputFile[] = [];

    for (let i = 0; i < totalPages; i++) {
      const pct = 42 + Math.round((i / totalPages) * 44);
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
  onProgress?: (progress: number, message: string) => void,
  password?: string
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
    const sourcePdf = await loadPdfLibDocument(file, password, onProgress);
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

    onProgress?.(55, `Extracting ${indices.length} page${indices.length === 1 ? '' : 's'}…`);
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

export type PdfImageFormat = 'image/jpeg' | 'image/png' | 'image/webp';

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
  password?: string;
}

export async function pdfToImages(
  file: File,
  options: PdfToImagesOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfToImageResult[]> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;

  try {
    onProgress?.(5, 'Loading PDF renderer…');
    pdfjs = await loadPdfJs();
    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);

    loadingTask = pdfjs.getDocument(
      options.password ? { data, password: options.password } : { data }
    );
    const pdfDoc = await loadingTask.promise;
    const totalPages = pdfDoc.numPages;
    const baseName = getBaseFilename(file.name);
    const padLength = String(totalPages).length;
    const ext =
      options.format === 'image/png'
        ? 'png'
        : options.format === 'image/webp'
          ? 'webp'
          : 'jpg';
    const scale = Math.max(0.5, options.dpi / 72);
    const quality =
      options.format === 'image/png'
        ? undefined
        : Math.max(0.1, Math.min(1, options.quality ?? 0.88));

    const results: PdfToImageResult[] = [];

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
          (b) =>
            b
              ? resolve(b)
              : reject(new ToolkitError('FILE_TOO_LARGE', 'Could not encode rendered page. Try a lower DPI.')),
          options.format,
          quality
        );
      });

      if (options.format === 'image/webp' && blob.type !== 'image/webp') {
        throw new ToolkitError(
          'UNSUPPORTED_FORMAT',
          'WebP encoding is not supported in this browser. Try JPG or PNG.'
        );
      }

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

export type ClearableMetadataField =
  | 'title'
  | 'author'
  | 'subject'
  | 'creator'
  | 'producer'
  | 'creationDate'
  | 'modificationDate';

export interface PdfMetadataInfo {
  title: string | null;
  author: string | null;
  subject: string | null;
  creator: string | null;
  producer: string | null;
  creationDate: string | null;
  modificationDate: string | null;
  pageCount: number;
}

function formatPdfDate(date: Date | undefined): string | null {
  if (!date || Number.isNaN(date.getTime())) return null;
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function parsePdfJsDateString(raw: unknown): string | null {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  // Format: D:YYYYMMDDHHmmSS...
  const match = raw.match(/^D:(\d{4})(\d{2})(\d{2})(\d{2})?(\d{2})?(\d{2})?/);
  if (match) {
    const [, y, m, d, hh = '00', mm = '00', ss = '00'] = match;
    const parsed = new Date(`${y}-${m}-${d}T${hh}:${mm}:${ss}Z`);
    if (!Number.isNaN(parsed.getTime())) {
      return formatPdfDate(parsed);
    }
  }
  return raw.trim();
}

function cleanStringField(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export async function readPdfMetadata(
  file: File,
  password?: string
): Promise<PdfMetadataInfo> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  const { PDFDocument } = await loadPdfLib();
  const bytes = await file.arrayBuffer();

  try {
    const doc = await PDFDocument.load(bytes, { updateMetadata: false });
    return {
      title: cleanStringField(doc.getTitle()),
      author: cleanStringField(doc.getAuthor()),
      subject: cleanStringField(doc.getSubject()),
      creator: cleanStringField(doc.getCreator()),
      producer: cleanStringField(doc.getProducer()),
      creationDate: formatPdfDate(doc.getCreationDate()),
      modificationDate: formatPdfDate(doc.getModificationDate()),
      pageCount: doc.getPageCount(),
    };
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

  // For encrypted PDFs, read real metadata via pdf.js using the provided password.
  const pdfjs = await loadPdfJs();
  let loadingTask: ReturnType<typeof pdfjs.getDocument> | null = null;
  try {
    loadingTask = pdfjs.getDocument({ data: new Uint8Array(bytes.slice(0)), password });
    const pdfDoc = await loadingTask.promise;
    const pageCount = pdfDoc.numPages;
    const meta = await pdfDoc.getMetadata();
    const info = (meta?.info ?? {}) as Record<string, unknown>;
    await pdfDoc.cleanup();

    const toStr = (val: unknown): string | null =>
      typeof val === 'string' && val.trim() ? val.trim() : null;

    return {
      title: toStr(info.Title),
      author: toStr(info.Author),
      subject: toStr(info.Subject),
      creator: toStr(info.Creator),
      producer: toStr(info.Producer),
      creationDate: parsePdfJsDateString(info.CreationDate),
      modificationDate: parsePdfJsDateString(info.ModDate),
      pageCount,
    };
  } catch (err) {
    throw mapPdfJsError(err, pdfjs, true);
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

export async function clearPdfMetadata(
  file: File,
  fields: ClearableMetadataField[],
  password?: string,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfOutputFile> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  try {
    onProgress?.(10, 'Loading PDF engine…');
    const { PDFDocument, PDFDict, PDFName } = await loadPdfLib();
    const bytes = await file.arrayBuffer();

    let doc: import('pdf-lib').PDFDocument;
    try {
      doc = await PDFDocument.load(bytes, { updateMetadata: false });
    } catch (loadErr) {
      const normalized = normalizeError(loadErr);
      if (normalized.code !== 'ENCRYPTED_PDF') {
        throw normalized;
      }
      // Encrypted PDF: unlock via pdf.js into a fresh unencrypted document without setting metadata
      doc = await loadPdfLibDocument(file, password, onProgress);
    }

    onProgress?.(60, 'Clearing selected metadata…');

    const keyMap: Record<ClearableMetadataField, string> = {
      title: 'Title',
      author: 'Author',
      subject: 'Subject',
      creator: 'Creator',
      producer: 'Producer',
      creationDate: 'CreationDate',
      modificationDate: 'ModDate',
    };

    const infoRef = doc.context.trailerInfo.Info;
    const infoDict = infoRef ? doc.context.lookup(infoRef) : undefined;
    if (infoDict instanceof PDFDict) {
      for (const field of fields) {
        infoDict.delete(PDFName.of(keyMap[field]));
      }
    } else {
      for (const field of fields) {
        if (field === 'title') doc.setTitle('');
        if (field === 'author') doc.setAuthor('');
        if (field === 'subject') doc.setSubject('');
        if (field === 'creator') doc.setCreator('');
        if (field === 'producer') doc.setProducer('');
      }
    }

    onProgress?.(88, 'Saving PDF…');
    const saved = await doc.save();
    const baseName = getBaseFilename(file.name);

    onProgress?.(100, `Cleared ${fields.length} field${fields.length === 1 ? '' : 's'}`);
    return {
      name: `${baseName}-cleaned.pdf`,
      blob: uint8ToPdfBlob(saved),
      pageCount: doc.getPageCount(),
    };
  } catch (err) {
    throw normalizeError(err);
  }
}

export type WatermarkPosition =
  | 'center'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';

export type PageNumberPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export type PageNumberFormat = 'number' | 'page-x' | 'x-of-y' | 'page-x-of-y';

export interface WatermarkOptions {
  enabled: boolean;
  text: string;
  opacity: number;
  fontSize: number;
  rotation: number;
  position: WatermarkPosition;
}

export interface PageNumberOptions {
  enabled: boolean;
  position: PageNumberPosition;
  startNumber: number;
  format: PageNumberFormat;
  fontSize?: number;
}

export interface StampPdfOptions {
  watermark?: WatermarkOptions;
  pageNumbers?: PageNumberOptions;
  /** 1-based page numbers to stamp. Defaults to all pages. */
  pageNumbersToApply?: number[];
  password?: string;
}

function formatPageNumberLabel(
  current: number,
  last: number,
  format: PageNumberFormat
): string {
  switch (format) {
    case 'page-x':
      return `Page ${current}`;
    case 'x-of-y':
      return `${current} / ${last}`;
    case 'page-x-of-y':
      return `Page ${current} of ${last}`;
    case 'number':
    default:
      return String(current);
  }
}

export async function applyWatermarkAndPageNumbers(
  file: File,
  options: StampPdfOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfOutputFile> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  const wm = options.watermark?.enabled && options.watermark.text.trim()
    ? options.watermark
    : null;
  const pn = options.pageNumbers?.enabled ? options.pageNumbers : null;

  if (!wm && !pn) {
    throw new ToolkitError(
      'INVALID_FILE',
      'Enable watermark text or page numbers before applying.'
    );
  }

  try {
    onProgress?.(5, 'Loading PDF engine…');
    const { StandardFonts, rgb, degrees } = await loadPdfLib();
    const doc = await loadPdfLibDocument(file, options.password, onProgress);
    const totalDocPages = doc.getPageCount();
    const font = await doc.embedFont(StandardFonts.Helvetica);

    const targetPages =
      options.pageNumbersToApply && options.pageNumbersToApply.length > 0
        ? Array.from(new Set(options.pageNumbersToApply))
            .filter((p) => p >= 1 && p <= totalDocPages)
            .sort((a, b) => a - b)
        : Array.from({ length: totalDocPages }, (_, idx) => idx + 1);

    if (targetPages.length === 0) {
      throw new ToolkitError(
        'INVALID_FILE',
        `No valid pages selected (document has ${totalDocPages} page${totalDocPages === 1 ? '' : 's'}).`
      );
    }

    const startNum = pn ? Math.max(0, Math.round(pn.startNumber)) : 1;
    const lastNum = startNum + targetPages.length - 1;
    const margin = 36;

    for (let i = 0; i < targetPages.length; i++) {
      const pageNumber1Based = targetPages[i];
      const page = doc.getPage(pageNumber1Based - 1);
      const { width, height } = page.getSize();

      const pct = 42 + Math.round((i / targetPages.length) * 46);
      onProgress?.(pct, `Updating page ${i + 1} of ${targetPages.length}…`);

      if (wm) {
        const text = wm.text.trim();
        const fontSize = Math.max(8, Math.min(200, wm.fontSize));
        const opacity = Math.max(0.05, Math.min(1, wm.opacity));
        const angleRad = (wm.rotation * Math.PI) / 180;
        const textWidth = font.widthOfTextAtSize(text, fontSize);
        const textHeight = font.heightAtSize(fontSize, { descender: false });

        // Rotated vector from origin to center of text box
        const dx = (textWidth / 2) * Math.cos(angleRad) - (textHeight / 2) * Math.sin(angleRad);
        const dy = (textWidth / 2) * Math.sin(angleRad) + (textHeight / 2) * Math.cos(angleRad);

        let cx = width / 2;
        let cy = height / 2;
        const padX = Math.max(margin, Math.abs(textWidth * Math.cos(angleRad)) / 2 + 24);
        const padY = Math.max(margin, Math.abs(textWidth * Math.sin(angleRad)) / 2 + textHeight + 24);

        switch (wm.position) {
          case 'top-left':
            cx = Math.min(width / 2, padX);
            cy = Math.max(height / 2, height - padY);
            break;
          case 'top-right':
            cx = Math.max(width / 2, width - padX);
            cy = Math.max(height / 2, height - padY);
            break;
          case 'bottom-left':
            cx = Math.min(width / 2, padX);
            cy = Math.min(height / 2, padY);
            break;
          case 'bottom-right':
            cx = Math.max(width / 2, width - padX);
            cy = Math.min(height / 2, padY);
            break;
          case 'center':
          default:
            cx = width / 2;
            cy = height / 2;
            break;
        }

        page.drawText(text, {
          x: cx - dx,
          y: cy - dy,
          size: fontSize,
          font,
          color: rgb(0.25, 0.25, 0.28),
          opacity,
          rotate: degrees(wm.rotation),
        });
      }

      if (pn) {
        const numSize = pn.fontSize ?? 11;
        const label = formatPageNumberLabel(startNum + i, lastNum, pn.format);
        const labelWidth = font.widthOfTextAtSize(label, numSize);
        const edge = 28;

        let x = (width - labelWidth) / 2;
        if (pn.position.endsWith('left')) x = edge;
        if (pn.position.endsWith('right')) x = width - labelWidth - edge;

        const y = pn.position.startsWith('top') ? height - edge : edge;

        page.drawText(label, {
          x,
          y,
          size: numSize,
          font,
          color: rgb(0.2, 0.2, 0.22),
          opacity: 0.9,
        });
      }
    }

    onProgress?.(92, 'Saving PDF…');
    const saved = await doc.save();
    const baseName = getBaseFilename(file.name);

    onProgress?.(100, `Updated ${targetPages.length} page${targetPages.length === 1 ? '' : 's'}`);
    return {
      name: `${baseName}-stamped.pdf`,
      blob: uint8ToPdfBlob(saved),
      pageCount: totalDocPages,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}

export type TextToPdfPageSize = 'a4' | 'letter';

export interface TextToPdfOptions {
  fontSize: number;
  marginPt: number;
  pageSize?: TextToPdfPageSize;
  outputFilename?: string;
}

export interface TextToPdfResult extends PdfOutputFile {
  replacedCharacters: number;
}

function normalizeTextForWinAnsi(raw: string): string {
  return raw
    .replace(/\r\n?/g, '\n')
    .replace(/\t/g, '    ')
    .replace(/[\u2018\u2019\u201A]/g, "'")
    .replace(/[\u201C\u201D\u201E]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u00A0/g, ' ')
    .replace(/\u2022/g, '- ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '');
}

function sanitizeLineForFont(
  line: string,
  font: import('pdf-lib').PDFFont,
  fontSize: number
): { text: string; replaced: number } {
  try {
    font.widthOfTextAtSize(line, fontSize);
    return { text: line, replaced: 0 };
  } catch {
    let out = '';
    let replaced = 0;
    for (const ch of Array.from(line)) {
      try {
        font.widthOfTextAtSize(ch, fontSize);
        out += ch;
      } catch {
        out += '?';
        replaced += 1;
      }
    }
    return { text: out, replaced };
  }
}

function wrapParagraphToWidth(
  paragraph: string,
  font: import('pdf-lib').PDFFont,
  fontSize: number,
  maxWidth: number
): string[] {
  if (!paragraph) return [''];
  if (font.widthOfTextAtSize(paragraph, fontSize) <= maxWidth) {
    return [paragraph];
  }

  const lines: string[] = [];
  const tokens = paragraph.match(/\S+|\s+/g) ?? [paragraph];
  let current = '';

  const breakLongToken = (token: string) => {
    let chunk = '';
    for (const ch of Array.from(token)) {
      const candidate = chunk + ch;
      if (chunk && font.widthOfTextAtSize(candidate, fontSize) > maxWidth) {
        lines.push(chunk);
        chunk = ch;
      } else {
        chunk = candidate;
      }
    }
    current = chunk;
  };

  for (const token of tokens) {
    const isWhitespace = /^\s+$/.test(token);
    if (!current && isWhitespace) {
      // Preserve leading indentation when a line starts fresh only if it fits reasonably
      if (font.widthOfTextAtSize(token, fontSize) < maxWidth * 0.5) {
        current = token;
      }
      continue;
    }

    const candidate = current + token;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
      continue;
    }

    if (current.trimEnd()) {
      lines.push(current.trimEnd());
      current = '';
    }

    if (isWhitespace) {
      continue;
    }

    if (font.widthOfTextAtSize(token, fontSize) <= maxWidth) {
      current = token;
    } else {
      breakLongToken(token);
    }
  }

  if (current) {
    lines.push(current.trimEnd());
  }

  return lines.length > 0 ? lines : [''];
}

export async function textToPdf(
  text: string,
  options: TextToPdfOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<TextToPdfResult> {
  if (!text.trim()) {
    throw new ToolkitError('INVALID_FILE', 'Enter text or upload a .txt file first.');
  }

  try {
    onProgress?.(10, 'Loading PDF engine…');
    const { PDFDocument, StandardFonts, rgb } = await loadPdfLib();
    const pdfDoc = await PDFDocument.create();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    const fontSize = Math.max(6, Math.min(48, options.fontSize));
    const pageSizeKey: TextToPdfPageSize = options.pageSize ?? 'a4';
    const [pageWidth, pageHeight] = STANDARD_PAGE_SIZES[pageSizeKey];
    const maxSafeMargin = Math.floor(Math.min(pageWidth, pageHeight) / 3);
    const margin = Math.max(0, Math.min(maxSafeMargin, options.marginPt));
    const maxWidth = Math.max(40, pageWidth - margin * 2);
    const lineHeight = fontSize * 1.4;

    onProgress?.(30, 'Laying out text…');
    const normalized = normalizeTextForWinAnsi(text);
    const rawParagraphs = normalized.split('\n');

    let replacedCharacters = 0;
    const wrappedLines: string[] = [];

    for (const rawParagraph of rawParagraphs) {
      const { text: safeParagraph, replaced } = sanitizeLineForFont(rawParagraph, font, fontSize);
      replacedCharacters += replaced;
      const lines = wrapParagraphToWidth(safeParagraph, font, fontSize, maxWidth);
      for (const line of lines) {
        wrappedLines.push(line);
      }
    }

    const totalLines = Math.max(1, wrappedLines.length);
    let page = pdfDoc.addPage([pageWidth, pageHeight]);
    let y = pageHeight - margin - fontSize;

    for (let i = 0; i < wrappedLines.length; i++) {
      if (y < margin) {
        page = pdfDoc.addPage([pageWidth, pageHeight]);
        y = pageHeight - margin - fontSize;
      }

      const line = wrappedLines[i];
      if (line.length > 0) {
        page.drawText(line, {
          x: margin,
          y,
          size: fontSize,
          font,
          color: rgb(0.11, 0.11, 0.12),
        });
      }

      y -= lineHeight;

      if (i % 50 === 0 || i === wrappedLines.length - 1) {
        const pct = 35 + Math.round(((i + 1) / totalLines) * 50);
        onProgress?.(pct, `Writing page ${pdfDoc.getPageCount()}…`);
      }
    }

    onProgress?.(92, 'Saving PDF…');
    const saved = await pdfDoc.save();
    const cleaned = options.outputFilename?.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '') ?? '';
    const name = cleaned
      ? cleaned.toLowerCase().endsWith('.pdf')
        ? cleaned
        : `${cleaned}.pdf`
      : 'document.pdf';
    const pageCount = pdfDoc.getPageCount();

    onProgress?.(100, `Created PDF with ${pageCount} page${pageCount === 1 ? '' : 's'}`);
    return {
      name,
      blob: uint8ToPdfBlob(saved),
      pageCount,
      replacedCharacters,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}

export interface PdfTextPage {
  pageNumber: number;
  text: string;
}

export interface PdfToTextOptions {
  password?: string;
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

    loadingTask = pdfjs.getDocument(
      options.password ? { data, password: options.password } : { data }
    );
    const pdfDoc = await loadingTask.promise;
    const totalPages = pdfDoc.numPages;
    const pages: PdfTextPage[] = [];
    let characterCount = 0;
    let wordCount = 0;

    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      const pct = 10 + Math.round(((pageNumber - 1) / totalPages) * 82);
      onProgress?.(pct, `Extracting page ${pageNumber} of ${totalPages}…`);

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
    onProgress?.(100, `Extracted text from ${totalPages} page${totalPages === 1 ? '' : 's'}`);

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

export interface CompressPdfOptions {
  dpi: number;
  quality: number;
  password?: string;
  signal?: AbortSignal;
}

export interface CompressPdfResult extends PdfOutputFile {
  originalSize: number;
  compressedSize: number;
  isLarger: boolean;
}

export async function compressPdf(
  file: File,
  options: CompressPdfOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<CompressPdfResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;

  try {
    onProgress?.(4, 'Loading PDF engines…');
    const [loadedPdfJs, { PDFDocument }] = await Promise.all([loadPdfJs(), loadPdfLib()]);
    pdfjs = loadedPdfJs;

    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);

    loadingTask = pdfjs.getDocument(
      options.password ? { data, password: options.password } : { data }
    );
    const sourceDoc = await loadingTask.promise;
    const totalPages = sourceDoc.numPages;

    const outDoc = await PDFDocument.create();
    const scale = Math.max(0.5, Math.min(4, options.dpi / 72));
    const quality = Math.max(0.1, Math.min(1, options.quality));

    // Render, encode to JPEG, embed, and release each page sequentially to keep memory low.
    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      if (options.signal?.aborted) {
        throw new ToolkitError('UNKNOWN', 'Compression cancelled.');
      }

      const pct = 8 + Math.round(((pageNumber - 1) / totalPages) * 80);
      onProgress?.(pct, `Compressing page ${pageNumber} of ${totalPages}…`);

      const page = await sourceDoc.getPage(pageNumber);
      const baseViewport = page.getViewport({ scale: 1 });
      const renderViewport = page.getViewport({ scale });

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(renderViewport.width));
      canvas.height = Math.max(1, Math.round(renderViewport.height));

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        page.cleanup();
        throw new ToolkitError(
          'FILE_TOO_LARGE',
          'Not enough browser memory to render this page at the selected DPI.'
        );
      }

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvas, viewport: renderViewport }).promise;
      page.cleanup();

      const jpegBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) =>
            b
              ? resolve(b)
              : reject(
                  new ToolkitError(
                    'FILE_TOO_LARGE',
                    'Could not encode rendered page as JPEG. Try a lower DPI.'
                  )
                ),
          'image/jpeg',
          quality
        );
      });

      canvas.width = 0;
      canvas.height = 0;

      const jpegBytes = new Uint8Array(await jpegBlob.arrayBuffer());
      const embedded = await outDoc.embedJpg(jpegBytes);
      const outPage = outDoc.addPage([baseViewport.width, baseViewport.height]);
      outPage.drawImage(embedded, {
        x: 0,
        y: 0,
        width: baseViewport.width,
        height: baseViewport.height,
      });
    }

    await sourceDoc.cleanup();

    onProgress?.(92, 'Saving compressed PDF…');
    const saved = await outDoc.save();
    const blob = uint8ToPdfBlob(saved);
    const baseName = getBaseFilename(file.name);
    const originalSize = file.size;
    const compressedSize = blob.size;
    const isLarger = compressedSize >= originalSize;

    onProgress?.(
      100,
      isLarger
        ? 'Finished (output is larger than original)'
        : `Compressed ${totalPages} page${totalPages === 1 ? '' : 's'}`
    );

    return {
      name: `${baseName}-compressed.pdf`,
      blob,
      pageCount: totalPages,
      originalSize,
      compressedSize,
      isLarger,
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
      onProgress?.(pct, `Processing page ${i + 1} of ${totalSourcePages}…`);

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

    onProgress?.(92, 'Saving PDF…');
    const saved = await outDoc.save();
    const baseName = getBaseFilename(file.name);
    const outCount = outDoc.getPageCount();

    onProgress?.(100, `Saved PDF with ${outCount} page${outCount === 1 ? '' : 's'}`);
    return {
      name: `${baseName}-pages.pdf`,
      blob: uint8ToPdfBlob(saved),
      pageCount: outCount,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}



