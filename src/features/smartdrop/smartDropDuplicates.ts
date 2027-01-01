import type { DetectedFileEntry, FileLikeInput } from '../../lib/fileKinds';
import { FILE_SIZE_WARNING_BYTES } from '../../lib/limits';

export const MAX_HINT_INSPECTION_FILES = 20;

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
