import { getBaseName } from '../lib/fileNames';
import { decodeHeicWithWasmToCanvas, HEIC_WASM_URL } from './heicWasmDecoder';
import { encodeCanvasToTargetSize } from './image/encodeTargetSize';

export { HEIC_WASM_URL };

export const HEIC_ACCEPTED_TYPES =
  '.heic,.heif,.avif,.svg,image/heic,image/heif,image/heic-sequence,image/heif-sequence,image/avif,image/svg+xml';

export type SupportedInputKind = 'heic' | 'avif' | 'svg' | 'other';
export type HeicOutputFormat = 'image/jpeg' | 'image/png' | 'image/webp';
export type DecoderUsed = 'native' | 'libheif-wasm' | 'img-element';

export interface ConvertHeicOptions {
  format: HeicOutputFormat;
  /** Quality from 0.1 to 1.0 (used for JPG/WebP output when no targetSizeBytes is set). */
  quality: number;
  /** Optional target file size in bytes (only applies to JPG and WebP). */
  targetSizeBytes?: number;
  filenameOverride?: string;
  signal?: AbortSignal;
  onStatus?: (message: string) => void;
}

export interface HeicConvertResult {
  blob: Blob;
  filename: string;
  width: number;
  height: number;
  decoderUsed: DecoderUsed;
  inputKind: SupportedInputKind;
  usedQuality?: number;
  targetMet?: boolean;
}

function throwIfAborted(signal?: AbortSignal): void {
  if (!signal?.aborted) return;
  const err = new Error('Operation cancelled.');
  err.name = 'AbortError';
  throw err;
}

export function detectInputKind(file: { name: string; type?: string }): SupportedInputKind {
  const mime = (file.type ?? '').toLowerCase().trim();
  const name = file.name.toLowerCase();

  if (
    mime === 'image/heic' ||
    mime === 'image/heif' ||
    mime === 'image/heic-sequence' ||
    mime === 'image/heif-sequence' ||
    name.endsWith('.heic') ||
    name.endsWith('.heif')
  ) {
    return 'heic';
  }
  if (mime === 'image/avif' || name.endsWith('.avif')) {
    return 'avif';
  }
  if (mime === 'image/svg+xml' || name.endsWith('.svg')) {
    return 'svg';
  }
  return 'other';
}

export function getOutputExtension(format: HeicOutputFormat): 'jpg' | 'png' | 'webp' {
  if (format === 'image/jpeg') return 'jpg';
  if (format === 'image/webp') return 'webp';
  return 'png';
}

export function buildConvertedFilename(originalName: string, format: HeicOutputFormat): string {
  const base = getBaseName(originalName) || 'image';
  return `${base}.${getOutputExtension(format)}`;
}

export function clampJpegQuality(quality: number): number {
  if (!Number.isFinite(quality)) return 0.9;
  return Math.min(1, Math.max(0.1, quality));
}

function getCanvasContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not create a canvas context in this browser.');
  }
  return ctx;
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: HeicOutputFormat,
  quality: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const q = format === 'image/png' ? undefined : clampJpegQuality(quality);
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Could not encode the converted image.'));
          return;
        }
        if (format === 'image/webp' && blob.type !== 'image/webp') {
          reject(new Error('WebP encoding is not supported in this browser. Try JPG or PNG.'));
          return;
        }
        resolve(blob);
      },
      format,
      q
    );
  });
}

async function drawSourceToBlob(
  source: CanvasImageSource,
  width: number,
  height: number,
  filename: string,
  options: ConvertHeicOptions
): Promise<{ blob: Blob; usedQuality?: number; targetMet?: boolean }> {
  const { format, quality, targetSizeBytes, signal } = options;
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new Error('This image reported invalid dimensions.');
  }
  throwIfAborted(signal);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width);
  canvas.height = Math.round(height);
  try {
    const ctx = getCanvasContext(canvas);
    if (format === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);

    if (
      (format === 'image/jpeg' || format === 'image/webp') &&
      typeof targetSizeBytes === 'number' &&
      targetSizeBytes > 0
    ) {
      const targetResult = await encodeCanvasToTargetSize(canvas, {
        targetBytes: targetSizeBytes,
        format,
        filename,
        signal,
      });
      return {
        blob: targetResult.blob,
        usedQuality: targetResult.quality,
        targetMet: targetResult.targetMet,
      };
    }

    const blob = await canvasToBlob(canvas, format, quality);
    return {
      blob,
      usedQuality: format === 'image/png' ? undefined : clampJpegQuality(quality),
    };
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

/**
 * Loads SVG or raster files strictly through a detached <img> element so SVG
 * markup is never inserted into the document DOM.
 */
function loadDetachedImage(file: Blob): Promise<{ img: HTMLImageElement; cleanup: () => void }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.decoding = 'async';

    const cleanup = () => {
      img.onload = null;
      img.onerror = null;
      URL.revokeObjectURL(url);
    };

    img.onload = () => resolve({ img, cleanup });
    img.onerror = () => {
      cleanup();
      reject(new Error('This browser could not decode this image file.'));
    };
    img.src = url;
  });
}

export async function convertWithHeicSupport(
  file: File,
  options: ConvertHeicOptions
): Promise<HeicConvertResult> {
  throwIfAborted(options.signal);
  const inputKind = detectInputKind(file);
  const { format, onStatus } = options;
  const filename = options.filenameOverride ?? buildConvertedFilename(file.name, format);

  if (inputKind === 'svg') {
    onStatus?.(`Rendering ${file.name}…`);
    const { img, cleanup } = await loadDetachedImage(file);
    try {
      const width = img.naturalWidth || img.width || 1024;
      const height = img.naturalHeight || img.height || 1024;
      const encoded = await drawSourceToBlob(img, width, height, filename, options);
      return { ...encoded, filename, width, height, decoderUsed: 'img-element', inputKind };
    } finally {
      cleanup();
    }
  }

  // Try native createImageBitmap first (instant & 0 KB download on Safari for HEIC,
  // and standard for AVIF / other raster formats in modern browsers).
  try {
    const bitmap = await createImageBitmap(file);
    try {
      const width = bitmap.width;
      const height = bitmap.height;
      const encoded = await drawSourceToBlob(bitmap, width, height, filename, options);
      return { ...encoded, filename, width, height, decoderUsed: 'native', inputKind };
    } finally {
      bitmap.close();
    }
  } catch (nativeErr) {
    if (nativeErr instanceof Error && nativeErr.name === 'AbortError') {
      throw nativeErr;
    }

    if (inputKind === 'heic') {
      const decoded = await decodeHeicWithWasmToCanvas(
        file,
        { signal: options.signal, onStatus: options.onStatus },
        (tempCanvas, width, height) => drawSourceToBlob(tempCanvas, width, height, filename, options)
      );
      return {
        ...decoded,
        filename,
        decoderUsed: 'libheif-wasm',
        inputKind,
      };
    }

    if (inputKind === 'avif') {
      // Secondary browser fallback for AVIF via detached <img>
      try {
        const { img, cleanup } = await loadDetachedImage(file);
        try {
          const width = img.naturalWidth || img.width;
          const height = img.naturalHeight || img.height;
          const encoded = await drawSourceToBlob(img, width, height, filename, options);
          return { ...encoded, filename, width, height, decoderUsed: 'img-element', inputKind };
        } finally {
          cleanup();
        }
      } catch (avifErr) {
        if (avifErr instanceof Error && avifErr.name === 'AbortError') {
          throw avifErr;
        }
        throw new Error(
          'This browser could not decode this AVIF image. Try a recent version of Chrome, Safari, Firefox, or Edge.'
        );
      }
    }

    throw nativeErr instanceof Error
      ? nativeErr
      : new Error('Could not decode this image file.');
  }
}

export async function createConvertedZip(
  items: ReadonlyArray<{ filename: string; blob: Blob }>
): Promise<Blob> {
  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  const usedNames = new Map<string, number>();

  for (const item of items) {
    const count = usedNames.get(item.filename) ?? 0;
    usedNames.set(item.filename, count + 1);
    let uniqueName = item.filename;
    if (count > 0) {
      const dot = item.filename.lastIndexOf('.');
      uniqueName =
        dot > 0
          ? `${item.filename.slice(0, dot)}-${count + 1}${item.filename.slice(dot)}`
          : `${item.filename}-${count + 1}`;
    }
    zip.file(uniqueName, item.blob);
  }

  return zip.generateAsync({ type: 'blob' });
}
