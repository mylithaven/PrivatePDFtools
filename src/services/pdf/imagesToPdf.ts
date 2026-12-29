import { ToolkitError, normalizeError } from '../../lib/errors';
import {
  buildImagePdfTierPlan,
  sanitizePdfFilename,
  scaleDimensionsToMaxEdge,
  selectSmallestImagePdfCandidate,
  type ImageToPdfPageSize,
} from './imagesToPdfTarget';
import {
  STANDARD_PAGE_SIZES,
  loadPdfLib,
  uint8ToPdfBlob,
  type PdfOutputFile,
} from './loaders';

export {
  IMAGE_PDF_SCALE_TIERS,
  buildImagePdfTierPlan,
  sanitizePdfFilename,
  scaleDimensionsToMaxEdge,
  selectSmallestImagePdfCandidate,
  type ImagePdfScaleTier,
  type ImageToPdfPageSize,
} from './imagesToPdfTarget';

export interface ImagesToPdfOptions {
  pageSize: ImageToPdfPageSize;
  marginPt: number;
  outputFilename?: string;
  targetSizeBytes?: number;
  signal?: AbortSignal;
}

export interface ImagesToPdfResult extends PdfOutputFile {
  originalSize: number;
  targetMet?: boolean;
  targetBytes?: number;
  usedQuality?: number;
}

function createAbortError(): Error {
  const err = new Error('Operation cancelled.');
  err.name = 'AbortError';
  return err;
}

function isAbortError(err: unknown): boolean {
  return err instanceof Error && err.name === 'AbortError';
}

function throwIfAborted(signal?: AbortSignal): void {
  if (signal?.aborted) {
    throw createAbortError();
  }
}

function drawEmbeddedImagePage(
  pdfDoc: import('pdf-lib').PDFDocument,
  embedded: import('pdf-lib').PDFImage,
  pageSize: ImageToPdfPageSize,
  marginPt: number
): void {
  const imgWidth = embedded.width;
  const imgHeight = embedded.height;
  const margin = Math.max(0, marginPt);

  let pageWidth: number;
  let pageHeight: number;

  if (pageSize === 'fit') {
    pageWidth = imgWidth + margin * 2;
    pageHeight = imgHeight + margin * 2;
  } else {
    const [shortSide, longSide] = STANDARD_PAGE_SIZES[pageSize];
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

async function decodeHtmlImage(file: File, signal?: AbortSignal): Promise<HTMLImageElement> {
  throwIfAborted(signal);
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () =>
        reject(new ToolkitError('UNSUPPORTED_FORMAT', `Could not decode "${file.name}".`));
      el.src = objectUrl;
    });
    throwIfAborted(signal);
    return img;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

async function imageFileToEmbedBytes(
  file: File,
  signal?: AbortSignal
): Promise<{ bytes: Uint8Array; kind: 'png' | 'jpg' }> {
  throwIfAborted(signal);
  const mime = file.type.toLowerCase();
  if (mime === 'image/jpeg' || mime === 'image/jpg') {
    const buffer = await file.arrayBuffer();
    return { bytes: new Uint8Array(buffer), kind: 'jpg' };
  }
  if (mime === 'image/png') {
    const buffer = await file.arrayBuffer();
    return { bytes: new Uint8Array(buffer), kind: 'png' };
  }

  const img = await decodeHtmlImage(file, signal);
  const canvas = document.createElement('canvas');
  try {
    canvas.width = Math.max(1, img.naturalWidth);
    canvas.height = Math.max(1, img.naturalHeight);
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new ToolkitError('UNKNOWN', 'Could not create a canvas context for image conversion.');
    }
    ctx.drawImage(img, 0, 0);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) =>
          b
            ? resolve(b)
            : reject(new ToolkitError('UNSUPPORTED_FORMAT', `Could not convert "${file.name}".`)),
        'image/png'
      );
    });
    const buffer = await pngBlob.arrayBuffer();
    return { bytes: new Uint8Array(buffer), kind: 'png' };
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

async function encodeImageFileAsScaledJpeg(
  file: File,
  maxEdgePx: number | null,
  quality: number,
  signal?: AbortSignal
): Promise<Uint8Array> {
  const img = await decodeHtmlImage(file, signal);
  const { width, height } = scaleDimensionsToMaxEdge(
    img.naturalWidth,
    img.naturalHeight,
    maxEdgePx
  );

  const canvas = document.createElement('canvas');
  try {
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to resize image.');
    }
    // White background prevents dark blocks when flattening transparent PNG/WebP to JPEG
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    const jpegBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) =>
          b
            ? resolve(b)
            : reject(new ToolkitError('UNSUPPORTED_FORMAT', `Could not encode "${file.name}".`)),
        'image/jpeg',
        quality
      );
    });
    throwIfAborted(signal);
    return new Uint8Array(await jpegBlob.arrayBuffer());
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

async function buildStandardImagesPdf(
  PDFDocument: typeof import('pdf-lib').PDFDocument,
  files: File[],
  options: ImagesToPdfOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<Blob> {
  const pdfDoc = await PDFDocument.create();

  for (let i = 0; i < files.length; i += 1) {
    throwIfAborted(options.signal);
    const file = files[i];
    const pct = 10 + Math.round((i / files.length) * 78);
    onProgress?.(pct, `Adding image ${i + 1} of ${files.length}…`);

    const { bytes, kind } = await imageFileToEmbedBytes(file, options.signal);
    const embedded =
      kind === 'jpg' ? await pdfDoc.embedJpg(bytes) : await pdfDoc.embedPng(bytes);

    drawEmbeddedImagePage(pdfDoc, embedded, options.pageSize, options.marginPt);
  }

  onProgress?.(92, 'Saving PDF…');
  const saved = await pdfDoc.save();
  return uint8ToPdfBlob(saved);
}

async function buildTargetSizeImagesPdf(
  PDFDocument: typeof import('pdf-lib').PDFDocument,
  files: File[],
  options: ImagesToPdfOptions,
  targetBytes: number,
  originalSize: number,
  onProgress?: (progress: number, message: string) => void
): Promise<{ blob: Blob; usedQuality?: number; targetMet: boolean }> {
  const candidates: Array<{ blob: Blob; usedQuality?: number }> = [];

  if (originalSize <= targetBytes * 1.1) {
    onProgress?.(10, 'Checking standard quality…');
    const standardBlob = await buildStandardImagesPdf(PDFDocument, files, options);
    candidates.push({ blob: standardBlob });
    if (standardBlob.size <= targetBytes) {
      return { blob: standardBlob, targetMet: true };
    }
  }

  const tiers = buildImagePdfTierPlan(targetBytes, files.length);

  for (let tierIdx = 0; tierIdx < tiers.length; tierIdx += 1) {
    throwIfAborted(options.signal);
    const tier = tiers[tierIdx];
    const pdfDoc = await PDFDocument.create();

    for (let i = 0; i < files.length; i += 1) {
      throwIfAborted(options.signal);
      const pct = Math.min(
        90,
        12 + Math.round(((tierIdx * files.length + i) / (tiers.length * files.length)) * 78)
      );
      onProgress?.(
        pct,
        `Fitting PDF (${Math.round(tier.quality * 100)}% quality, image ${i + 1} of ${files.length})…`
      );

      const jpgBytes = await encodeImageFileAsScaledJpeg(
        files[i],
        tier.maxEdgePx,
        tier.quality,
        options.signal
      );
      const embedded = await pdfDoc.embedJpg(jpgBytes);
      drawEmbeddedImagePage(pdfDoc, embedded, options.pageSize, options.marginPt);
    }

    const saved = await pdfDoc.save();
    const blob = uint8ToPdfBlob(saved);
    candidates.push({ blob, usedQuality: tier.quality });

    if (blob.size <= targetBytes) {
      return { blob, usedQuality: tier.quality, targetMet: true };
    }
  }

  const smallest = selectSmallestImagePdfCandidate(candidates);
  return {
    blob: smallest.blob,
    usedQuality: smallest.usedQuality,
    targetMet: smallest.blob.size <= targetBytes,
  };
}

export async function imagesToPdf(
  files: File[],
  options: ImagesToPdfOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<ImagesToPdfResult> {
  if (files.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Please select at least one image.');
  }

  let originalSize = 0;
  for (const file of files) {
    if (!file || file.size === 0) {
      throw new ToolkitError('INVALID_FILE', `"${file?.name ?? 'Image'}" appears to be empty.`);
    }
    originalSize += file.size;
  }

  try {
    throwIfAborted(options.signal);
    onProgress?.(5, 'Loading PDF engine…');
    const { PDFDocument } = await loadPdfLib();
    throwIfAborted(options.signal);

    const name = sanitizePdfFilename(options.outputFilename);
    const hasTarget =
      options.targetSizeBytes !== undefined && options.targetSizeBytes > 0;

    if (hasTarget && options.targetSizeBytes) {
      const targeted = await buildTargetSizeImagesPdf(
        PDFDocument,
        files,
        options,
        options.targetSizeBytes,
        originalSize,
        onProgress
      );
      onProgress?.(
        100,
        `Created PDF with ${files.length} page${files.length === 1 ? '' : 's'}`
      );
      return {
        name,
        blob: targeted.blob,
        pageCount: files.length,
        originalSize,
        targetMet: targeted.targetMet,
        targetBytes: options.targetSizeBytes,
        usedQuality: targeted.usedQuality,
      };
    }

    const blob = await buildStandardImagesPdf(PDFDocument, files, options, onProgress);
    onProgress?.(
      100,
      `Created PDF with ${files.length} page${files.length === 1 ? '' : 's'}`
    );
    return {
      name,
      blob,
      pageCount: files.length,
      originalSize,
    };
  } catch (err) {
    if (isAbortError(err) || options.signal?.aborted) {
      throw createAbortError();
    }
    throw normalizeError(err);
  }
}
