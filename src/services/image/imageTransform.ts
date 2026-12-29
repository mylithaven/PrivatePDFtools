import { ToolkitError, normalizeError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import { encodeCanvasToTargetSize } from './encodeTargetSize';
import { applyPixelAdjustments, decodeImageFile, encodeCanvasToBmp } from './imageCanvas';
import {
  clampQuality,
  computeCropRectPixels,
  computeOrientedDimensions,
  extensionForMime,
  formatSupportsTransparency,
} from './imageHelpers';
import type {
  ConvertImageOptions,
  ImageEditOptions,
  ImageTransformResult,
  ResizeImageOptions,
} from './imageTypes';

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

    let blob: Blob;
    let usedQuality: number | undefined;
    let targetMet: boolean | undefined;

    if (
      (options.format === 'image/jpeg' || options.format === 'image/webp') &&
      options.targetSizeBytes &&
      options.targetSizeBytes > 0
    ) {
      const encoded = await encodeCanvasToTargetSize(canvas, {
        targetBytes: options.targetSizeBytes,
        format: options.format,
        filename: file.name,
      });
      blob = encoded.blob;
      usedQuality = encoded.quality;
      targetMet = encoded.targetMet;
    } else {
      const quality =
        options.format === 'image/png' ? undefined : clampQuality(options.quality, 0.9);
      usedQuality = quality;

      blob = await new Promise<Blob>((resolve, reject) => {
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
    }

    const ext = extensionForMime(options.format);
    const name = `${getBaseName(file.name, { fallback: 'image' })}-${targetWidth}x${targetHeight}.${ext}`;

    return {
      name,
      blob,
      originalSize: file.size,
      newSize: blob.size,
      width: targetWidth,
      height: targetHeight,
      originalWidth: img.naturalWidth,
      originalHeight: img.naturalHeight,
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
    let usedQuality: number | undefined;
    let targetMet: boolean | undefined;

    if (options.format === 'image/bmp') {
      blob = encodeCanvasToBmp(canvas);
    } else if (
      (options.format === 'image/jpeg' || options.format === 'image/webp') &&
      options.targetSizeBytes &&
      options.targetSizeBytes > 0
    ) {
      const encoded = await encodeCanvasToTargetSize(canvas, {
        targetBytes: options.targetSizeBytes,
        format: options.format,
        filename: file.name,
      });
      blob = encoded.blob;
      usedQuality = encoded.quality;
      targetMet = encoded.targetMet;
    } else {
      const quality =
        options.format === 'image/png' ? undefined : clampQuality(options.quality, 0.9);
      usedQuality = quality;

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
    const name = `${getBaseName(file.name, { fallback: 'image' })}.${ext}`;

    return {
      name,
      blob,
      originalSize: file.size,
      newSize: blob.size,
      width,
      height,
      originalWidth: width,
      originalHeight: height,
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
    const { normalizedRot, orientedWidth, orientedHeight } = computeOrientedDimensions(
      img.naturalWidth,
      img.naturalHeight,
      options.rotation
    );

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

    const { sx, sy, sw, sh } = computeCropRectPixels(orientedWidth, orientedHeight, options.crop);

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

    let blob: Blob;
    let usedQuality: number | undefined;
    let targetMet: boolean | undefined;

    if (
      (options.format === 'image/jpeg' || options.format === 'image/webp') &&
      options.targetSizeBytes &&
      options.targetSizeBytes > 0
    ) {
      const encoded = await encodeCanvasToTargetSize(outCanvas, {
        targetBytes: options.targetSizeBytes,
        format: options.format,
        filename: file.name,
        signal: options.signal,
      });
      blob = encoded.blob;
      usedQuality = encoded.quality;
      targetMet = encoded.targetMet;
    } else {
      const quality =
        options.format === 'image/png' ? undefined : clampQuality(options.quality, 0.92);
      usedQuality = quality;

      blob = await new Promise<Blob>((resolve, reject) => {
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
    }

    const ext = extensionForMime(options.format);
    const name = `${getBaseName(file.name, { fallback: 'image' })}-edited.${ext}`;

    return {
      name,
      blob,
      originalSize: file.size,
      newSize: blob.size,
      width: sw,
      height: sh,
      originalWidth: img.naturalWidth,
      originalHeight: img.naturalHeight,
      usedQuality,
      targetMet,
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
