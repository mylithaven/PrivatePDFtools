import { ToolkitError } from '../lib/errors';
import { decodeImageFile } from './imageService';
import type { LocalOrtDevice } from './backgroundRemovalConfig';

export const REMOVE_BG_MAX_DIMENSION = 1024;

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

function getBaseName(filename: string): string {
  const dotIndex = filename.lastIndexOf('.');
  const raw = (dotIndex > 0 ? filename.slice(0, dotIndex) : filename).trim();
  const safe = raw.replace(/[<>:"/\\|?*\x00-\x1f]/g, '').trim();
  return safe || 'portrait';
}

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

export async function removeImageBackground(
  file: File,
  onProgress?: (progress: number, message: string) => void
): Promise<RemoveBackgroundResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This image file appears to be empty.');
  }

  onProgress?.(4, 'Resizing image to max 1024 px…');
  const { img, cleanup } = await decodeImageFile(file);

  const originalWidth = img.naturalWidth;
  const originalHeight = img.naturalHeight;
  if (originalWidth < 1 || originalHeight < 1) {
    cleanup();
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
    canvas.width = 0;
    cleanup();
    throw new ToolkitError('UNKNOWN', 'Could not initialize canvas to prepare image.');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, width, height);
  cleanup();

  const inputImageData = ctx.getImageData(0, 0, width, height);
  const originalPreviewUrl = await new Promise<string>((resolve) => {
    canvas.toBlob((blob) => {
      resolve(blob ? URL.createObjectURL(blob) : URL.createObjectURL(file));
    }, 'image/png');
  });

  // Transfer pixel copy into the worker
  const bufferCopy = inputImageData.data.buffer.slice(0);
  const worker = getWorker();
  const jobId = ++jobCounter;

  let workerResult: { width: number; height: number; pixels: ArrayBuffer; deviceUsed: LocalOrtDevice };
  try {
    workerResult = await new Promise((resolve, reject) => {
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

      const cleanupListeners = () => {
        worker.removeEventListener('message', handleMessage);
        worker.removeEventListener('error', handleError);
      };

      worker.addEventListener('message', handleMessage);
      worker.addEventListener('error', handleError);
      worker.postMessage(
        {
          type: 'run',
          id: jobId,
          pixels: bufferCopy,
          width,
          height,
        },
        [bufferCopy]
      );
    });
  } catch (err) {
    canvas.width = 0;
    URL.revokeObjectURL(originalPreviewUrl);
    throw err;
  }

  try {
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

    const previewUrl = URL.createObjectURL(blob);
    onProgress?.(100, 'Background removed');

    return {
      name: `${getBaseName(file.name)}-no-bg.png`,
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
    canvas.width = 0;
  }
}
