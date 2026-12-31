import {
  buildEditableDownloadFilename,
  INVALID_FILENAME_CHARS_RE,
  splitFilenameParts,
} from '../../../lib/fileNames';

export type ZipMode = 'create' | 'open' | 'extract';
export type ZipCompression = 'DEFLATE' | 'STORE';

export interface ZipEntryItem {
  path: string;
  name: string;
  uncompressedSize: number | null;
}

export function sanitizeZipFilename(raw: string): string {
  return buildEditableDownloadFilename(raw, 'archive.zip');
}

export function getSafeEntryDownloadName(entryPath: string): string {
  const parts = entryPath.split('/').filter(Boolean);
  const base = parts[parts.length - 1] ?? 'file';
  const cleaned = base.replace(INVALID_FILENAME_CHARS_RE, '_').trim();
  return cleaned || 'file';
}

export function getUniqueEntryName(name: string, used: Set<string>): string {
  const safe = name.trim() || 'file';
  if (!used.has(safe.toLowerCase())) {
    used.add(safe.toLowerCase());
    return safe;
  }

  const { base: stem, extension: ext } = splitFilenameParts(safe);
  let counter = 2;
  let candidate = `${stem} (${counter})${ext}`;
  while (used.has(candidate.toLowerCase())) {
    counter += 1;
    candidate = `${stem} (${counter})${ext}`;
  }
  used.add(candidate.toLowerCase());
  return candidate;
}

export function isEncryptedZipError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  return /encrypt|password|corrupted zip|unsupported compression/i.test(error.message);
}

export function getUncompressedSizeFromEntry(entry: unknown): number | null {
  if (!entry || typeof entry !== 'object') return null;
  const internal = entry as { _data?: { uncompressedSize?: unknown } };
  const size = internal._data?.uncompressedSize;
  return typeof size === 'number' && Number.isFinite(size) && size >= 0 ? size : null;
}
