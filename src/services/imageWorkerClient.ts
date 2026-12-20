import { normalizeError } from '../lib/errors';
import {
  compressImagesBatch,
  type CompressImageOptions,
  type CompressedImageResult,
} from './imageService';
import type { ImageWorkerRequest, ImageWorkerResponse } from '../workers/image.worker';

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
