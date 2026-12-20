import { ToolkitError, normalizeError } from '../lib/errors';

export type CompressImageFormat = 'image/jpeg' | 'image/webp';

export interface CompressImageOptions {
  format: CompressImageFormat;
  /** Quality in range 0.1 to 1.0 */
  quality: number;
  /** Optional target max size in bytes; triggers binary search on quality */
  targetSizeBytes?: number;
}

export interface CompressedImageResult {
  name: string;
  blob: Blob;
  originalSize: number;
  newSize: number;
  savedPercent: number;
  width: number;
  height: number;
  usedQuality?: number;
  targetMet?: boolean;
}

function getBaseName(filename: string): string {
  const dotIndex = filename.lastIndexOf('.');
  return (dotIndex > 0 ? filename.slice(0, dotIndex) : filename).trim() || 'image';
}

export async function decodeImageFile(
  file: File
): Promise<{ img: HTMLImageElement; cleanup: () => void }> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () =>
        reject(new ToolkitError('UNSUPPORTED_FORMAT', `Could not read "${file.name}".`));
      el.src = objectUrl;
    });
    return {
      img,
      cleanup: () => URL.revokeObjectURL(objectUrl),
    };
  } catch (err) {
    URL.revokeObjectURL(objectUrl);
    throw err;
  }
}

export async function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  const { img, cleanup } = await decodeImageFile(file);
  try {
    return { width: img.naturalWidth, height: img.naturalHeight };
  } finally {
    cleanup();
  }
}

function canvasToEncodedBlob(
  canvas: HTMLCanvasElement,
  format: CompressImageFormat,
  quality: number,
  filename: string
): Promise<Blob> {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) =>
        b
          ? resolve(b)
          : reject(
              new ToolkitError(
                'UNSUPPORTED_FORMAT',
                `Could not encode "${filename}" in the selected format.`
              )
            ),
      format,
      quality
    );
  });
}

export async function compressImage(
  file: File,
  options: CompressImageOptions
): Promise<CompressedImageResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', `"${file?.name ?? 'Image'}" appears to be empty.`);
  }

  const { img, cleanup } = await decodeImageFile(file);
  const canvas = document.createElement('canvas');

  try {
    const width = img.naturalWidth;
    const height = img.naturalHeight;
    if (width <= 0 || height <= 0) {
      throw new ToolkitError('INVALID_FILE', `Invalid image dimensions for "${file.name}".`);
    }

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to process this image.');
    }

    // Fill white background for JPEG so transparent PNG/WebP areas do not render black.
    if (options.format === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
    }

    ctx.drawImage(img, 0, 0, width, height);

    let blob: Blob;
    let usedQuality: number;
    let targetMet: boolean | undefined;

    if (options.targetSizeBytes && options.targetSizeBytes > 0) {
      const target = options.targetSizeBytes;
      let low = 0.05;
      let high = 0.96;

      // Check high quality first so we don't degrade images that already fit.
      const highBlob = await canvasToEncodedBlob(canvas, options.format, high, file.name);
      if (options.format === 'image/webp' && highBlob.type !== 'image/webp') {
        throw new ToolkitError(
          'UNSUPPORTED_FORMAT',
          'WebP encoding is not supported in this browser. Try JPG instead.'
        );
      }

      if (highBlob.size <= target) {
        blob = highBlob;
        usedQuality = high;
        targetMet = true;
      } else {
        let bestFit: { blob: Blob; quality: number } | null = null;
        let smallest: { blob: Blob; quality: number } = { blob: highBlob, quality: high };

        for (let iter = 0; iter < 7; iter++) {
          const mid = (low + high) / 2;
          const candidate = await canvasToEncodedBlob(canvas, options.format, mid, file.name);

          if (candidate.size < smallest.blob.size) {
            smallest = { blob: candidate, quality: mid };
          }

          if (candidate.size <= target) {
            bestFit = { blob: candidate, quality: mid };
            low = mid;
          } else {
            high = mid;
          }
        }

        if (bestFit) {
          blob = bestFit.blob;
          usedQuality = bestFit.quality;
          targetMet = true;
        } else {
          blob = smallest.blob;
          usedQuality = smallest.quality;
          targetMet = false;
        }
      }
    } else {
      usedQuality = Math.max(0.1, Math.min(1, options.quality));
      blob = await canvasToEncodedBlob(canvas, options.format, usedQuality, file.name);
      if (options.format === 'image/webp' && blob.type !== 'image/webp') {
        throw new ToolkitError(
          'UNSUPPORTED_FORMAT',
          'WebP encoding is not supported in this browser. Try JPG instead.'
        );
      }
    }

    const ext = options.format === 'image/webp' ? 'webp' : 'jpg';
    const name = `${getBaseName(file.name)}-compressed.${ext}`;
    const originalSize = file.size;
    const newSize = blob.size;
    const savedPercent =
      originalSize > 0 ? Math.round(((originalSize - newSize) / originalSize) * 100) : 0;

    return {
      name,
      blob,
      originalSize,
      newSize,
      savedPercent,
      width,
      height,
      usedQuality,
      targetMet,
    };
  } catch (err) {
    throw normalizeError(err);
  } finally {
    canvas.width = 0;
    canvas.height = 0;
    cleanup();
  }
}

export async function compressImagesBatch(
  files: File[],
  options: CompressImageOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<CompressedImageResult[]> {
  if (files.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Please select at least one image.');
  }

  const results: CompressedImageResult[] = [];
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const pct = Math.round((i / files.length) * 88);
    onProgress?.(pct, `Compressing ${i + 1} of ${files.length}…`);
    const result = await compressImage(file, options);
    results.push(result);
  }

  onProgress?.(88, `Compressed ${results.length} image${results.length === 1 ? '' : 's'}`);
  return results;
}

export type ConvertImageFormat = 'image/jpeg' | 'image/png' | 'image/webp' | 'image/bmp';

export interface ResizeImageOptions {
  width: number;
  height: number;
  format: 'image/jpeg' | 'image/png' | 'image/webp';
  quality?: number;
}

export interface ImageTransformResult {
  name: string;
  blob: Blob;
  originalSize: number;
  newSize: number;
  width: number;
  height: number;
  originalWidth: number;
  originalHeight: number;
}

function extensionForMime(mime: ConvertImageFormat): string {
  switch (mime) {
    case 'image/jpeg':
      return 'jpg';
    case 'image/png':
      return 'png';
    case 'image/webp':
      return 'webp';
    case 'image/bmp':
      return 'bmp';
  }
}

export function formatSupportsTransparency(mime: ConvertImageFormat): boolean {
  return mime === 'image/png' || mime === 'image/webp';
}

export async function detectImageTransparency(file: File): Promise<boolean> {
  const mime = file.type.toLowerCase();
  if (mime === 'image/jpeg' || mime === 'image/jpg' || mime === 'image/bmp') {
    return false;
  }

  const { img, cleanup } = await decodeImageFile(file);
  const canvas = document.createElement('canvas');
  try {
    const maxSample = 256;
    const scale = Math.min(1, maxSample / Math.max(1, img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return false;
    ctx.drawImage(img, 0, 0, w, h);
    const { data } = ctx.getImageData(0, 0, w, h);
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] < 255) {
        return true;
      }
    }
    return false;
  } catch {
    return false;
  } finally {
    canvas.width = 0;
    canvas.height = 0;
    cleanup();
  }
}

function encodeCanvasToBmp(canvas: HTMLCanvasElement): Blob {
  const width = canvas.width;
  const height = canvas.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to encode BMP.');
  }

  const { data } = ctx.getImageData(0, 0, width, height);
  const rowStride = Math.ceil((width * 3) / 4) * 4;
  const pixelArraySize = rowStride * height;
  const headerSize = 54;
  const fileSize = headerSize + pixelArraySize;
  const buffer = new ArrayBuffer(fileSize);
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);

  // BITMAPFILEHEADER (14 bytes)
  bytes[0] = 0x42; // 'B'
  bytes[1] = 0x4d; // 'M'
  view.setUint32(2, fileSize, true);
  view.setUint32(10, headerSize, true);

  // BITMAPINFOHEADER (40 bytes)
  view.setUint32(14, 40, true);
  view.setInt32(18, width, true);
  view.setInt32(22, height, true); // positive = bottom-up rows
  view.setUint16(26, 1, true); // planes
  view.setUint16(28, 24, true); // bits per pixel (RGB)
  view.setUint32(30, 0, true); // BI_RGB (uncompressed)
  view.setUint32(34, pixelArraySize, true);

  // Pixel data (BGR order, bottom row first)
  for (let y = 0; y < height; y++) {
    const srcRow = (height - 1 - y) * width * 4;
    const dstRow = headerSize + y * rowStride;
    for (let x = 0; x < width; x++) {
      const si = srcRow + x * 4;
      const di = dstRow + x * 3;
      bytes[di] = data[si + 2]; // Blue
      bytes[di + 1] = data[si + 1]; // Green
      bytes[di + 2] = data[si]; // Red
    }
  }

  return new Blob([buffer], { type: 'image/bmp' });
}

export async function resizeImage(
  file: File,
  options: ResizeImageOptions
): Promise<ImageTransformResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', `"${file?.name ?? 'Image'}" appears to be empty.`);
  }

  const targetWidth = Math.max(1, Math.round(options.width));
  const targetHeight = Math.max(1, Math.round(options.height));

  if (!Number.isFinite(targetWidth) || !Number.isFinite(targetHeight)) {
    throw new ToolkitError('INVALID_FILE', 'Enter valid pixel dimensions.');
  }

  const { img, cleanup } = await decodeImageFile(file);
  const canvas = document.createElement('canvas');

  try {
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to resize this image.');
    }

    if (options.format === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, targetWidth, targetHeight);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const quality =
      options.format === 'image/png'
        ? undefined
        : Math.max(0.1, Math.min(1, options.quality ?? 0.9));

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) =>
          b
            ? resolve(b)
            : reject(new ToolkitError('UNSUPPORTED_FORMAT', 'Could not encode resized image.')),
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

    const ext = extensionForMime(options.format);
    const name = `${getBaseName(file.name)}-${targetWidth}x${targetHeight}.${ext}`;

    return {
      name,
      blob,
      originalSize: file.size,
      newSize: blob.size,
      width: targetWidth,
      height: targetHeight,
      originalWidth: img.naturalWidth,
      originalHeight: img.naturalHeight,
    };
  } catch (err) {
    throw normalizeError(err);
  } finally {
    canvas.width = 0;
    canvas.height = 0;
    cleanup();
  }
}

export interface ConvertImageOptions {
  format: ConvertImageFormat;
  quality?: number;
}

export async function convertImage(
  file: File,
  options: ConvertImageOptions
): Promise<ImageTransformResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', `"${file?.name ?? 'Image'}" appears to be empty.`);
  }

  const { img, cleanup } = await decodeImageFile(file);
  const canvas = document.createElement('canvas');

  try {
    const width = img.naturalWidth;
    const height = img.naturalHeight;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to convert this image.');
    }

    // Flatten transparency onto white for formats without alpha support
    if (!formatSupportsTransparency(options.format)) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
    }

    ctx.drawImage(img, 0, 0, width, height);

    let blob: Blob;
    if (options.format === 'image/bmp') {
      blob = encodeCanvasToBmp(canvas);
    } else {
      const quality =
        options.format === 'image/png'
          ? undefined
          : Math.max(0.1, Math.min(1, options.quality ?? 0.9));

      blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) =>
            b
              ? resolve(b)
              : reject(
                  new ToolkitError('UNSUPPORTED_FORMAT', 'Could not convert to the selected format.')
                ),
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
    }

    const ext = extensionForMime(options.format);
    const name = `${getBaseName(file.name)}.${ext}`;

    return {
      name,
      blob,
      originalSize: file.size,
      newSize: blob.size,
      width,
      height,
      originalWidth: width,
      originalHeight: height,
    };
  } catch (err) {
    throw normalizeError(err);
  } finally {
    canvas.width = 0;
    canvas.height = 0;
    cleanup();
  }
}

export interface ImageCropRect {
  /** Normalized 0..1 coordinates on the oriented (rotated/flipped) image */
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ImageEditOptions {
  rotation: number;
  flipX: boolean;
  flipY: boolean;
  /** 50 to 150 (100 = unchanged) */
  brightness: number;
  /** 50 to 150 (100 = unchanged) */
  contrast: number;
  grayscale: boolean;
  crop: ImageCropRect;
  format: 'image/jpeg' | 'image/png' | 'image/webp';
  quality?: number;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function applyPixelAdjustments(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  brightness: number,
  contrast: number,
  grayscale: boolean
): void {
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const bFactor = brightness / 100;
  const cFactor = contrast / 100;

  for (let i = 0; i < data.length; i += 4) {
    let r = data[i] * bFactor;
    let g = data[i + 1] * bFactor;
    let b = data[i + 2] * bFactor;

    r = (r - 128) * cFactor + 128;
    g = (g - 128) * cFactor + 128;
    b = (b - 128) * cFactor + 128;

    if (grayscale) {
      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      r = luma;
      g = luma;
      b = luma;
    }

    data[i] = Math.max(0, Math.min(255, r));
    data[i + 1] = Math.max(0, Math.min(255, g));
    data[i + 2] = Math.max(0, Math.min(255, b));
  }

  ctx.putImageData(imageData, 0, 0);
}

export async function applyImageEdits(
  file: File,
  options: ImageEditOptions
): Promise<ImageTransformResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', `"${file?.name ?? 'Image'}" appears to be empty.`);
  }

  const { img, cleanup } = await decodeImageFile(file);
  const orientedCanvas = document.createElement('canvas');
  const outCanvas = document.createElement('canvas');

  try {
    const normalizedRot = ((options.rotation % 360) + 360) % 360;
    const swapSides = normalizedRot === 90 || normalizedRot === 270;
    const orientedWidth = swapSides ? img.naturalHeight : img.naturalWidth;
    const orientedHeight = swapSides ? img.naturalWidth : img.naturalHeight;

    orientedCanvas.width = orientedWidth;
    orientedCanvas.height = orientedHeight;
    const oCtx = orientedCanvas.getContext('2d');
    if (!oCtx) {
      throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to edit this image.');
    }

    oCtx.save();
    oCtx.translate(orientedWidth / 2, orientedHeight / 2);
    oCtx.rotate((normalizedRot * Math.PI) / 180);
    oCtx.scale(options.flipX ? -1 : 1, options.flipY ? -1 : 1);
    oCtx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
    oCtx.restore();

    const cropX = clamp01(options.crop.x);
    const cropY = clamp01(options.crop.y);
    const cropW = Math.max(0.01, Math.min(1 - cropX, options.crop.width));
    const cropH = Math.max(0.01, Math.min(1 - cropY, options.crop.height));

    const sx = Math.round(cropX * orientedWidth);
    const sy = Math.round(cropY * orientedHeight);
    const sw = Math.max(1, Math.round(cropW * orientedWidth));
    const sh = Math.max(1, Math.round(cropH * orientedHeight));

    outCanvas.width = sw;
    outCanvas.height = sh;
    const ctx = outCanvas.getContext('2d');
    if (!ctx) {
      throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to save this image.');
    }

    if (options.format === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, sw, sh);
    }

    const supportsFilter = 'filter' in ctx;
    const needsAdjustment =
      options.brightness !== 100 || options.contrast !== 100 || options.grayscale;

    if (supportsFilter && needsAdjustment) {
      ctx.filter = `brightness(${options.brightness}%) contrast(${options.contrast}%)${
        options.grayscale ? ' grayscale(100%)' : ''
      }`;
    }

    ctx.drawImage(orientedCanvas, sx, sy, sw, sh, 0, 0, sw, sh);

    if (supportsFilter) {
      ctx.filter = 'none';
    } else if (needsAdjustment) {
      applyPixelAdjustments(ctx, sw, sh, options.brightness, options.contrast, options.grayscale);
    }

    const quality =
      options.format === 'image/png'
        ? undefined
        : Math.max(0.1, Math.min(1, options.quality ?? 0.92));

    const blob = await new Promise<Blob>((resolve, reject) => {
      outCanvas.toBlob(
        (b) =>
          b
            ? resolve(b)
            : reject(new ToolkitError('UNSUPPORTED_FORMAT', 'Could not export edited image.')),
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

    const ext = extensionForMime(options.format);
    const name = `${getBaseName(file.name)}-edited.${ext}`;

    return {
      name,
      blob,
      originalSize: file.size,
      newSize: blob.size,
      width: sw,
      height: sh,
      originalWidth: img.naturalWidth,
      originalHeight: img.naturalHeight,
    };
  } catch (err) {
    throw normalizeError(err);
  } finally {
    orientedCanvas.width = 0;
    orientedCanvas.height = 0;
    outCanvas.width = 0;
    outCanvas.height = 0;
    cleanup();
  }
}
