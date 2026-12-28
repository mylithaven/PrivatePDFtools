/// <reference lib="webworker" />
import { getBaseName } from '../lib/fileNames';

export type WorkerImageFormat = 'image/jpeg' | 'image/png' | 'image/webp' | 'image/bmp';

export type ImageWorkerRequest =
  | {
      type: 'compress';
      files: File[];
      format: 'image/jpeg' | 'image/webp';
      quality: number;
      targetSizeBytes?: number;
    }
  | {
      type: 'resize';
      files: File[];
      width: number;
      height: number;
      format: 'image/jpeg' | 'image/png' | 'image/webp';
      quality: number;
      preserveAspect?: boolean;
    }
  | {
      type: 'convert';
      files: File[];
      format: WorkerImageFormat;
      quality: number;
    }
  | {
      type: 'strip-metadata';
      files: File[];
      format: 'image/jpeg' | 'image/png' | 'image/webp';
      quality: number;
    };

export interface WorkerImageResult {
  name: string;
  blob: Blob;
  originalSize: number;
  newSize: number;
  savedPercent: number;
  width: number;
  height: number;
  originalWidth: number;
  originalHeight: number;
  usedQuality?: number;
  targetMet?: boolean;
}

export type ImageWorkerResponse =
  | { type: 'progress'; progress: number; message: string }
  | { type: 'done'; results: WorkerImageResult[] }
  | { type: 'error'; message: string };


function extensionForMime(mime: WorkerImageFormat): string {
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

function encodeOffscreenToBmp(canvas: OffscreenCanvas): Blob {
  const width = canvas.width;
  const height = canvas.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Not enough memory to encode BMP.');
  }

  const { data } = ctx.getImageData(0, 0, width, height);
  const rowStride = Math.ceil((width * 3) / 4) * 4;
  const pixelArraySize = rowStride * height;
  const headerSize = 54;
  const fileSize = headerSize + pixelArraySize;
  const buffer = new ArrayBuffer(fileSize);
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);

  bytes[0] = 0x42;
  bytes[1] = 0x4d;
  view.setUint32(2, fileSize, true);
  view.setUint32(10, headerSize, true);

  view.setUint32(14, 40, true);
  view.setInt32(18, width, true);
  view.setInt32(22, height, true);
  view.setUint16(26, 1, true);
  view.setUint16(28, 24, true);
  view.setUint32(30, 0, true);
  view.setUint32(34, pixelArraySize, true);

  for (let y = 0; y < height; y++) {
    const srcRow = (height - 1 - y) * width * 4;
    const dstRow = headerSize + y * rowStride;
    for (let x = 0; x < width; x++) {
      const si = srcRow + x * 4;
      const di = dstRow + x * 3;
      bytes[di] = data[si + 2];
      bytes[di + 1] = data[si + 1];
      bytes[di + 2] = data[si];
    }
  }

  return new Blob([buffer], { type: 'image/bmp' });
}

function computeTargetDimensions(
  originalWidth: number,
  originalHeight: number,
  req: ImageWorkerRequest
): { width: number; height: number } {
  if (req.type !== 'resize') {
    return { width: originalWidth, height: originalHeight };
  }

  if (req.preserveAspect) {
    if (req.width > 0 && req.height <= 0) {
      const w = Math.max(1, Math.round(req.width));
      const h = Math.max(1, Math.round((originalHeight / originalWidth) * w));
      return { width: w, height: h };
    }
    if (req.height > 0 && req.width <= 0) {
      const h = Math.max(1, Math.round(req.height));
      const w = Math.max(1, Math.round((originalWidth / originalHeight) * h));
      return { width: w, height: h };
    }
    if (req.width > 0 && req.height > 0) {
      const scale = Math.min(req.width / originalWidth, req.height / originalHeight);
      return {
        width: Math.max(1, Math.round(originalWidth * scale)),
        height: Math.max(1, Math.round(originalHeight * scale)),
      };
    }
    return { width: originalWidth, height: originalHeight };
  }

  return {
    width: Math.max(1, Math.round(req.width)),
    height: Math.max(1, Math.round(req.height)),
  };
}

async function processSingleFile(
  file: File,
  req: ImageWorkerRequest
): Promise<WorkerImageResult> {
  if (!file || file.size === 0) {
    throw new Error(`"${file?.name ?? 'Image'}" appears to be empty.`);
  }

  const bitmap = await createImageBitmap(file);
  const originalWidth = bitmap.width;
  const originalHeight = bitmap.height;

  const { width: targetWidth, height: targetHeight } = computeTargetDimensions(
    originalWidth,
    originalHeight,
    req
  );

  const canvas = new OffscreenCanvas(targetWidth, targetHeight);
  try {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Not enough browser memory to process this image.');
    }

    if (req.format === 'image/jpeg' || req.format === 'image/bmp') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, targetWidth, targetHeight);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);

    let blob: Blob;
    let usedQuality: number | undefined;
    let targetMet: boolean | undefined;

    if (req.format === 'image/bmp') {
      blob = encodeOffscreenToBmp(canvas);
    } else if (req.type === 'compress' && req.targetSizeBytes && req.targetSizeBytes > 0) {
      const target = req.targetSizeBytes;
      let low = 0.05;
      let high = 0.96;

      const highBlob = await canvas.convertToBlob({ type: req.format, quality: high });
      if (req.format === 'image/webp' && highBlob.type !== 'image/webp') {
        throw new Error('WebP encoding is not supported in this browser. Try JPG instead.');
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
          const candidate = await canvas.convertToBlob({ type: req.format, quality: mid });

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
      const quality =
        req.format === 'image/png' ? undefined : Math.max(0.1, Math.min(1, req.quality));
      usedQuality = quality;
      blob = await canvas.convertToBlob({ type: req.format, quality });
      if (req.format === 'image/webp' && blob.type !== 'image/webp') {
        throw new Error('WebP encoding is not supported in this browser. Try JPG instead.');
      }
    }

    const ext = extensionForMime(req.format);
    const base = getBaseName(file.name, { fallback: 'image' });
    const name =
      req.type === 'compress'
        ? `${base}-compressed.${ext}`
        : req.type === 'resize'
          ? `${base}-${targetWidth}x${targetHeight}.${ext}`
          : req.type === 'strip-metadata'
            ? `${base}-clean.${ext}`
            : `${base}.${ext}`;

    const savedPercent =
      file.size > 0 ? Math.round(((file.size - blob.size) / file.size) * 100) : 0;

    return {
      name,
      blob,
      originalSize: file.size,
      newSize: blob.size,
      savedPercent,
      width: targetWidth,
      height: targetHeight,
      originalWidth,
      originalHeight,
      usedQuality,
      targetMet,
    };
  } finally {
    bitmap.close();
    canvas.width = 0;
    canvas.height = 0;
  }
}

self.addEventListener('message', async (event: MessageEvent<ImageWorkerRequest>) => {
  const req = event.data;
  const files = req.files;

  try {
    if (!files || files.length === 0) {
      throw new Error('Please select at least one image.');
    }

    const results: WorkerImageResult[] = [];
    const actionLabel =
      req.type === 'compress'
        ? 'Compressing'
        : req.type === 'resize'
          ? 'Resizing'
          : req.type === 'strip-metadata'
            ? 'Removing metadata'
            : 'Converting';

    for (let i = 0; i < files.length; i++) {
      const pct = Math.round((i / files.length) * 88);
      const progressMsg: ImageWorkerResponse = {
        type: 'progress',
        progress: pct,
        message: `${actionLabel} ${i + 1} of ${files.length}…`,
      };
      self.postMessage(progressMsg);

      const res = await processSingleFile(files[i], req);
      results.push(res);
    }

    const doneMsg: ImageWorkerResponse = {
      type: 'done',
      results,
    };
    self.postMessage(doneMsg);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Image processing failed.';
    const errorMsg: ImageWorkerResponse = {
      type: 'error',
      message,
    };
    self.postMessage(errorMsg);
  }
});
