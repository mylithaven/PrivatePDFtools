import { ToolkitError, normalizeError } from '../lib/errors';
import { stripImageMetadata } from './exifService';
import {
  compressImage,
  compressImagesBatch,
  convertImage,
  getImageDimensions,
  resizeImage,
  type CompressImageOptions,
  type CompressedImageResult,
} from './imageService';
import type {
  ImageWorkerRequest,
  ImageWorkerResponse,
  WorkerImageResult,
} from '../workers/image.worker';

export function supportsOffscreenImageWorker(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof Worker !== 'undefined' &&
    typeof OffscreenCanvas !== 'undefined' &&
    typeof createImageBitmap !== 'undefined'
  );
}

export async function runCompressInWorker(
  files: File[],
  options: CompressImageOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<CompressedImageResult[]> {
  if (!supportsOffscreenImageWorker()) {
    return compressImagesBatch(files, options, onProgress);
  }

  let worker: Worker;
  try {
    worker = new Worker(new URL('../workers/image.worker.ts', import.meta.url), {
      type: 'module',
    });
  } catch {
    return compressImagesBatch(files, options, onProgress);
  }

  return new Promise<CompressedImageResult[]>((resolve, reject) => {
    worker.onmessage = (event: MessageEvent<ImageWorkerResponse>) => {
      const msg = event.data;
      if (msg.type === 'progress') {
        onProgress?.(msg.progress, msg.message);
      } else if (msg.type === 'done') {
        worker.terminate();
        onProgress?.(88, `Compressed ${msg.results.length} image${msg.results.length === 1 ? '' : 's'}`);
        resolve(
          msg.results.map((item) => ({
            name: item.name,
            blob: item.blob,
            originalSize: item.originalSize,
            newSize: item.newSize,
            savedPercent: item.savedPercent,
            width: item.width,
            height: item.height,
            usedQuality: item.usedQuality,
            targetMet: item.targetMet,
          }))
        );
      } else if (msg.type === 'error') {
        worker.terminate();
        reject(normalizeError(new Error(msg.message)));
      }
    };

    worker.onerror = () => {
      worker.terminate();
      // Fall back cleanly to main thread if worker fails at runtime
      compressImagesBatch(files, options, onProgress).then(resolve, reject);
    };

    const request: ImageWorkerRequest = {
      type: 'compress',
      files,
      format: options.format,
      quality: options.quality,
      targetSizeBytes: options.targetSizeBytes,
    };
    worker.postMessage(request);
  });
}

export type SingleImageOpSpec =
  | {
      type: 'compress';
      format: 'image/jpeg' | 'image/webp';
      quality: number;
      targetSizeBytes?: number;
    }
  | {
      type: 'convert';
      format: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/bmp';
      quality: number;
      targetSizeBytes?: number;
    }
  | {
      type: 'resize';
      width: number;
      height: number;
      format: 'image/jpeg' | 'image/png' | 'image/webp';
      quality: number;
      targetSizeBytes?: number;
      preserveAspect?: boolean;
    }
  | {
      type: 'strip-metadata';
      format: 'image/jpeg' | 'image/png' | 'image/webp';
      quality: number;
    };

async function runSingleImageFallback(
  file: File,
  spec: SingleImageOpSpec
): Promise<WorkerImageResult> {
  if (spec.type === 'compress') {
    const res = await compressImage(file, {
      format: spec.format,
      quality: spec.quality,
      targetSizeBytes: spec.targetSizeBytes,
    });
    return {
      ...res,
      originalWidth: res.width,
      originalHeight: res.height,
    };
  }

  if (spec.type === 'convert') {
    const res = await convertImage(file, {
      format: spec.format,
      quality: spec.quality,
      targetSizeBytes: spec.targetSizeBytes,
    });
    return {
      ...res,
      savedPercent:
        res.originalSize > 0 ? Math.round(((res.originalSize - res.newSize) / res.originalSize) * 100) : 0,
    };
  }

  if (spec.type === 'resize') {
    let targetW = spec.width;
    let targetH = spec.height;
    if (spec.preserveAspect) {
      const dims = await getImageDimensions(file);
      if (spec.width > 0 && spec.height <= 0) {
        targetW = Math.max(1, Math.round(spec.width));
        targetH = Math.max(1, Math.round((dims.height / dims.width) * targetW));
      } else if (spec.height > 0 && spec.width <= 0) {
        targetH = Math.max(1, Math.round(spec.height));
        targetW = Math.max(1, Math.round((dims.width / dims.height) * targetH));
      } else if (spec.width > 0 && spec.height > 0) {
        const scale = Math.min(spec.width / dims.width, spec.height / dims.height);
        targetW = Math.max(1, Math.round(dims.width * scale));
        targetH = Math.max(1, Math.round(dims.height * scale));
      } else {
        targetW = dims.width;
        targetH = dims.height;
      }
    }
    const res = await resizeImage(file, {
      width: targetW,
      height: targetH,
      format: spec.format,
      quality: spec.quality,
      targetSizeBytes: spec.targetSizeBytes,
    });
    return {
      ...res,
      savedPercent:
        res.originalSize > 0 ? Math.round(((res.originalSize - res.newSize) / res.originalSize) * 100) : 0,
    };
  }

  const res = await stripImageMetadata(file, {
    format: spec.format,
    quality: spec.quality,
  });
  return {
    name: res.name,
    blob: res.blob,
    originalSize: res.originalSize,
    newSize: res.newSize,
    savedPercent:
      res.originalSize > 0 ? Math.round(((res.originalSize - res.newSize) / res.originalSize) * 100) : 0,
    width: res.width,
    height: res.height,
    originalWidth: res.width,
    originalHeight: res.height,
  };
}

/**
 * Processes a single image in an image Web Worker with AbortSignal cancellation
 * and automatic main-thread fallback if OffscreenCanvas workers are unsupported.
 */
export async function runSingleImageOpInWorker(
  file: File,
  spec: SingleImageOpSpec,
  signal?: AbortSignal
): Promise<WorkerImageResult> {
  if (signal?.aborted) {
    throw new ToolkitError('UNKNOWN', 'Cancelled.');
  }

  if (!supportsOffscreenImageWorker()) {
    return runSingleImageFallback(file, spec);
  }

  let worker: Worker;
  try {
    worker = new Worker(new URL('../workers/image.worker.ts', import.meta.url), {
      type: 'module',
    });
  } catch {
    return runSingleImageFallback(file, spec);
  }

  return new Promise<WorkerImageResult>((resolve, reject) => {
    let settled = false;

    const cleanup = () => {
      signal?.removeEventListener('abort', handleAbort);
    };

    const handleAbort = () => {
      if (settled) return;
      settled = true;
      worker.terminate();
      cleanup();
      reject(new ToolkitError('UNKNOWN', 'Cancelled.'));
    };

    signal?.addEventListener('abort', handleAbort, { once: true });

    worker.onmessage = (event: MessageEvent<ImageWorkerResponse>) => {
      if (settled) return;
      const msg = event.data;
      if (msg.type === 'done') {
        settled = true;
        worker.terminate();
        cleanup();
        const first = msg.results[0];
        if (!first) {
          reject(normalizeError(new Error('No image result returned.')));
          return;
        }
        resolve(first);
      } else if (msg.type === 'error') {
        settled = true;
        worker.terminate();
        cleanup();
        reject(normalizeError(new Error(msg.message)));
      }
    };

    worker.onerror = () => {
      if (settled) return;
      settled = true;
      worker.terminate();
      cleanup();
      runSingleImageFallback(file, spec).then(resolve, reject);
    };

    const request: ImageWorkerRequest = {
      ...spec,
      files: [file],
    } as ImageWorkerRequest;

    worker.postMessage(request);
  });
}

