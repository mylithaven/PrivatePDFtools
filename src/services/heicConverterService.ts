import { getBaseName } from '../lib/fileNames';

export const HEIC_WASM_URL = '/heif/libheif.wasm';
export const HEIC_ACCEPTED_TYPES =
  '.heic,.heif,.avif,.svg,image/heic,image/heif,image/heic-sequence,image/heif-sequence,image/avif,image/svg+xml';

export type SupportedInputKind = 'heic' | 'avif' | 'svg' | 'other';
export type HeicOutputFormat = 'image/jpeg' | 'image/png';
export type DecoderUsed = 'native' | 'libheif-wasm' | 'img-element';

export interface ConvertHeicOptions {
  format: HeicOutputFormat;
  /** Quality from 0.1 to 1.0 (used for JPG output). */
  quality: number;
  onStatus?: (message: string) => void;
}

export interface HeicConvertResult {
  blob: Blob;
  filename: string;
  width: number;
  height: number;
  decoderUsed: DecoderUsed;
  inputKind: SupportedInputKind;
}

interface LibheifImageHandle {
  get_width(): number;
  get_height(): number;
  is_primary?(): boolean;
  display(imageData: ImageData, callback: (displayData: ImageData | null) => void): void;
  free(): void;
}

interface LibheifDecoderLike {
  decoder?: unknown;
  decode(buffer: Uint8Array | ArrayBuffer): LibheifImageHandle[];
}

interface LibheifModuleLike {
  HeifDecoder: new () => LibheifDecoderLike;
  heif_context_free?: (ctx: unknown) => void;
  ready?: Promise<unknown>;
}

let libheifPromise: Promise<LibheifModuleLike> | null = null;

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

export function getOutputExtension(format: HeicOutputFormat): 'jpg' | 'png' {
  return format === 'image/jpeg' ? 'jpg' : 'png';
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
    const q = format === 'image/jpeg' ? clampJpegQuality(quality) : undefined;
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Could not encode the converted image.'));
          return;
        }
        resolve(blob);
      },
      format,
      q
    );
  });
}

function drawSourceToBlob(
  source: CanvasImageSource,
  width: number,
  height: number,
  format: HeicOutputFormat,
  quality: number
): Promise<Blob> {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new Error('This image reported invalid dimensions.');
  }
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width);
  canvas.height = Math.round(height);
  const ctx = getCanvasContext(canvas);
  if (format === 'image/jpeg') {
    // JPG has no transparency channel, so fill white before drawing.
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvasToBlob(canvas, format, quality);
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

async function loadLibheif(): Promise<LibheifModuleLike> {
  if (!libheifPromise) {
    libheifPromise = (async () => {
      const [mod, wasmRes] = await Promise.all([
        import('libheif-js/libheif-wasm/libheif.js'),
        fetch(HEIC_WASM_URL),
      ]);
      if (!wasmRes.ok) {
        throw new Error(`Could not load local HEIC decoder (${wasmRes.status}).`);
      }
      const wasmBinary = new Uint8Array(await wasmRes.arrayBuffer());
      const rawDefault = (mod as { default?: unknown }).default;
      const factory = (typeof rawDefault === 'function' ? rawDefault : mod) as (opts?: {
        wasmBinary?: Uint8Array;
        locateFile?: (path: string) => string;
      }) => LibheifModuleLike | Promise<LibheifModuleLike>;

      const instance = await factory({
        wasmBinary,
        locateFile: (filePath: string) =>
          filePath.endsWith('.wasm') ? HEIC_WASM_URL : filePath,
      });
      if (instance.ready) {
        await instance.ready;
      }
      return instance;
    })().catch((err: unknown) => {
      libheifPromise = null;
      throw err;
    });
  }
  return libheifPromise;
}

async function decodeHeicWithWasm(
  file: File,
  format: HeicOutputFormat,
  quality: number,
  onStatus?: (message: string) => void
): Promise<{ blob: Blob; width: number; height: number }> {
  onStatus?.('Loading local HEIC decoder (1.4 MB WASM, one-time)…');
  const libheif = await loadLibheif();
  const bytes = new Uint8Array(await file.arrayBuffer());
  const decoder = new libheif.HeifDecoder();
  const images = decoder.decode(bytes);

  if (!images || images.length === 0) {
    if (decoder.decoder && libheif.heif_context_free) {
      libheif.heif_context_free(decoder.decoder);
    }
    throw new Error('Could not find a readable image inside this HEIC/HEIF file.');
  }

  try {
    const primary = images.find((img) => img.is_primary?.()) ?? images[0];
    const width = primary.get_width();
    const height = primary.get_height();
    if (!width || !height) {
      throw new Error('This HEIC file reported invalid dimensions.');
    }

    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = width;
    tempCanvas.height = height;
    const tempCtx = getCanvasContext(tempCanvas);
    const imageData = tempCtx.createImageData(width, height);

    await new Promise<void>((resolve, reject) => {
      primary.display(imageData, (displayData) => {
        if (!displayData) {
          reject(new Error('HEIC decoding failed for this file.'));
          return;
        }
        resolve();
      });
    });

    tempCtx.putImageData(imageData, 0, 0);
    const blob = await drawSourceToBlob(tempCanvas, width, height, format, quality);
    return { blob, width, height };
  } finally {
    for (const img of images) {
      try {
        img.free();
      } catch {
        // Ignore cleanup failures
      }
    }
    if (decoder.decoder && libheif.heif_context_free) {
      try {
        libheif.heif_context_free(decoder.decoder);
      } catch {
        // Ignore context cleanup failures
      }
    }
  }
}

export async function convertWithHeicSupport(
  file: File,
  options: ConvertHeicOptions
): Promise<HeicConvertResult> {
  const inputKind = detectInputKind(file);
  const { format, quality, onStatus } = options;
  const filename = buildConvertedFilename(file.name, format);

  if (inputKind === 'svg') {
    onStatus?.(`Rendering ${file.name}…`);
    const { img, cleanup } = await loadDetachedImage(file);
    try {
      const width = img.naturalWidth || img.width || 1024;
      const height = img.naturalHeight || img.height || 1024;
      const blob = await drawSourceToBlob(img, width, height, format, quality);
      return { blob, filename, width, height, decoderUsed: 'img-element', inputKind };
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
      const blob = await drawSourceToBlob(bitmap, width, height, format, quality);
      return { blob, filename, width, height, decoderUsed: 'native', inputKind };
    } finally {
      bitmap.close();
    }
  } catch (nativeErr) {
    if (inputKind === 'heic') {
      const decoded = await decodeHeicWithWasm(file, format, quality, onStatus);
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
          const blob = await drawSourceToBlob(img, width, height, format, quality);
          return { blob, filename, width, height, decoderUsed: 'img-element', inputKind };
        } finally {
          cleanup();
        }
      } catch {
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
