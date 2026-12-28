import { ToolkitError } from '../../lib/errors';
import { applyPixelAdjustmentsToBuffer, encodeRgbaToBmpBuffer } from './imageHelpers';
import type { CompressImageFormat } from './imageTypes';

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

export function canvasToEncodedBlob(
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

export function encodeCanvasToBmp(canvas: HTMLCanvasElement): Blob {
  const width = canvas.width;
  const height = canvas.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to encode BMP.');
  }

  const { data } = ctx.getImageData(0, 0, width, height);
  return new Blob([encodeRgbaToBmpBuffer(data, width, height)], { type: 'image/bmp' });
}

export function applyPixelAdjustments(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  brightness: number,
  contrast: number,
  grayscale: boolean
): void {
  const imageData = ctx.getImageData(0, 0, width, height);
  applyPixelAdjustmentsToBuffer(imageData.data, brightness, contrast, grayscale);
  ctx.putImageData(imageData, 0, 0);
}
