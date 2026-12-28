import { ToolkitError } from '../../lib/errors';
import { canvasToEncodedBlob } from './imageCanvas';
import type { CompressImageFormat } from './imageTypes';

export interface FindTargetQualityOptions {
  targetBytes: number;
  format: CompressImageFormat;
  encodeAtQuality: (quality: number) => Promise<Blob>;
  signal?: AbortSignal;
  minQuality?: number;
  maxQuality?: number;
  iterations?: number;
}

export interface EncodeCanvasTargetSizeOptions {
  targetBytes: number;
  format: CompressImageFormat;
  filename: string;
  signal?: AbortSignal;
  minQuality?: number;
  maxQuality?: number;
  iterations?: number;
}

export interface TargetQualityEncodeResult {
  blob: Blob;
  quality: number;
  targetMet: boolean;
}

function throwIfAborted(signal?: AbortSignal): void {
  if (!signal?.aborted) return;
  const abortError = new Error('Operation cancelled.');
  abortError.name = 'AbortError';
  throw abortError;
}

/**
 * Finds the highest lossy quality that stays within `targetBytes` using binary search,
 * returning the smallest produced blob when the image cannot shrink under the target.
 */
export async function findTargetQualityBlob({
  targetBytes,
  format,
  encodeAtQuality,
  signal,
  minQuality = 0.05,
  maxQuality = 0.96,
  iterations = 7,
}: FindTargetQualityOptions): Promise<TargetQualityEncodeResult> {
  if (!Number.isFinite(targetBytes) || targetBytes <= 0) {
    throw new ToolkitError('INVALID_FILE', 'Please enter a valid target file size.');
  }

  let low = Math.max(0.01, Math.min(minQuality, maxQuality));
  const highStart = Math.min(1, Math.max(low, maxQuality));
  let high = highStart;

  throwIfAborted(signal);
  const highBlob = await encodeAtQuality(highStart);

  if (format === 'image/webp' && highBlob.type !== 'image/webp') {
    throw new ToolkitError(
      'UNSUPPORTED_FORMAT',
      'WebP encoding is not supported in this browser. Try JPG instead.'
    );
  }

  if (highBlob.size <= targetBytes) {
    return {
      blob: highBlob,
      quality: highStart,
      targetMet: true,
    };
  }

  let bestFit: { blob: Blob; quality: number } | null = null;
  let smallest: { blob: Blob; quality: number } = { blob: highBlob, quality: highStart };
  const steps = Math.max(1, Math.round(iterations));

  for (let iter = 0; iter < steps; iter += 1) {
    throwIfAborted(signal);
    const mid = (low + high) / 2;
    const candidate = await encodeAtQuality(mid);

    if (candidate.size < smallest.blob.size) {
      smallest = { blob: candidate, quality: mid };
    }

    if (candidate.size <= targetBytes) {
      bestFit = { blob: candidate, quality: mid };
      low = mid;
    } else {
      high = mid;
    }
  }

  if (bestFit) {
    return {
      blob: bestFit.blob,
      quality: bestFit.quality,
      targetMet: true,
    };
  }

  return {
    blob: smallest.blob,
    quality: smallest.quality,
    targetMet: false,
  };
}

/**
 * Encodes an HTMLCanvasElement as JPEG or WebP aiming to stay under `targetBytes`.
 */
export function encodeCanvasToTargetSize(
  canvas: HTMLCanvasElement,
  options: EncodeCanvasTargetSizeOptions
): Promise<TargetQualityEncodeResult> {
  return findTargetQualityBlob({
    targetBytes: options.targetBytes,
    format: options.format,
    signal: options.signal,
    minQuality: options.minQuality,
    maxQuality: options.maxQuality,
    iterations: options.iterations,
    encodeAtQuality: (quality) =>
      canvasToEncodedBlob(canvas, options.format, quality, options.filename),
  });
}
