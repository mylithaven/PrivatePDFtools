import { ToolkitError, normalizeError } from '../lib/errors';
import { FILE_KINDS_ORDER, type FileKind } from '../lib/fileKinds';
import { EXTENSION_MAP } from '../lib/fileKindSignatures';
import { getBaseName } from '../lib/fileNames';
import { formatFileSize } from '../lib/format';
import { assertSafeZipPath } from '../lib/zipPaths';
import {
  exportEditedZip,
  listZipEntries,
  openZipForEdit,
  removeZipEntries,
  type ZipEditSession,
} from './zipEditService';

export const MAX_ZIP_ENTRIES = 2_000;
export const WARN_ZIP_UNPACKED_BYTES = 300 * 1024 * 1024;
export const MAX_ZIP_UNPACKED_BYTES = 1024 * 1024 * 1024;

export interface ZipListedEntry {
  path: string;
  size: number;
  kind: FileKind;
  isFolder: boolean;
}

export interface ZipSafetyCheck {
  entryCount: number;
  totalUnpackedBytes: number;
  warning: string | null;
}

export interface ZipListResult {
  entries: ZipListedEntry[];
  countsByKind: Record<FileKind, number>;
  entryCount: number;
  fileCount: number;
  folderCount: number;
  totalUnpackedBytes: number;
  warning: string | null;
}

export type ZipExtractProgressCallback = (progress: number, message: string) => void;

const EXTENSION_MIME_OVERRIDES: Record<string, string> = {
  pdf: 'application/pdf',
  zip: 'application/zip',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  bmp: 'image/bmp',
  avif: 'image/avif',
  svg: 'image/svg+xml',
  txt: 'text/plain',
  md: 'text/markdown',
  html: 'text/html',
  htm: 'text/html',
  json: 'application/json',
  csv: 'text/csv',
  xml: 'application/xml',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
};

function getSafeExtension(fileName: string): string {
  const dot = fileName.lastIndexOf('.');
  if (dot <= 0 || dot === fileName.length - 1) {
    return '';
  }
  const rawExt = fileName.slice(dot + 1).replace(/[<>:"/\\|?*\x00-\x1f]/g, '').trim();
  return rawExt ? `.${rawExt}` : '';
}

function getMimeForFileName(fileName: string): string {
  const ext = getSafeExtension(fileName).slice(1).toLowerCase();
  return EXTENSION_MIME_OVERRIDES[ext] ?? 'application/octet-stream';
}

function createEmptyKindCounts(): Record<FileKind, number> {
  const counts = {} as Record<FileKind, number>;
  for (const kind of FILE_KINDS_ORDER) {
    counts[kind] = 0;
  }
  return counts;
}

/**
 * Infers a file kind strictly from the entry path extension so nested ZIPs
 * and other archives are classified without ever opening them.
 */
export function detectEntryKindByPath(entryPath: string): FileKind {
  const ext = getSafeExtension(entryPath).slice(1).toLowerCase();
  if (!ext) {
    return 'unknown';
  }
  return EXTENSION_MAP[ext]?.kind ?? 'unknown';
}

/**
 * Sanitises a ZIP entry path and reduces it to a safe flat file name.
 * Rejects empty paths, null bytes, backslashes, absolute paths, and ".." segments.
 */
export function sanitizeExtractedFileName(rawPath: string): string {
  const safePath = assertSafeZipPath(rawPath, { allowTrailingSlash: false });
  const leaf = safePath.split('/').pop() ?? '';
  const safeExt = getSafeExtension(leaf);
  const rawBase = safeExt ? leaf.slice(0, leaf.lastIndexOf('.')) : leaf;
  const safeBase = getBaseName(rawBase, { fallback: 'file', sanitize: true });
  return `${safeBase}${safeExt}`;
}

/**
 * Ensures extracted file names are unique (case-insensitively) by appending
 * " (2)", " (3)", etc. before the file extension on collisions.
 */
export function deduplicateExtractedFileName(
  fileName: string,
  usedLowerNames: Set<string>
): string {
  const lower = fileName.toLowerCase();
  if (!usedLowerNames.has(lower)) {
    usedLowerNames.add(lower);
    return fileName;
  }

  const ext = getSafeExtension(fileName);
  const base = ext ? fileName.slice(0, fileName.length - ext.length) : fileName;

  let counter = 2;
  while (true) {
    const candidate = `${base} (${counter})${ext}`;
    const candidateLower = candidate.toLowerCase();
    if (!usedLowerNames.has(candidateLower)) {
      usedLowerNames.add(candidateLower);
      return candidate;
    }
    counter += 1;
  }
}

/**
 * Enforces ZIP safety limits on entry count and unpacked byte size.
 * Throws a clear error above 2,000 entries or 1 GB unpacked, and returns a
 * warning message above 300 MB unpacked.
 */
export function evaluateZipSafety(
  entries: ReadonlyArray<{ isFolder: boolean; size: number }>
): ZipSafetyCheck {
  const entryCount = entries.length;
  if (entryCount > MAX_ZIP_ENTRIES) {
    throw new ToolkitError(
      'FILE_TOO_LARGE',
      `This ZIP contains ${entryCount.toLocaleString()} entries, which exceeds the ${MAX_ZIP_ENTRIES.toLocaleString()}-entry limit.`
    );
  }

  let totalUnpackedBytes = 0;
  for (const entry of entries) {
    if (!entry.isFolder && Number.isFinite(entry.size) && entry.size > 0) {
      totalUnpackedBytes += entry.size;
    }
  }

  if (totalUnpackedBytes > MAX_ZIP_UNPACKED_BYTES) {
    throw new ToolkitError(
      'FILE_TOO_LARGE',
      `This ZIP expands to ${formatFileSize(totalUnpackedBytes)}, which exceeds the 1 GB safety limit.`
    );
  }

  const warning =
    totalUnpackedBytes > WARN_ZIP_UNPACKED_BYTES
      ? `This ZIP expands to ${formatFileSize(totalUnpackedBytes)} (over 300 MB). Extracting large archives may be slow or run out of browser memory.`
      : null;

  return { entryCount, totalUnpackedBytes, warning };
}

async function openValidatedZip(
  source: Blob | ArrayBuffer | Uint8Array
): Promise<{ session: ZipEditSession; safety: ZipSafetyCheck }> {
  const session = await openZipForEdit(source);
  const entries = listZipEntries(session);
  const safety = evaluateZipSafety(entries);
  return { session, safety };
}

/**
 * Lists entries in an unencrypted ZIP in memory without opening nested ZIPs.
 * Enforces entry count and unpacked size safety limits.
 */
export async function listZip(
  file: Blob | ArrayBuffer | Uint8Array
): Promise<ZipListResult> {
  try {
    const { session, safety } = await openValidatedZip(file);
    const rawEntries = listZipEntries(session);
    const countsByKind = createEmptyKindCounts();
    let fileCount = 0;
    let folderCount = 0;

    const entries: ZipListedEntry[] = rawEntries.map((entry) => {
      if (entry.isFolder) {
        folderCount += 1;
        return {
          path: entry.path,
          size: 0,
          kind: 'unknown',
          isFolder: true,
        };
      }
      fileCount += 1;
      const kind = detectEntryKindByPath(entry.path);
      countsByKind[kind] += 1;
      return {
        path: entry.path,
        size: entry.size,
        kind,
        isFolder: false,
      };
    });

    return {
      entries,
      countsByKind,
      entryCount: safety.entryCount,
      fileCount,
      folderCount,
      totalUnpackedBytes: safety.totalUnpackedBytes,
      warning: safety.warning,
    };
  } catch (err) {
    if (err instanceof ToolkitError) {
      throw err;
    }
    throw normalizeError(err);
  }
}

/**
 * Extracts the requested file entries sequentially into memory as File objects
 * with sanitised, deduplicated names. Stops immediately if actual unpacked bytes
 * exceed the 1 GB safety limit. Nested ZIPs are returned as raw .zip files.
 */
export async function extractEntries(
  file: Blob | ArrayBuffer | Uint8Array,
  paths: readonly string[],
  onProgress?: ZipExtractProgressCallback
): Promise<File[]> {
  try {
    const { session } = await openValidatedZip(file);
    const seenPaths = new Set<string>();
    const targetEntries = [];

    for (const rawPath of paths) {
      const safePath = assertSafeZipPath(rawPath, { allowTrailingSlash: false });
      if (seenPaths.has(safePath)) continue;
      seenPaths.add(safePath);

      const info = session.entriesByPath.get(safePath);
      if (info && !info.isFolder) {
        targetEntries.push(info);
      }
    }

    if (targetEntries.length === 0) {
      onProgress?.(100, 'No matching files to extract.');
      return [];
    }

    const usedLowerNames = new Set<string>();
    const extractedFiles: File[] = [];
    let actualUnpackedBytes = 0;

    onProgress?.(0, 'Extracting files…');
    for (let i = 0; i < targetEntries.length; i += 1) {
      const info = targetEntries[i];
      const zipEntry = session.zip.file(info.path);
      if (!zipEntry) continue;

      const bytes = await zipEntry.async('uint8array');
      actualUnpackedBytes += bytes.byteLength;
      if (actualUnpackedBytes > MAX_ZIP_UNPACKED_BYTES) {
        throw new ToolkitError(
          'FILE_TOO_LARGE',
          `Extracted data exceeded the 1 GB safety limit (${formatFileSize(actualUnpackedBytes)}).`
        );
      }

      const copy = new Uint8Array(bytes.byteLength);
      copy.set(bytes);

      const safeName = deduplicateExtractedFileName(
        sanitizeExtractedFileName(info.path),
        usedLowerNames
      );
      const lastModified = info.date instanceof Date ? info.date.getTime() : Date.now();
      extractedFiles.push(
        new File([copy], safeName, {
          type: getMimeForFileName(safeName),
          lastModified,
        })
      );

      const pct = Math.round(((i + 1) / targetEntries.length) * 100);
      onProgress?.(pct, 'Extracting files…');
    }

    return extractedFiles;
  } catch (err) {
    if (err instanceof ToolkitError) {
      throw err;
    }
    throw normalizeError(err);
  }
}

/**
 * Saves only the selected paths from an archive into a new ZIP Blob.
 * Reuses zipEditService helpers and enforces safety limits without opening nested ZIPs.
 */
export async function saveSelectionAsZip(
  file: Blob | ArrayBuffer | Uint8Array,
  paths: readonly string[],
  onProgress?: ZipExtractProgressCallback
): Promise<Blob> {
  try {
    const { session } = await openValidatedZip(file);
    const keepPaths = new Set<string>();

    for (const rawPath of paths) {
      const safePath = assertSafeZipPath(rawPath, { allowTrailingSlash: true });
      const info = session.entriesByPath.get(safePath);
      if (info && !info.isFolder) {
        keepPaths.add(info.path);
        continue;
      }
      const folderPrefix = safePath.endsWith('/') ? safePath : `${safePath}/`;
      if (session.entriesByPath.has(folderPrefix)) {
        for (const entry of session.entriesByPath.values()) {
          if (!entry.isFolder && entry.path.startsWith(folderPrefix)) {
            keepPaths.add(entry.path);
          }
        }
      }
    }

    if (keepPaths.size === 0) {
      throw new ToolkitError('INVALID_FILE', 'Select at least one file to save.');
    }

    const toRemovePaths: string[] = [];
    for (const entry of session.entriesByPath.values()) {
      if (entry.isFolder) {
        let hasKeptChild = false;
        for (const kept of keepPaths) {
          if (kept.startsWith(entry.path)) {
            hasKeptChild = true;
            break;
          }
        }
        if (!hasKeptChild) {
          toRemovePaths.push(entry.path);
        }
      } else if (!keepPaths.has(entry.path)) {
        toRemovePaths.push(entry.path);
      }
    }

    if (toRemovePaths.length > 0) {
      removeZipEntries(session, { paths: toRemovePaths });
    }

    const result = await exportEditedZip(session, { onProgress });
    return result.blob;
  } catch (err) {
    if (err instanceof ToolkitError) {
      throw err;
    }
    throw normalizeError(err);
  }
}
