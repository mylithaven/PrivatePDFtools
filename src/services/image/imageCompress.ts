import { ToolkitError, normalizeError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import { canvasToEncodedBlob, decodeImageFile } from './imageCanvas';
import { clampQuality, computeSavedPercent } from './imageHelpers';
import type { CompressImageOptions, CompressedImageResult } from './imageTypes';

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
      usedQuality = clampQuality(options.quality);
      blob = await canvasToEncodedBlob(canvas, options.format, usedQuality, file.name);
      if (options.format === 'image/webp' && blob.type !== 'image/webp') {
        throw new ToolkitError(
          'UNSUPPORTED_FORMAT',
          'WebP encoding is not supported in this browser. Try JPG instead.'
        );
      }
    }

    const ext = options.format === 'image/webp' ? 'webp' : 'jpg';
    const name = `${getBaseName(file.name, { fallback: 'image' })}-compressed.${ext}`;
    const originalSize = file.size;
    const newSize = blob.size;
    const savedPercent = computeSavedPercent(originalSize, newSize);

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
