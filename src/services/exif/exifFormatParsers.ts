import { parseTiffExif, readAscii } from './exifTiffParser';
import type { ImageMetadataEntry, ParsedImageMetadata } from './exifTypes';

export function parseJpegMetadata(bytes: Uint8Array): ParsedImageMetadata {
  const entries: ImageMetadataEntry[] = [];
  const chunks: string[] = [];
  let hasExif = false;
  let hasGps = false;

  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    return { entries, hasExif, hasGps, chunks };
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let offset = 2;

  while (offset + 4 <= bytes.length) {
    if (bytes[offset] !== 0xff) break;
    const marker = bytes[offset + 1];
    offset += 2;

    if (marker === 0xda || marker === 0xd9) break; // SOS or EOI
    if (marker >= 0xd0 && marker <= 0xd7) continue; // RSTn
    if (offset + 2 > bytes.length) break;

    const length = view.getUint16(offset, false);
    if (length < 2 || offset + length > bytes.length) break;

    const segStart = offset + 2;
    const segLen = length - 2;

    if (marker === 0xe1 && segLen >= 6) {
      const header = readAscii(bytes, segStart, 6);
      if (header === 'Exif') {
        chunks.push('EXIF (APP1)');
        const parsed = parseTiffExif(bytes, segStart + 6, segLen - 6);
        hasExif = hasExif || parsed.hasExif;
        hasGps = hasGps || parsed.hasGps;
        entries.push(...parsed.entries);
      } else {
        const xmpProbe = readAscii(bytes, segStart, Math.min(28, segLen));
        if (xmpProbe.includes('ns.adobe.com/xap')) {
          chunks.push('XMP (APP1)');
        }
      }
    } else if (marker === 0xed) {
      chunks.push('IPTC / Photoshop (APP13)');
    } else if (marker === 0xfe) {
      const comment = readAscii(bytes, segStart, Math.min(segLen, 160));
      chunks.push('Comment (COM)');
      if (comment) {
        entries.push({ label: 'Comment', value: comment, category: 'Other' });
      }
    }

    offset += length;
  }

  return { entries, hasExif, hasGps, chunks };
}

export function parsePngMetadata(bytes: Uint8Array): ParsedImageMetadata {
  const entries: ImageMetadataEntry[] = [];
  const chunks: string[] = [];
  let hasExif = false;
  let hasGps = false;

  if (
    bytes.length < 8 ||
    bytes[0] !== 0x89 ||
    bytes[1] !== 0x50 ||
    bytes[2] !== 0x4e ||
    bytes[3] !== 0x47
  ) {
    return { entries, hasExif, hasGps, chunks };
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let offset = 8;

  while (offset + 8 <= bytes.length) {
    const length = view.getUint32(offset, false);
    const type = readAscii(bytes, offset + 4, 4);
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    if (dataEnd + 4 > bytes.length) break;

    if (type === 'IEND') break;

    if (type === 'eXIf') {
      chunks.push('EXIF (eXIf)');
      const parsed = parseTiffExif(bytes, dataStart, length);
      hasExif = hasExif || parsed.hasExif;
      hasGps = hasGps || parsed.hasGps;
      entries.push(...parsed.entries);
    } else if (type === 'tEXt') {
      if (!chunks.includes('Text (tEXt)')) chunks.push('Text (tEXt)');
      const sep = bytes.subarray(dataStart, dataEnd).indexOf(0);
      if (sep > 0) {
        const key = readAscii(bytes, dataStart, sep);
        const value = readAscii(bytes, dataStart + sep + 1, Math.min(200, length - sep - 1));
        if (key && value) {
          entries.push({ label: key, value, category: 'Other' });
        }
      }
    } else if (type === 'iTXt' && !chunks.includes('International text (iTXt)')) {
      chunks.push('International text (iTXt)');
    } else if (type === 'zTXt' && !chunks.includes('Compressed text (zTXt)')) {
      chunks.push('Compressed text (zTXt)');
    }

    offset = dataEnd + 4;
  }

  return { entries, hasExif, hasGps, chunks };
}

export function parseWebpMetadata(bytes: Uint8Array): ParsedImageMetadata {
  const entries: ImageMetadataEntry[] = [];
  const chunks: string[] = [];
  let hasExif = false;
  let hasGps = false;

  if (
    bytes.length < 12 ||
    readAscii(bytes, 0, 4) !== 'RIFF' ||
    readAscii(bytes, 8, 4) !== 'WEBP'
  ) {
    return { entries, hasExif, hasGps, chunks };
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let offset = 12;

  while (offset + 8 <= bytes.length) {
    const fourCc = readAscii(bytes, offset, 4);
    const size = view.getUint32(offset + 4, true);
    const dataStart = offset + 8;
    if (dataStart + size > bytes.length) break;

    if (fourCc === 'EXIF') {
      chunks.push('EXIF');
      const header = readAscii(bytes, dataStart, 6);
      const tiffStart = header === 'Exif' ? dataStart + 6 : dataStart;
      const tiffLen = header === 'Exif' ? size - 6 : size;
      const parsed = parseTiffExif(bytes, tiffStart, tiffLen);
      hasExif = hasExif || parsed.hasExif;
      hasGps = hasGps || parsed.hasGps;
      entries.push(...parsed.entries);
    } else if (fourCc === 'XMP ') {
      chunks.push('XMP');
    }

    offset = dataStart + size + (size % 2);
  }

  return { entries, hasExif, hasGps, chunks };
}

export function parseImageMetadataBytes(
  bytes: Uint8Array,
  mime: string,
  ext: string
): ParsedImageMetadata {
  if (
    mime === 'image/jpeg' ||
    mime === 'image/jpg' ||
    ext === 'jpg' ||
    ext === 'jpeg' ||
    (bytes[0] === 0xff && bytes[1] === 0xd8)
  ) {
    return parseJpegMetadata(bytes);
  }
  if (mime === 'image/png' || ext === 'png' || (bytes[0] === 0x89 && bytes[1] === 0x50)) {
    return parsePngMetadata(bytes);
  }
  if (mime === 'image/webp' || ext === 'webp' || readAscii(bytes, 8, 4) === 'WEBP') {
    return parseWebpMetadata(bytes);
  }
  return { entries: [], hasExif: false, hasGps: false, chunks: [] };
}
