import { ToolkitError, normalizeError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import { parseImageMetadataBytes } from './exifFormatParsers';
import type {
  ImageMetadataReport,
  StripMetadataFormat,
  StripMetadataResult,
} from './exifTypes';

function throwIfAborted(signal?: AbortSignal): void {
  if (!signal?.aborted) return;
  const err = new Error('Operation cancelled.');
  err.name = 'AbortError';
  throw err;
}

async function readImageDimensionsFromBlob(
  blob: Blob,
  signal?: AbortSignal
): Promise<{ width: number; height: number }> {
  throwIfAborted(signal);
  const url = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () =>
        reject(new ToolkitError('UNSUPPORTED_FORMAT', 'Could not read image dimensions.'));
      el.src = url;
    });
    throwIfAborted(signal);
    return { width: img.naturalWidth, height: img.naturalHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function readImageMetadata(
  file: File | Blob,
  filename?: string,
  signal?: AbortSignal
): Promise<ImageMetadataReport> {
  throwIfAborted(signal);
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This image file appears to be empty.');
  }

  const [buffer, dimensions] = await Promise.all([
    file.arrayBuffer(),
    readImageDimensionsFromBlob(file, signal),
  ]);
  throwIfAborted(signal);

  const bytes = new Uint8Array(buffer);
  const mime = (file.type || '').toLowerCase();
  const ext =
    (filename ?? (file instanceof File ? file.name : '')).split('.').pop()?.toLowerCase() ?? '';

  const parsed = parseImageMetadataBytes(bytes, mime, ext);

  const lastModified =
    file instanceof File && file.lastModified
      ? new Date(file.lastModified).toLocaleString(undefined, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      : null;

  return {
    format: mime || (ext ? `image/${ext}` : 'unknown'),
    width: dimensions.width,
    height: dimensions.height,
    fileSize: file.size,
    lastModified,
    hasExif: parsed.hasExif,
    hasGps: parsed.hasGps,
    hasOtherMetadata: parsed.chunks.length > 0 && !parsed.hasExif,
    metadataChunks: parsed.chunks,
    entries: parsed.entries,
  };
}

export async function stripImageMetadata(
  file: File,
  options: { format: StripMetadataFormat; quality?: number; outputName?: string; signal?: AbortSignal }
): Promise<StripMetadataResult> {
  throwIfAborted(options.signal);
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This image file appears to be empty.');
  }

  const objectUrl = URL.createObjectURL(file);
  const canvas = document.createElement('canvas');

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () =>
        reject(new ToolkitError('UNSUPPORTED_FORMAT', `Could not read "${file.name}".`));
      el.src = objectUrl;
    });

    throwIfAborted(options.signal);

    const width = img.naturalWidth;
    const height = img.naturalHeight;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to re-encode this image.');
    }

    if (options.format === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
    }

    ctx.drawImage(img, 0, 0, width, height);

    const quality =
      options.format === 'image/png'
        ? undefined
        : Math.max(0.1, Math.min(1, options.quality ?? 0.92));

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) =>
          b
            ? resolve(b)
            : reject(new ToolkitError('UNSUPPORTED_FORMAT', 'Could not re-encode this image.')),
        options.format,
        quality
      );
    });

    throwIfAborted(options.signal);

    if (options.format === 'image/webp' && blob.type !== 'image/webp') {
      throw new ToolkitError(
        'UNSUPPORTED_FORMAT',
        'WebP encoding is not supported in this browser. Try JPG or PNG.'
      );
    }

    const ext =
      options.format === 'image/png' ? 'png' : options.format === 'image/webp' ? 'webp' : 'jpg';
    const name =
      options.outputName ?? `${getBaseName(file.name, { fallback: 'image' })}-clean.${ext}`;
    const remainingReport = await readImageMetadata(blob, name, options.signal);

    return {
      name,
      blob,
      originalSize: file.size,
      newSize: blob.size,
      width,
      height,
      remainingReport,
    };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw err;
    }
    throw normalizeError(err);
  } finally {
    canvas.width = 0;
    canvas.height = 0;
    URL.revokeObjectURL(objectUrl);
  }
}
