import type JSZipInstance from 'jszip';
import { ToolkitError, normalizeError } from '../lib/errors';
import {
  scanZipBinaryHeaders,
  type BinaryZipEntrySizes,
} from '../lib/zipBinaryHeader';
import {
  assertSafeZipPath,
  joinZipPath,
  matchZipGlob,
  normalizeZipGlob,
  sanitizeZipFolderPath,
} from '../lib/zipPaths';
import { loadJSZip } from './zipService';

export interface ZipEntryInfo {
  path: string;
  size: number;
  compressedSize: number;
  date: Date;
  isFolder: boolean;
}

export interface ZipSizeTotals {
  entryCount: number;
  fileCount: number;
  folderCount: number;
  totalSize: number;
  totalCompressedSize: number;
}

export interface ZipRemoveTarget {
  paths?: readonly string[];
  folders?: readonly string[];
  patterns?: readonly string[];
  caseInsensitive?: boolean;
}

export interface ZipRemoveResult {
  removedPaths: string[];
  skippedCount: number;
  totals: ZipSizeTotals;
}

export interface ZipAddFileInput {
  name: string;
  data: Blob | ArrayBuffer | Uint8Array | string;
  date?: Date;
}

export interface ZipAddResult {
  addedPaths: string[];
  totals: ZipSizeTotals;
}

export interface ZipExportOptions {
  /** 0 = STORE (no compression), 1–9 = DEFLATE level. Defaults to 6. */
  compressionLevel?: number;
  onProgress?: (percent: number, message: string) => void;
}

export interface ZipExportResult {
  blob: Blob;
  bytes: Uint8Array;
  totalSizeBefore: number;
  totalSizeAfter: number;
  compressedSizeBefore: number;
  compressedSizeAfter: number;
  archiveBytesBefore: number;
  archiveBytesAfter: number;
  entryCount: number;
  fileCount: number;
}

export interface ZipEditSession {
  readonly originalTotals: ZipSizeTotals;
  readonly originalArchiveBytes: number;
  readonly zip: JSZipInstance;
  readonly entriesByPath: Map<string, ZipEntryInfo>;
}

interface JSZipEntryInternalData {
  uncompressedSize?: number;
  compressedSize?: number;
}

const ENCRYPTED_ZIP_MESSAGE =
  'Encrypted or password-protected ZIP files are not supported.';
const UNSAFE_ZIP_PATH_MESSAGE =
  'This ZIP contains an unsafe file path and cannot be opened.';

async function toUint8Array(source: Blob | ArrayBuffer | Uint8Array): Promise<Uint8Array> {
  if (source instanceof Uint8Array) {
    return source;
  }
  if (source instanceof ArrayBuffer) {
    return new Uint8Array(source);
  }
  return new Uint8Array(await source.arrayBuffer());
}

function getInputByteSize(data: ZipAddFileInput['data']): number {
  if (typeof data === 'string') {
    return new TextEncoder().encode(data).byteLength;
  }
  if (data instanceof Uint8Array) {
    return data.byteLength;
  }
  if (data instanceof ArrayBuffer) {
    return data.byteLength;
  }
  return data.size;
}

function readInternalSizes(entry: unknown): BinaryZipEntrySizes {
  const data = (entry as { _data?: JSZipEntryInternalData })._data;
  const uncompressedSize =
    typeof data?.uncompressedSize === 'number' && Number.isFinite(data.uncompressedSize)
      ? Math.max(0, data.uncompressedSize)
      : 0;
  const compressedSize =
    typeof data?.compressedSize === 'number' && Number.isFinite(data.compressedSize)
      ? Math.max(0, data.compressedSize)
      : 0;
  return { uncompressedSize, compressedSize };
}

function isEncryptedZipError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  const lower = msg.toLowerCase();
  return lower.includes('encrypted') || lower.includes('password');
}

function sortEntries(entries: ZipEntryInfo[]): ZipEntryInfo[] {
  return [...entries].sort((a, b) => a.path.localeCompare(b.path));
}

export function computeZipTotals(entries: readonly ZipEntryInfo[]): ZipSizeTotals {
  let fileCount = 0;
  let folderCount = 0;
  let totalSize = 0;
  let totalCompressedSize = 0;

  for (const entry of entries) {
    if (entry.isFolder) {
      folderCount += 1;
    } else {
      fileCount += 1;
      totalSize += entry.size;
      totalCompressedSize += entry.compressedSize;
    }
  }

  return {
    entryCount: entries.length,
    fileCount,
    folderCount,
    totalSize,
    totalCompressedSize,
  };
}

/**
 * Opens an unencrypted ZIP in memory, validates every entry path, rejects encrypted
 * archives with a clear error, and captures baseline totals before editing.
 */
export async function openZipForEdit(
  source: Blob | ArrayBuffer | Uint8Array
): Promise<ZipEditSession> {
  try {
    const bytes = await toUint8Array(source);
    if (bytes.byteLength === 0) {
      throw new ToolkitError('INVALID_FILE', 'The ZIP file is empty.');
    }

    const scan = scanZipBinaryHeaders(bytes);
    if (scan.isEncrypted) {
      throw new ToolkitError('UNSUPPORTED_FORMAT', ENCRYPTED_ZIP_MESSAGE);
    }

    const JSZip = await loadJSZip();
    const zip = await new JSZip().loadAsync(bytes);
    const entriesByPath = new Map<string, ZipEntryInfo>();

    zip.forEach((rawPath, zipEntry) => {
      let safePath: string;
      try {
        safePath = assertSafeZipPath(rawPath, { allowTrailingSlash: zipEntry.dir });
      } catch {
        throw new ToolkitError('INVALID_FILE', UNSAFE_ZIP_PATH_MESSAGE);
      }

      const canonicalPath = zipEntry.dir && !safePath.endsWith('/') ? `${safePath}/` : safePath;
      const binarySizes = scan.sizesByPath.get(rawPath);
      const fallbackSizes = readInternalSizes(zipEntry);

      entriesByPath.set(canonicalPath, {
        path: canonicalPath,
        size: zipEntry.dir ? 0 : (binarySizes?.uncompressedSize ?? fallbackSizes.uncompressedSize),
        compressedSize: zipEntry.dir
          ? 0
          : (binarySizes?.compressedSize ?? fallbackSizes.compressedSize),
        date: zipEntry.date instanceof Date ? zipEntry.date : new Date(0),
        isFolder: zipEntry.dir,
      });
    });

    const originalTotals = computeZipTotals(Array.from(entriesByPath.values()));
    return {
      originalTotals,
      originalArchiveBytes: bytes.byteLength,
      zip,
      entriesByPath,
    };
  } catch (err) {
    if (err instanceof ToolkitError) {
      throw err;
    }
    if (isEncryptedZipError(err)) {
      throw new ToolkitError('UNSUPPORTED_FORMAT', ENCRYPTED_ZIP_MESSAGE, err);
    }
    throw normalizeError(err);
  }
}

export function listZipEntries(session: ZipEditSession): ZipEntryInfo[] {
  return sortEntries(Array.from(session.entriesByPath.values()));
}

export function removeZipEntries(
  session: ZipEditSession,
  target: ZipRemoveTarget
): ZipRemoveResult {
  const exactPaths = new Set((target.paths ?? []).map((p) => assertSafeZipPath(p, { allowTrailingSlash: true })));
  const folderPrefixes = (target.folders ?? [])
    .map((f) => sanitizeZipFolderPath(f))
    .filter((f): f is string => f.length > 0);
  const patterns = (target.patterns ?? []).map((p) => normalizeZipGlob(p));

  const removedPaths: string[] = [];
  let skippedCount = 0;

  for (const entryPath of Array.from(session.entriesByPath.keys())) {
    const matchesExact =
      exactPaths.has(entryPath) ||
      (entryPath.endsWith('/') && exactPaths.has(entryPath.slice(0, -1)));
    const matchesFolder = folderPrefixes.some(
      (prefix) => entryPath === prefix || entryPath.startsWith(prefix)
    );
    const matchesPattern = patterns.some((pattern) =>
      matchZipGlob(entryPath, pattern, { caseInsensitive: target.caseInsensitive })
    );

    if (matchesExact || matchesFolder || matchesPattern) {
      session.zip.remove(entryPath);
      session.entriesByPath.delete(entryPath);
      removedPaths.push(entryPath);
    }
  }

  for (const exact of exactPaths) {
    const existed =
      removedPaths.includes(exact) ||
      removedPaths.includes(exact.endsWith('/') ? exact.slice(0, -1) : `${exact}/`);
    if (!existed) {
      skippedCount += 1;
    }
  }

  return {
    removedPaths: removedPaths.sort((a, b) => a.localeCompare(b)),
    skippedCount,
    totals: computeZipTotals(Array.from(session.entriesByPath.values())),
  };
}

export function addFilesToZip(
  session: ZipEditSession,
  files: readonly ZipAddFileInput[],
  targetFolder?: string
): ZipAddResult {
  const folderPrefix = sanitizeZipFolderPath(targetFolder);
  const addedPaths: string[] = [];

  if (folderPrefix && !session.entriesByPath.has(folderPrefix)) {
    session.zip.folder(folderPrefix);
    session.entriesByPath.set(folderPrefix, {
      path: folderPrefix,
      size: 0,
      compressedSize: 0,
      date: new Date(),
      isFolder: true,
    });
  }

  for (const item of files) {
    const fullPath = joinZipPath(folderPrefix, item.name);
    const entryDate = item.date ?? new Date();
    const byteSize = getInputByteSize(item.data);

    session.zip.file(fullPath, item.data, { date: entryDate });
    session.entriesByPath.set(fullPath, {
      path: fullPath,
      size: byteSize,
      compressedSize: byteSize,
      date: entryDate,
      isFolder: false,
    });
    addedPaths.push(fullPath);
  }

  return {
    addedPaths,
    totals: computeZipTotals(Array.from(session.entriesByPath.values())),
  };
}

/**
 * Generates a new ZIP archive from the edited session with the chosen compression level
 * (0 = STORE, 1–9 = DEFLATE) and reports exact before/after size totals.
 */
export async function exportEditedZip(
  session: ZipEditSession,
  options?: ZipExportOptions
): Promise<ZipExportResult> {
  try {
    const requestedLevel = options?.compressionLevel ?? 6;
    const clampedLevel = Math.max(0, Math.min(9, Math.round(requestedLevel)));
    const useStore = clampedLevel === 0;
    const onProgress = options?.onProgress;

    onProgress?.(0, 'Preparing ZIP archive…');
    const bytes = await session.zip.generateAsync(
      useStore
        ? { type: 'uint8array', compression: 'STORE' }
        : {
            type: 'uint8array',
            compression: 'DEFLATE',
            compressionOptions: { level: clampedLevel },
          },
      (metadata: { percent: number }) => {
        const pct = Math.max(0, Math.min(99, Math.round(metadata.percent)));
        onProgress?.(pct, 'Creating ZIP archive…');
      }
    );

    // Re-read exact compressed/uncompressed totals from the generated binary headers.
    const outScan = scanZipBinaryHeaders(bytes);
    let compressedSizeAfter = 0;
    let totalSizeAfter = 0;
    for (const [entryPath, info] of session.entriesByPath) {
      if (info.isFolder) continue;
      const measured = outScan.sizesByPath.get(entryPath);
      totalSizeAfter += measured?.uncompressedSize ?? info.size;
      compressedSizeAfter += measured?.compressedSize ?? info.compressedSize;
    }

    const currentTotals = computeZipTotals(Array.from(session.entriesByPath.values()));
    onProgress?.(100, 'ZIP archive ready.');

    const copy = new Uint8Array(bytes.byteLength);
    copy.set(bytes);

    return {
      blob: new Blob([copy], { type: 'application/zip' }),
      bytes,
      totalSizeBefore: session.originalTotals.totalSize,
      totalSizeAfter,
      compressedSizeBefore: session.originalTotals.totalCompressedSize,
      compressedSizeAfter,
      archiveBytesBefore: session.originalArchiveBytes,
      archiveBytesAfter: bytes.byteLength,
      entryCount: currentTotals.entryCount,
      fileCount: currentTotals.fileCount,
    };
  } catch (err) {
    if (err instanceof ToolkitError) {
      throw err;
    }
    throw normalizeError(err);
  }
}
