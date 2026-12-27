export interface BinaryZipEntrySizes {
  uncompressedSize: number;
  compressedSize: number;
}

export interface BinaryZipScanResult {
  isEncrypted: boolean;
  sizesByPath: Map<string, BinaryZipEntrySizes>;
}

const SIG_LOCAL_HEADER = 0x04034b50;
const SIG_CENTRAL_HEADER = 0x02014b50;
const SIG_EOCD = 0x06054b50;
const FLAG_ENCRYPTED = 0x0001;
const METHOD_WINZIP_AES = 99;
const MAX_EOCD_SEARCH = 65557;

function decodeUtf8(bytes: Uint8Array): string {
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
}

function findEocdOffset(view: DataView, byteLength: number): number {
  const minOffset = Math.max(0, byteLength - MAX_EOCD_SEARCH);
  for (let i = byteLength - 22; i >= minOffset; i -= 1) {
    if (view.getUint32(i, true) === SIG_EOCD) {
      return i;
    }
  }
  return -1;
}

/**
 * Inspects ZIP binary headers before JSZip parses them to detect traditional ZipCrypto
 * (general purpose bit 0) and WinZip AES (compression method 99) encryption, and to
 * collect exact uncompressed/compressed sizes from the Central Directory.
 */
export function scanZipBinaryHeaders(bytes: Uint8Array): BinaryZipScanResult {
  const sizesByPath = new Map<string, BinaryZipEntrySizes>();
  if (bytes.byteLength < 4) {
    return { isEncrypted: false, sizesByPath };
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const eocdOffset = findEocdOffset(view, bytes.byteLength);

  if (eocdOffset !== -1 && eocdOffset + 22 <= bytes.byteLength) {
    const cdSize = view.getUint32(eocdOffset + 12, true);
    const cdOffset = view.getUint32(eocdOffset + 16, true);
    const cdEnd = Math.min(bytes.byteLength, cdOffset + cdSize);

    let offset = cdOffset;
    while (offset + 46 <= cdEnd) {
      if (view.getUint32(offset, true) !== SIG_CENTRAL_HEADER) {
        break;
      }
      const flags = view.getUint16(offset + 8, true);
      const method = view.getUint16(offset + 10, true);
      if ((flags & FLAG_ENCRYPTED) !== 0 || method === METHOD_WINZIP_AES) {
        return { isEncrypted: true, sizesByPath };
      }

      const compressedSize = view.getUint32(offset + 20, true);
      const uncompressedSize = view.getUint32(offset + 24, true);
      const nameLen = view.getUint16(offset + 28, true);
      const extraLen = view.getUint16(offset + 30, true);
      const commentLen = view.getUint16(offset + 32, true);
      const nameStart = offset + 46;
      const nameEnd = nameStart + nameLen;
      if (nameEnd > bytes.byteLength) {
        break;
      }

      sizesByPath.set(decodeUtf8(bytes.subarray(nameStart, nameEnd)), {
        uncompressedSize,
        compressedSize,
      });
      offset = nameEnd + extraLen + commentLen;
    }

    return { isEncrypted: false, sizesByPath };
  }

  // Fallback: inspect the first local file header when EOCD is missing/truncated.
  if (bytes.byteLength >= 30 && view.getUint32(0, true) === SIG_LOCAL_HEADER) {
    const flags = view.getUint16(6, true);
    const method = view.getUint16(8, true);
    if ((flags & FLAG_ENCRYPTED) !== 0 || method === METHOD_WINZIP_AES) {
      return { isEncrypted: true, sizesByPath };
    }
  }

  return { isEncrypted: false, sizesByPath };
}
