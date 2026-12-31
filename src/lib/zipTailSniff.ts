const EOCD_SIGNATURE = 0x06054b50; // PK\x05\x06
const CD_ENTRY_SIGNATURE = 0x02014b50; // PK\x01\x02
const EOCD_MIN_BYTES = 22;
const EOCD_MAX_COMMENT_BYTES = 65_535;
const EOCD_SEARCH_BYTES = EOCD_MIN_BYTES + EOCD_MAX_COMMENT_BYTES;
const MAX_CENTRAL_DIRECTORY_BYTES = 2 * 1024 * 1024; // 2 MB cap for reading entry names

export type ZipContainerKind = 'zip' | 'docx' | 'xlsx' | 'pptx';

export function classifyZipEntryNames(entryNames: readonly string[]): ZipContainerKind {
  const hasContentTypes = entryNames.includes('[Content_Types].xml');
  if (
    entryNames.includes('word/document.xml') ||
    (hasContentTypes && entryNames.some((n) => n.startsWith('word/')))
  ) {
    return 'docx';
  }
  if (
    entryNames.includes('xl/workbook.xml') ||
    (hasContentTypes && entryNames.some((n) => n.startsWith('xl/')))
  ) {
    return 'xlsx';
  }
  if (
    entryNames.includes('ppt/presentation.xml') ||
    (hasContentTypes && entryNames.some((n) => n.startsWith('ppt/')))
  ) {
    return 'pptx';
  }
  return 'zip';
}

function findEocdOffset(tail: Uint8Array): number {
  const minOffset = 0;
  for (let i = tail.length - EOCD_MIN_BYTES; i >= minOffset; i -= 1) {
    const view = new DataView(tail.buffer, tail.byteOffset + i, EOCD_MIN_BYTES);
    if (view.getUint32(0, true) === EOCD_SIGNATURE) {
      return i;
    }
  }
  return -1;
}

function parseCentralDirectoryNames(cdBytes: Uint8Array): string[] | null {
  const decoder = new TextDecoder('utf-8', { fatal: false });
  const names: string[] = [];
  let offset = 0;

  while (offset + 46 <= cdBytes.length) {
    const view = new DataView(cdBytes.buffer, cdBytes.byteOffset + offset, 46);
    if (view.getUint32(0, true) !== CD_ENTRY_SIGNATURE) {
      break;
    }
    const nameLen = view.getUint16(28, true);
    const extraLen = view.getUint16(30, true);
    const commentLen = view.getUint16(32, true);
    const headerEnd = offset + 46 + nameLen;
    if (headerEnd > cdBytes.length) {
      return null;
    }
    names.push(decoder.decode(cdBytes.subarray(offset + 46, headerEnd)));
    offset = headerEnd + extraLen + commentLen;
  }

  return names.length > 0 ? names : null;
}

/**
 * Reads only the ZIP End-of-Central-Directory and Central Directory slices from a Blob
 * to list entry names without loading the compressed archive payload into memory (PERF-2).
 * Returns null if EOCD is missing, ZIP64, or the Central Directory exceeds 2 MB.
 */
export async function readZipEntryNamesFromTail(file: Blob): Promise<string[] | null> {
  const totalSize = file.size;
  if (!Number.isFinite(totalSize) || totalSize < EOCD_MIN_BYTES) {
    return null;
  }

  const tailStart = Math.max(0, totalSize - EOCD_SEARCH_BYTES);
  const tail = new Uint8Array(await file.slice(tailStart, totalSize).arrayBuffer());
  const eocdPos = findEocdOffset(tail);
  if (eocdPos === -1) {
    return null;
  }

  const eocdView = new DataView(tail.buffer, tail.byteOffset + eocdPos, EOCD_MIN_BYTES);
  const cdSize = eocdView.getUint32(12, true);
  const cdOffset = eocdView.getUint32(16, true);

  // Skip ZIP64 sentinel values or implausibly large/corrupt directories
  if (
    cdSize === 0xffffffff ||
    cdOffset === 0xffffffff ||
    cdSize === 0 ||
    cdSize > MAX_CENTRAL_DIRECTORY_BYTES ||
    cdOffset + cdSize > totalSize
  ) {
    return null;
  }

  // Reuse tail buffer when the Central Directory already sits inside it
  const cdBytes =
    cdOffset >= tailStart
      ? tail.subarray(cdOffset - tailStart, cdOffset - tailStart + cdSize)
      : new Uint8Array(await file.slice(cdOffset, cdOffset + cdSize).arrayBuffer());

  return parseCentralDirectoryNames(cdBytes);
}
