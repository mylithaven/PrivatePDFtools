import type { DetectedFileEntry, FileLikeInput } from '../../lib/fileKinds';
import { FILE_SIZE_WARNING_BYTES } from '../../lib/limits';

export const MAX_HINT_INSPECTION_FILES = 20;
const SCANNED_PDF_TEXT_PAGE_LIMIT = 3;

export type SmartDropHintKind =
  | 'locked-pdf'
  | 'scanned-pdf'
  | 'gps-photo'
  | 'heic-image'
  | 'large-pdf'
  | 'large-image'
  | 'large-other'
  | 'duplicate-files';

export interface SmartDropHint<T extends FileLikeInput = File> {
  id: SmartDropHintKind;
  count: number;
  targetPath: string | null;
  matchedFiles: T[];
  duplicateIndices?: number[];
}

export interface SmartDropHintInspectors<T extends FileLikeInput = File> {
  checkPdfEncrypted?: (file: T) => Promise<{ encrypted: boolean; pageCount?: number }>;
  checkPdfHasText?: (file: T, signal?: AbortSignal) => Promise<{ hasText: boolean; pageCount: number }>;
  checkImageHasGps?: (file: T) => Promise<boolean>;
  hashFileBytes?: (file: T) => Promise<string | null>;
}

const GPS_CHECKABLE_IMAGE_SUBTYPES = new Set(['jpg', 'png', 'webp']);

function getFileSize<T extends FileLikeInput>(entry: DetectedFileEntry<T>): number {
  return entry.size;
}

function getFileName<T extends FileLikeInput>(file: T): string {
  return 'name' in file && typeof file.name === 'string' ? file.name : '';
}

async function defaultHashFileBytes(file: FileLikeInput): Promise<string | null> {
  if (typeof crypto === 'undefined' || !crypto.subtle || !('arrayBuffer' in file)) {
    return null;
  }
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  const bytes = new Uint8Array(digest);
  let hex = '';
  for (let i = 0; i < bytes.length; i += 1) {
    hex += bytes[i].toString(16).padStart(2, '0');
  }
  return hex;
}

/**
 * Finds duplicate files within the inspected window (at most MAX_HINT_INSPECTION_FILES).
 * Only reads file bytes to compute SHA-256 when two files share the exact same byte length
 * and are under FILE_SIZE_WARNING_BYTES (50 MB) to stay memory-safe (PERF-2, PRIV-2).
 */
export async function findDuplicateFileIndices<T extends FileLikeInput>(
  entries: ReadonlyArray<DetectedFileEntry<T>>,
  options: {
    signal?: AbortSignal;
    hashFileBytes?: (file: T) => Promise<string | null>;
  } = {}
): Promise<number[]> {
  const slice = entries.slice(0, MAX_HINT_INSPECTION_FILES);
  if (slice.length < 2) return [];

  const sizeBuckets = new Map<number, number[]>();
  for (let i = 0; i < slice.length; i += 1) {
    const size = getFileSize(slice[i]);
    const bucket = sizeBuckets.get(size);
    if (bucket) {
      bucket.push(i);
    } else {
      sizeBuckets.set(size, [i]);
    }
  }

  const hashFn = options.hashFileBytes ?? (defaultHashFileBytes as (file: T) => Promise<string | null>);
  const duplicateIndices: number[] = [];

  for (const [size, indices] of sizeBuckets.entries()) {
    if (indices.length < 2) continue;

    if (size === 0 || size > FILE_SIZE_WARNING_BYTES) {
      const seenNames = new Set<string>();
      for (const idx of indices) {
        const key = getFileName(slice[idx].file).toLowerCase();
        if (seenNames.has(key)) {
          duplicateIndices.push(idx);
        } else {
          seenNames.add(key);
        }
      }
      continue;
    }

    const seenHashes = new Set<string>();
    const seenNameFallback = new Set<string>();

    for (const idx of indices) {
      if (options.signal?.aborted) return [];
      const entry = slice[idx];
      let hash: string | null = null;
      try {
        hash = await hashFn(entry.file);
      } catch {
        hash = null;
      }

      if (hash) {
        if (seenHashes.has(hash)) {
          duplicateIndices.push(idx);
        } else {
          seenHashes.add(hash);
        }
      } else {
        const nameKey = getFileName(entry.file).toLowerCase();
        if (seenNameFallback.has(nameKey)) {
          duplicateIndices.push(idx);
        } else {
          seenNameFallback.add(nameKey);
        }
      }
    }
  }

  return duplicateIndices.sort((a, b) => a - b);
}

function buildHintsList<T extends FileLikeInput>(state: {
  lockedPdfs: T[];
  scannedPdfs: T[];
  gpsImages: T[];
  heicImages: T[];
  largePdfs: T[];
  largeImages: T[];
  largeOthers: T[];
  duplicateIndices: number[];
  inspectedEntries: ReadonlyArray<DetectedFileEntry<T>>;
}): SmartDropHint<T>[] {
  const hints: SmartDropHint<T>[] = [];

  if (state.lockedPdfs.length > 0) {
    hints.push({
      id: 'locked-pdf',
      count: state.lockedPdfs.length,
      targetPath: '/pdf/unlock',
      matchedFiles: state.lockedPdfs,
    });
  }

  if (state.scannedPdfs.length > 0) {
    hints.push({
      id: 'scanned-pdf',
      count: state.scannedPdfs.length,
      targetPath: '/pdf/ocr',
      matchedFiles: state.scannedPdfs,
    });
  }

  if (state.gpsImages.length > 0) {
    hints.push({
      id: 'gps-photo',
      count: state.gpsImages.length,
      targetPath: '/image/metadata',
      matchedFiles: state.gpsImages,
    });
  }

  if (state.heicImages.length > 0) {
    hints.push({
      id: 'heic-image',
      count: state.heicImages.length,
      targetPath: '/image/heic-converter',
      matchedFiles: state.heicImages,
    });
  }

  if (state.largePdfs.length > 0) {
    hints.push({
      id: 'large-pdf',
      count: state.largePdfs.length,
      targetPath: '/pdf/compress',
      matchedFiles: state.largePdfs,
    });
  }

  if (state.largeImages.length > 0) {
    hints.push({
      id: 'large-image',
      count: state.largeImages.length,
      targetPath: '/image/compress',
      matchedFiles: state.largeImages,
    });
  }

  if (state.largeOthers.length > 0 && state.largePdfs.length === 0 && state.largeImages.length === 0) {
    hints.push({
      id: 'large-other',
      count: state.largeOthers.length,
      targetPath: null,
      matchedFiles: state.largeOthers,
    });
  }

  if (state.duplicateIndices.length > 0) {
    hints.push({
      id: 'duplicate-files',
      count: state.duplicateIndices.length,
      targetPath: null,
      matchedFiles: state.duplicateIndices.map((idx) => state.inspectedEntries[idx].file),
      duplicateIndices: state.duplicateIndices,
    });
  }

  return hints;
}

/**
 * Inspects up to the first 20 files lazily using existing services,
 * one file at a time (PERF-2), entirely in browser memory (PRIV-2).
 */
export async function detectSmartDropHints<T extends FileLikeInput = File>(
  entries: ReadonlyArray<DetectedFileEntry<T>>,
  options: {
    signal?: AbortSignal;
    inspectors?: SmartDropHintInspectors<T>;
    onPartialHints?: (hints: SmartDropHint<T>[]) => void;
  } = {}
): Promise<SmartDropHint<T>[]> {
  const inspectedEntries = entries.slice(0, MAX_HINT_INSPECTION_FILES);
  if (inspectedEntries.length === 0 || options.signal?.aborted) {
    return [];
  }

  const lockedPdfs: T[] = [];
  const scannedPdfs: T[] = [];
  const gpsImages: T[] = [];
  const heicImages: T[] = [];
  const largePdfs: T[] = [];
  const largeImages: T[] = [];
  const largeOthers: T[] = [];
  let duplicateIndices: number[] = [];

  for (const entry of inspectedEntries) {
    const { kind, subtype } = entry.result;
    if (kind === 'image' && (subtype === 'heic' || subtype === 'heif')) {
      heicImages.push(entry.file);
    }
    if (entry.size > FILE_SIZE_WARNING_BYTES) {
      if (kind === 'pdf') largePdfs.push(entry.file);
      else if (kind === 'image') largeImages.push(entry.file);
      else largeOthers.push(entry.file);
    }
  }

  const emitProgress = () => {
    if (options.signal?.aborted) return;
    options.onPartialHints?.(
      buildHintsList({
        lockedPdfs,
        scannedPdfs,
        gpsImages,
        heicImages,
        largePdfs,
        largeImages,
        largeOthers,
        duplicateIndices,
        inspectedEntries,
      })
    );
  };

  emitProgress();

  duplicateIndices = await findDuplicateFileIndices(inspectedEntries, {
    signal: options.signal,
    hashFileBytes: options.inspectors?.hashFileBytes,
  });
  if (options.signal?.aborted) return [];
  if (duplicateIndices.length > 0) {
    emitProgress();
  }

  let checkPdfEncrypted = options.inspectors?.checkPdfEncrypted;
  let checkPdfHasText = options.inspectors?.checkPdfHasText;
  let checkImageHasGps = options.inspectors?.checkImageHasGps;

  for (const entry of inspectedEntries) {
    if (options.signal?.aborted) return [];

    const { kind, subtype } = entry.result;

    if (kind === 'pdf' && entry.size > 0) {
      try {
        if (!checkPdfEncrypted) {
          const unlockMod = await import('../../services/unlockPdfService');
          checkPdfEncrypted = unlockMod.checkPdfIsEncrypted as unknown as (
            file: T
          ) => Promise<{ encrypted: boolean; pageCount?: number }>;
        }
        const encInfo = await checkPdfEncrypted(entry.file);
        if (options.signal?.aborted) return [];

        if (encInfo.encrypted) {
          lockedPdfs.push(entry.file);
          emitProgress();
          continue;
        }

        if (!checkPdfHasText) {
          const textMod = await import('../../services/pdf/text');
          checkPdfHasText = async (f: T, sig?: AbortSignal) => {
            const res = await textMod.extractTextFromPdf(f as unknown as File, {
              maxPages: SCANNED_PDF_TEXT_PAGE_LIMIT,
              signal: sig,
            });
            return { hasText: res.hasText, pageCount: res.pageCount };
          };
        }

        const textInfo = await checkPdfHasText(entry.file, options.signal);
        if (options.signal?.aborted) return [];

        if (!textInfo.hasText && textInfo.pageCount > 0) {
          scannedPdfs.push(entry.file);
          emitProgress();
        }
      } catch {
        // Skip unreadable PDFs cleanly without failing the rest of the batch
      }
      continue;
    }

    if (
      kind === 'image' &&
      entry.size > 0 &&
      typeof subtype === 'string' &&
      GPS_CHECKABLE_IMAGE_SUBTYPES.has(subtype)
    ) {
      try {
        if (!checkImageHasGps) {
          const exifMod = await import('../../services/exifService');
          checkImageHasGps = async (f: T) => {
            const report = await exifMod.readImageMetadata(f as Blob);
            return report.hasGps;
          };
        }
        const hasGps = await checkImageHasGps(entry.file);
        if (options.signal?.aborted) return [];

        if (hasGps) {
          gpsImages.push(entry.file);
          emitProgress();
        }
      } catch {
        // Skip unreadable images gracefully
      }
    }
  }

  return buildHintsList({
    lockedPdfs,
    scannedPdfs,
    gpsImages,
    heicImages,
    largePdfs,
    largeImages,
    largeOthers,
    duplicateIndices,
    inspectedEntries,
  });
}
