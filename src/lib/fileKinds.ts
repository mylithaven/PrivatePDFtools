import { loadJSZip } from '../services/zipService';
import { FILE_SIZE_WARNING_BYTES } from './limits';
import {
  EXTENSION_MAP,
  FILE_KINDS_ORDER,
  MIME_MAP,
  decodeUtf8TextPrefix,
  detectMagicKind,
  doesExtensionMatch,
  isZipMagic,
  resolveMimeFallback,
  type EncryptedSubtype,
  type FileKind,
  type FileSubtype,
  type ImageSubtype,
  type TextSubtype,
} from './fileKindSignatures';
import {
  classifyZipEntryNames,
  readZipEntryNamesFromTail,
  type ZipContainerKind,
} from './zipTailSniff';

export type { EncryptedSubtype, FileKind, FileSubtype, ImageSubtype, TextSubtype };
export { FILE_KINDS_ORDER };

export type FileKindDetectionSource =
  | 'magic'
  | 'zip-entries'
  | 'extension'
  | 'mime'
  | 'content'
  | 'unknown';

export interface ByteFileDescriptor {
  bytes: Uint8Array;
  name?: string;
  type?: string;
  size?: number;
}

export type FileLikeInput = Blob | ByteFileDescriptor;

export interface FileKindResult {
  kind: FileKind;
  subtype?: FileSubtype;
  mime: string;
  extension: string;
  detectedBy: FileKindDetectionSource;
  extensionMatchesKind: boolean;
}

export interface DetectedFileEntry<T extends FileLikeInput = FileLikeInput> {
  file: T;
  size: number;
  result: FileKindResult;
}

export interface FileKindGroupStats<T extends FileLikeInput = FileLikeInput> {
  kind: FileKind;
  count: number;
  totalBytes: number;
  files: Array<DetectedFileEntry<T>>;
}

export interface GroupedFileKinds<T extends FileLikeInput = FileLikeInput> {
  totalCount: number;
  totalBytes: number;
  byKind: Record<FileKind, FileKindGroupStats<T>>;
  groups: Array<FileKindGroupStats<T>>;
}

export const HEADER_MAGIC_BYTES = 16;
export const MAX_ZIP_SNIFF_BYTES = FILE_SIZE_WARNING_BYTES;

function isByteDescriptor(file: FileLikeInput): file is ByteFileDescriptor {
  return 'bytes' in file && file.bytes instanceof Uint8Array;
}

function getFileExtension(name: string): string {
  const trimmed = name.trim();
  const base = trimmed.split(/[/\\]/).pop() ?? trimmed;
  const dot = base.lastIndexOf('.');
  if (dot <= 0 || dot === base.length - 1) return '';
  return base.slice(dot + 1).toLowerCase();
}

function getNormalizedMime(mime: string): string {
  return mime.split(';')[0].trim().toLowerCase();
}

function getInputName(file: FileLikeInput): string {
  return 'name' in file && typeof file.name === 'string' ? file.name : '';
}

function getInputSize(file: FileLikeInput): number {
  if (isByteDescriptor(file)) {
    return typeof file.size === 'number' ? file.size : file.bytes.byteLength;
  }
  return file.size;
}

async function readHeaderBytes(file: FileLikeInput): Promise<Uint8Array> {
  if (isByteDescriptor(file)) {
    return file.bytes.subarray(0, HEADER_MAGIC_BYTES);
  }
  const slice = file.slice(0, HEADER_MAGIC_BYTES);
  return new Uint8Array(await slice.arrayBuffer());
}

async function readAllBytesForZip(file: FileLikeInput): Promise<Uint8Array> {
  if (isByteDescriptor(file)) {
    return file.bytes;
  }
  return new Uint8Array(await file.arrayBuffer());
}

function fallbackZipContainerKind(
  mime: string
): { kind: ZipContainerKind; detectedBy: FileKindDetectionSource } {
  const fromMime = MIME_MAP[mime];
  if (
    fromMime &&
    (fromMime.kind === 'docx' || fromMime.kind === 'xlsx' || fromMime.kind === 'pptx')
  ) {
    return { kind: fromMime.kind, detectedBy: 'mime' };
  }
  return { kind: 'zip', detectedBy: 'magic' };
}

async function detectZipContainerKind(
  file: FileLikeInput,
  ext: string,
  mime: string
): Promise<{ kind: ZipContainerKind; detectedBy: FileKindDetectionSource }> {
  if (ext === 'docx' || ext === 'xlsx' || ext === 'pptx' || ext === 'zip') {
    return { kind: ext, detectedBy: 'magic' };
  }

  // Try bounded Central Directory tail slice first (zero full-file read, no JSZip)
  if (!isByteDescriptor(file)) {
    try {
      const tailEntries = await readZipEntryNamesFromTail(file);
      if (tailEntries) {
        return { kind: classifyZipEntryNames(tailEntries), detectedBy: 'zip-entries' };
      }
    } catch {
      // Fall through to size-guarded JSZip or MIME/magic fallback
    }
  }

  // Never load an entire >50 MB archive into memory just to sniff its container kind (PERF-2)
  if (getInputSize(file) > MAX_ZIP_SNIFF_BYTES) {
    return fallbackZipContainerKind(mime);
  }

  try {
    const bytes = await readAllBytesForZip(file);
    const JSZip = await loadJSZip();
    const archive = await new JSZip().loadAsync(bytes);
    return { kind: classifyZipEntryNames(Object.keys(archive.files)), detectedBy: 'zip-entries' };
  } catch {
    // Truncated 16-byte headers or encrypted containers fall back to MIME or generic 'zip'.
    return fallbackZipContainerKind(mime);
  }
}

export async function detectFileKind(file: FileLikeInput): Promise<FileKindResult> {
  const ext = getFileExtension(getInputName(file));
  const mime = getNormalizedMime(file.type ?? '');
  const header = await readHeaderBytes(file);

  if (isZipMagic(header)) {
    const zipResult = await detectZipContainerKind(file, ext, mime);
    return {
      kind: zipResult.kind,
      mime,
      extension: ext,
      detectedBy: zipResult.detectedBy,
      extensionMatchesKind: doesExtensionMatch(ext, zipResult.kind, undefined),
    };
  }

  const magicMatch = detectMagicKind(header, ext, mime);
  if (magicMatch) {
    return {
      kind: magicMatch.kind,
      ...(magicMatch.subtype ? { subtype: magicMatch.subtype } : {}),
      mime,
      extension: ext,
      detectedBy: 'magic',
      extensionMatchesKind: doesExtensionMatch(ext, magicMatch.kind, magicMatch.subtype),
    };
  }

  const extMatch = ext ? EXTENSION_MAP[ext] : undefined;
  if (extMatch) {
    return {
      kind: extMatch.kind,
      ...(extMatch.subtype ? { subtype: extMatch.subtype } : {}),
      mime,
      extension: ext,
      detectedBy: 'extension',
      extensionMatchesKind: true,
    };
  }

  const mimeMatch = resolveMimeFallback(mime);
  if (mimeMatch) {
    return {
      kind: mimeMatch.kind,
      ...(mimeMatch.subtype ? { subtype: mimeMatch.subtype } : {}),
      mime,
      extension: ext,
      detectedBy: 'mime',
      extensionMatchesKind: doesExtensionMatch(ext, mimeMatch.kind, mimeMatch.subtype),
    };
  }

  if (!ext && (!mime || mime === 'application/octet-stream')) {
    const printableText = decodeUtf8TextPrefix(header);
    if (printableText !== null && printableText.trim().length > 0) {
      return {
        kind: 'text',
        subtype: 'txt',
        mime,
        extension: ext,
        detectedBy: 'content',
        extensionMatchesKind: true,
      };
    }
  }

  return {
    kind: 'unknown',
    mime,
    extension: ext,
    detectedBy: 'unknown',
    extensionMatchesKind: ext === '',
  };
}

export async function groupFilesByKind<T extends FileLikeInput>(
  files: readonly T[]
): Promise<GroupedFileKinds<T>> {
  const byKind = {} as Record<FileKind, FileKindGroupStats<T>>;
  for (const kind of FILE_KINDS_ORDER) {
    byKind[kind] = { kind, count: 0, totalBytes: 0, files: [] };
  }

  const detectedList = await Promise.all(
    files.map(async (file) => ({
      file,
      size: getInputSize(file),
      result: await detectFileKind(file),
    }))
  );

  let totalBytes = 0;
  for (const entry of detectedList) {
    totalBytes += entry.size;
    const bucket = byKind[entry.result.kind];
    bucket.count += 1;
    bucket.totalBytes += entry.size;
    bucket.files.push(entry);
  }

  const groups = FILE_KINDS_ORDER.map((kind) => byKind[kind]).filter(
    (group) => group.count > 0
  );

  return {
    totalCount: detectedList.length,
    totalBytes,
    byKind,
    groups,
  };
}
