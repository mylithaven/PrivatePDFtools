export interface ImageDimensions {
  width: number;
  height: number;
}

/**
 * Maximum prefix bytes read when parsing PNG, JPEG, GIF, WebP, or BMP headers
 * so oversized >50 MB images never decode into a full bitmap during hints (PERF-2).
 */
export const MAX_IMAGE_DIMENSION_HEADER_BYTES = 256 * 1024;
const MIN_HEADER_FALLBACK_MAX_FILE_BYTES = 50 * 1024 * 1024;

const SOF_MARKERS = new Set([
  0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf,
]);

function isValidDims(width: number, height: number): ImageDimensions | null {
  if (
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0 ||
    width > 200_000 ||
    height > 200_000
  ) {
    return null;
  }
  return { width, height };
}

function readAscii(bytes: Uint8Array, offset: number, length: number): string {
  if (offset < 0 || offset + length > bytes.length) return '';
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += String.fromCharCode(bytes[offset + i]);
  }
  return out;
}

function parsePngDimensions(bytes: Uint8Array): ImageDimensions | null {
  if (
    bytes.length < 24 ||
    bytes[0] !== 0x89 ||
    bytes[1] !== 0x50 ||
    bytes[2] !== 0x4e ||
    bytes[3] !== 0x47
  ) {
    return null;
  }
  if (readAscii(bytes, 12, 4) !== 'IHDR') return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  return isValidDims(view.getUint32(16, false), view.getUint32(20, false));
}

function parseGifDimensions(bytes: Uint8Array): ImageDimensions | null {
  if (bytes.length < 10) return null;
  const sig = readAscii(bytes, 0, 6);
  if (sig !== 'GIF87a' && sig !== 'GIF89a') return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  return isValidDims(view.getUint16(6, true), view.getUint16(8, true));
}

function parseBmpDimensions(bytes: Uint8Array): ImageDimensions | null {
  if (bytes.length < 26 || bytes[0] !== 0x42 || bytes[1] !== 0x4d) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const dibSize = view.getUint32(14, true);
  if (dibSize === 12 && bytes.length >= 22) {
    return isValidDims(view.getUint16(18, true), view.getUint16(20, true));
  }
  if (dibSize >= 40) {
    const width = view.getInt32(18, true);
    const height = Math.abs(view.getInt32(22, true));
    return isValidDims(width, height);
  }
  return null;
}

function parseWebpDimensions(bytes: Uint8Array): ImageDimensions | null {
  if (
    bytes.length < 30 ||
    readAscii(bytes, 0, 4) !== 'RIFF' ||
    readAscii(bytes, 8, 4) !== 'WEBP'
  ) {
    return null;
  }

  const chunk = readAscii(bytes, 12, 4);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

  if (chunk === 'VP8X') {
    const w = 1 + (bytes[24] | (bytes[25] << 8) | (bytes[26] << 16));
    const h = 1 + (bytes[27] | (bytes[28] << 8) | (bytes[29] << 16));
    return isValidDims(w, h);
  }

  if (chunk === 'VP8 ') {
    if (bytes[23] !== 0x9d || bytes[24] !== 0x01 || bytes[25] !== 0x2a) return null;
    const w = view.getUint16(26, true) & 0x3fff;
    const h = view.getUint16(28, true) & 0x3fff;
    return isValidDims(w, h);
  }

  if (chunk === 'VP8L') {
    if (bytes[20] !== 0x2f || bytes.length < 25) return null;
    const bits = view.getUint32(21, true);
    const w = (bits & 0x3fff) + 1;
    const h = ((bits >> 14) & 0x3fff) + 1;
    return isValidDims(w, h);
  }

  return null;
}

function parseJpegDimensions(bytes: Uint8Array): ImageDimensions | null {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let offset = 2;

  while (offset + 4 <= bytes.length) {
    if (bytes[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    while (offset < bytes.length && bytes[offset] === 0xff) {
      offset += 1;
    }
    if (offset >= bytes.length) break;
    const marker = bytes[offset];
    offset += 1;

    if (marker === 0x00 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      continue;
    }
    if (marker === 0xd9 || marker === 0xda) {
      break;
    }
    if (offset + 2 > bytes.length) break;
    const length = view.getUint16(offset, false);
    if (length < 2 || offset + length > bytes.length) break;

    if (SOF_MARKERS.has(marker) && offset + 7 <= bytes.length) {
      const height = view.getUint16(offset + 3, false);
      const width = view.getUint16(offset + 5, false);
      return isValidDims(width, height);
    }

    offset += length;
  }

  return null;
}

/**
 * Parses image width and height directly from encoded header bytes without
 * allocating or decoding full pixel buffers.
 */
export function parseImageDimensionsFromBytes(bytes: Uint8Array): ImageDimensions | null {
  return (
    parsePngDimensions(bytes) ??
    parseJpegDimensions(bytes) ??
    parseWebpDimensions(bytes) ??
    parseGifDimensions(bytes) ??
    parseBmpDimensions(bytes)
  );
}

/**
 * Reads image dimensions using bounded header parsing first, falling back to
 * `createImageBitmap` only for smaller browser-decodable formats (e.g. AVIF/HEIC).
 */
export async function readImageDimensions(file: Blob): Promise<ImageDimensions | null> {
  if (!file || file.size <= 0) return null;

  try {
    const headerSlice = file.slice(0, Math.min(file.size, MAX_IMAGE_DIMENSION_HEADER_BYTES));
    const bytes = new Uint8Array(await headerSlice.arrayBuffer());
    const parsed = parseImageDimensionsFromBytes(bytes);
    if (parsed) return parsed;
  } catch {
    return null;
  }

  if (
    file.size <= MIN_HEADER_FALLBACK_MAX_FILE_BYTES &&
    typeof createImageBitmap === 'function'
  ) {
    try {
      const bitmap = await createImageBitmap(file);
      const dims = isValidDims(bitmap.width, bitmap.height);
      bitmap.close();
      return dims;
    } catch {
      return null;
    }
  }

  return null;
}
