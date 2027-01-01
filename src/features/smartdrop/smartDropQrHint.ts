import type { FileLikeInput } from '../../lib/fileKinds';
import type { ImageDimensions } from '../../lib/imageDimensions';

export const QR_HINT_MAX_BYTES = 10 * 1024 * 1024; // 10 MB cap so huge photos are never decoded for hints
export const QR_HINT_MIN_EDGE = 32;
export const QR_HINT_MAX_EDGE = 4000;

const QR_SKIP_SUBTYPES = new Set(['heic', 'heif', 'svg']);

export interface BarcodeResultLike {
  rawValue?: string;
}

export interface BarcodeDetectorLike {
  detect(source: ImageBitmap): Promise<ReadonlyArray<BarcodeResultLike>>;
}

export interface BarcodeDetectorCtorLike {
  new (options?: { formats?: string[] }): BarcodeDetectorLike;
  getSupportedFormats?: () => Promise<string[]>;
}

export function isQrHintEligibleImage(
  size: number,
  subtype: string | undefined,
  dims: ImageDimensions | null
): boolean {
  if (!Number.isFinite(size) || size <= 0 || size > QR_HINT_MAX_BYTES) {
    return false;
  }
  if (subtype && QR_SKIP_SUBTYPES.has(subtype)) {
    return false;
  }
  if (dims) {
    const minEdge = Math.min(dims.width, dims.height);
    const maxEdge = Math.max(dims.width, dims.height);
    if (minEdge < QR_HINT_MIN_EDGE || maxEdge >= QR_HINT_MAX_EDGE) {
      return false;
    }
  }
  return true;
}

function getGlobalBarcodeDetectorCtor(): BarcodeDetectorCtorLike | null {
  if (typeof globalThis === 'undefined') return null;
  const ctor = (globalThis as unknown as { BarcodeDetector?: BarcodeDetectorCtorLike })
    .BarcodeDetector;
  return typeof ctor === 'function' ? ctor : null;
}

export interface QrHintDetectorOptions<T extends FileLikeInput = File> {
  detectorCtor?: BarcodeDetectorCtorLike | null;
  decodeBitmap?: (file: T) => Promise<ImageBitmap>;
  signal?: AbortSignal;
}

/**
 * Lazily detects QR codes in small images using only the browser's built-in
 * BarcodeDetector API (no WASM fallback or heavy downloads).
 */
export function createQrHintDetector<T extends FileLikeInput = File>(
  options: QrHintDetectorOptions<T> = {}
) {
  let initPromise: Promise<BarcodeDetectorLike | null> | null = null;

  const getDetector = (): Promise<BarcodeDetectorLike | null> => {
    if (initPromise) return initPromise;
    initPromise = (async () => {
      if (options.signal?.aborted) return null;
      const ctor =
        options.detectorCtor !== undefined
          ? options.detectorCtor
          : getGlobalBarcodeDetectorCtor();
      if (!ctor) return null;

      if (!options.decodeBitmap && typeof createImageBitmap !== 'function') {
        return null;
      }

      if (typeof ctor.getSupportedFormats === 'function') {
        try {
          const formats = await ctor.getSupportedFormats();
          if (!formats.includes('qr_code')) {
            return null;
          }
        } catch {
          return null;
        }
      }

      try {
        return new ctor({ formats: ['qr_code'] });
      } catch {
        return null;
      }
    })();
    return initPromise;
  };

  return async function detectFileHasQr(file: T): Promise<boolean> {
    if (options.signal?.aborted) return false;
    const detector = await getDetector();
    if (!detector || options.signal?.aborted) return false;

    let bitmap: ImageBitmap | null = null;
    try {
      bitmap = options.decodeBitmap
        ? await options.decodeBitmap(file)
        : await createImageBitmap(file as Blob);
      if (options.signal?.aborted) return false;

      const results = await detector.detect(bitmap);
      if (options.signal?.aborted) return false;

      return results.some(
        (item) => typeof item.rawValue === 'string' && item.rawValue.trim().length > 0
      );
    } catch {
      return false;
    } finally {
      bitmap?.close?.();
    }
  };
}
