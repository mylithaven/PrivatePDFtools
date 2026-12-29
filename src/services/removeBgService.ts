import { ToolkitError } from '../lib/errors';
import { getBaseName } from '../lib/fileNames';
import { decodeImageFile } from './imageService';
import type { LocalOrtDevice } from './backgroundRemovalConfig';

export const REMOVE_BG_MAX_DIMENSION = 1024;
export const REMOVE_BG_MAX_BATCH_SIZE = 20;

export interface RemoveBackgroundOptions {
  signal?: AbortSignal;
  createOriginalPreview?: boolean;
}

export interface RemoveBackgroundResult {
  name: string;
  blob: Blob;
  previewUrl: string;
  originalPreviewUrl: string;
  width: number;
  height: number;
  originalWidth: number;
  originalHeight: number;
  deviceUsed: LocalOrtDevice;
}

type WorkerOutMessage =
  | { type: 'progress'; id: number; progress: number; message: string }
  | {
      type: 'done';
      id: number;
      width: number;
      height: number;
      pixels: ArrayBuffer;
      deviceUsed: LocalOrtDevice;
    }
  | { type: 'error'; id: number; message: string; isOutOfMemory: boolean };

let sharedWorker: Worker | null = null;
let jobCounter = 0;

function getWorker(): Worker {
  if (!sharedWorker) {
    sharedWorker = new Worker(new URL('../workers/removeBg.worker.ts', import.meta.url), {
      type: 'module',
    });
  }
  return sharedWorker;
}

export function terminateRemoveBgWorker(): void {
  if (sharedWorker) {
    sharedWorker.terminate();
    sharedWorker = null;
  }
}

function releaseCanvas(canvas: HTMLCanvasElement): void {
  canvas.width = 0;
  canvas.height = 0;
}

function createAbortError(): DOMException {
  return new DOMException('Background removal cancelled.', 'AbortError');
}

async function decodeSourceForCanvas(file: File): Promise<{
  source: CanvasImageSource;
  originalWidth: number;
  originalHeight: number;
  release: () => void;
}> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file);
      return {
        source: bitmap,
        originalWidth: bitmap.width,
        originalHeight: bitmap.height,
        release: () => bitmap.close(),
      };
    } catch {
      // Fall back to HTMLImageElement decoding for formats createImageBitmap rejects
    }
  }

  const { img, cleanup } = await decodeImageFile(file);
  return {
    source: img,
    originalWidth: img.naturalWidth,
    originalHeight: img.naturalHeight,
    release: () => {
      cleanup();
      img.src = '';
    },
  };
}

export async function removeImageBackground(
  file: File,
  onProgress?: (progress: number, message: string) => void,
  options: RemoveBackgroundOptions = {}
): Promise<RemoveBackgroundResult> {
  const { signal, createOriginalPreview = true } = options;
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This image file appears to be empty.');
  }
  if (signal?.aborted) {
    throw createAbortError();
  }

  onProgress?.(4, 'Resizing image to max 1024 px…');
  const decoded = await decodeSourceForCanvas(file);

  if (signal?.aborted) {
    decoded.release();
    throw createAbortError();
  }

  const { originalWidth, originalHeight } = decoded;
  if (originalWidth < 1 || originalHeight < 1) {
    decoded.release();
    throw new ToolkitError('INVALID_FILE', 'Could not read image dimensions.');
  }

  const maxSide = Math.max(originalWidth, originalHeight);
  const scale = maxSide > REMOVE_BG_MAX_DIMENSION ? REMOVE_BG_MAX_DIMENSION / maxSide : 1;
  const width = Math.max(1, Math.round(originalWidth * scale));
  const height = Math.max(1, Math.round(originalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    releaseCanvas(canvas);
    decoded.release();
    throw new ToolkitError('UNKNOWN', 'Could not initialize canvas to prepare image.');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(decoded.source, 0, 0, width, height);
  // Immediately release decoded bitmap/image after drawing onto the <=1024 px canvas
  decoded.release();

  let inputImageData: ImageData | null = ctx.getImageData(0, 0, width, height);
  const originalPreviewUrl = createOriginalPreview
    ? await new Promise<string>((resolve) => {
        canvas.toBlob((blob) => {
          resolve(blob ? URL.createObjectURL(blob) : '');
        }, 'image/png');
      })
    : '';

  if (signal?.aborted) {
    inputImageData = null;
    releaseCanvas(canvas);
    if (originalPreviewUrl) URL.revokeObjectURL(originalPreviewUrl);
    throw createAbortError();
  }

  // Transfer pixel copy into the worker and clear main-thread ImageData reference
  let bufferCopy: ArrayBuffer | null = inputImageData.data.buffer.slice(0);
  inputImageData = null;
  ctx.clearRect(0, 0, width, height);

  const worker = getWorker();
  const jobId = ++jobCounter;

  let workerResult: { width: number; height: number; pixels: ArrayBuffer; deviceUsed: LocalOrtDevice };
  try {
    workerResult = await new Promise((resolve, reject) => {
      const cleanupListeners = () => {
        worker.removeEventListener('message', handleMessage);
        worker.removeEventListener('error', handleError);
        signal?.removeEventListener('abort', handleAbort);
      };

      const handleAbort = () => {
        cleanupListeners();
        terminateRemoveBgWorker();
        reject(createAbortError());
      };

      const handleMessage = (event: MessageEvent<WorkerOutMessage>) => {
        const msg = event.data;
        if (!msg || msg.id !== jobId) return;

        if (msg.type === 'progress') {
          onProgress?.(msg.progress, msg.message);
        } else if (msg.type === 'done') {
          cleanupListeners();
          resolve({
            width: msg.width,
            height: msg.height,
            pixels: msg.pixels,
            deviceUsed: msg.deviceUsed,
          });
        } else if (msg.type === 'error') {
          cleanupListeners();
          reject(new ToolkitError('UNKNOWN', msg.message));
        }
      };

      const handleError = (event: ErrorEvent) => {
        cleanupListeners();
        const message = event.message?.toLowerCase().includes('memory')
          ? 'Your device ran out of memory while processing this image. Close other tabs and try a smaller photo.'
          : 'Background removal worker crashed or failed to start. Try refreshing the page or closing other tabs.';
        reject(new ToolkitError('UNKNOWN', message));
      };

      worker.addEventListener('message', handleMessage);
      worker.addEventListener('error', handleError);
      signal?.addEventListener('abort', handleAbort, { once: true });

      const transferable = bufferCopy;
      bufferCopy = null;
      if (!transferable) {
        cleanupListeners();
        reject(new ToolkitError('UNKNOWN', 'Could not prepare image buffer.'));
        return;
      }

      worker.postMessage(
        {
          type: 'run',
          id: jobId,
          pixels: transferable,
          width,
          height,
        },
        [transferable]
      );
    });
  } catch (err) {
    bufferCopy = null;
    releaseCanvas(canvas);
    if (originalPreviewUrl) URL.revokeObjectURL(originalPreviewUrl);
    throw err;
  }

  try {
    if (signal?.aborted) {
      if (originalPreviewUrl) URL.revokeObjectURL(originalPreviewUrl);
      throw createAbortError();
    }

    const outPixels = new Uint8ClampedArray(workerResult.pixels);
    const outImageData = new ImageData(outPixels, workerResult.width, workerResult.height);
    if (canvas.width !== workerResult.width) canvas.width = workerResult.width;
    if (canvas.height !== workerResult.height) canvas.height = workerResult.height;
    ctx.clearRect(0, 0, workerResult.width, workerResult.height);
    ctx.putImageData(outImageData, 0, 0);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) =>
          b
            ? resolve(b)
            : reject(new ToolkitError('UNKNOWN', 'Could not encode transparent PNG.')),
        'image/png'
      );
    });

    if (signal?.aborted) {
      if (originalPreviewUrl) URL.revokeObjectURL(originalPreviewUrl);
      throw createAbortError();
    }

    const previewUrl = URL.createObjectURL(blob);
    onProgress?.(100, 'Background removed');

    return {
      name: `${getBaseName(file.name, { sanitize: true, fallback: 'portrait' })}-no-bg.png`,
      blob,
      previewUrl,
      originalPreviewUrl,
      width: workerResult.width,
      height: workerResult.height,
      originalWidth,
      originalHeight,
      deviceUsed: workerResult.deviceUsed,
    };
  } finally {
    releaseCanvas(canvas);
  }
}
