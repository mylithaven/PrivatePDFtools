export type FileKind =
  | 'pdf'
  | 'image'
  | 'zip'
  | 'docx'
  | 'xlsx'
  | 'pptx'
  | 'text'
  | 'audio'
  | 'video'
  | 'unknown';

export type ImageSubtype =
  | 'jpg'
  | 'png'
  | 'webp'
  | 'gif'
  | 'bmp'
  | 'avif'
  | 'svg'
  | 'heic'
  | 'heif';

export type TextSubtype = 'txt' | 'md' | 'html' | 'json' | 'csv' | 'eml' | 'xml';

export type EncryptedSubtype = 'ptlock';

export type FileSubtype = ImageSubtype | TextSubtype | EncryptedSubtype | string;

export interface KindExpectation {
  kind: FileKind;
  subtype?: FileSubtype;
}

export const FILE_KINDS_ORDER: readonly FileKind[] = [
  'pdf',
  'image',
  'docx',
  'xlsx',
  'pptx',
  'zip',
  'text',
  'audio',
  'video',
  'unknown',
];

export const EXTENSION_MAP: Record<string, KindExpectation> = {
  pdf: { kind: 'pdf' },
  jpg: { kind: 'image', subtype: 'jpg' },
  jpeg: { kind: 'image', subtype: 'jpg' },
  png: { kind: 'image', subtype: 'png' },
  webp: { kind: 'image', subtype: 'webp' },
  gif: { kind: 'image', subtype: 'gif' },
  bmp: { kind: 'image', subtype: 'bmp' },
  avif: { kind: 'image', subtype: 'avif' },
  svg: { kind: 'image', subtype: 'svg' },
  heic: { kind: 'image', subtype: 'heic' },
  heif: { kind: 'image', subtype: 'heif' },
  zip: { kind: 'zip' },
  docx: { kind: 'docx' },
  xlsx: { kind: 'xlsx' },
  pptx: { kind: 'pptx' },
  txt: { kind: 'text', subtype: 'txt' },
  md: { kind: 'text', subtype: 'md' },
  markdown: { kind: 'text', subtype: 'md' },
  html: { kind: 'text', subtype: 'html' },
  htm: { kind: 'text', subtype: 'html' },
  json: { kind: 'text', subtype: 'json' },
  csv: { kind: 'text', subtype: 'csv' },
  tsv: { kind: 'text', subtype: 'csv' },
  eml: { kind: 'text', subtype: 'eml' },
  xml: { kind: 'text', subtype: 'xml' },
  mp3: { kind: 'audio', subtype: 'mp3' },
  wav: { kind: 'audio', subtype: 'wav' },
  ogg: { kind: 'audio', subtype: 'ogg' },
  oga: { kind: 'audio', subtype: 'ogg' },
  opus: { kind: 'audio', subtype: 'opus' },
  flac: { kind: 'audio', subtype: 'flac' },
  m4a: { kind: 'audio', subtype: 'm4a' },
  aac: { kind: 'audio', subtype: 'aac' },
  wma: { kind: 'audio', subtype: 'wma' },
  aiff: { kind: 'audio', subtype: 'aiff' },
  mid: { kind: 'audio', subtype: 'midi' },
  midi: { kind: 'audio', subtype: 'midi' },
  weba: { kind: 'audio', subtype: 'webm' },
  mka: { kind: 'audio', subtype: 'mka' },
  mp4: { kind: 'video', subtype: 'mp4' },
  mov: { kind: 'video', subtype: 'mov' },
  m4v: { kind: 'video', subtype: 'mp4' },
  webm: { kind: 'video', subtype: 'webm' },
  mkv: { kind: 'video', subtype: 'mkv' },
  avi: { kind: 'video', subtype: 'avi' },
  wmv: { kind: 'video', subtype: 'wmv' },
  flv: { kind: 'video', subtype: 'flv' },
  ogv: { kind: 'video', subtype: 'ogg' },
  '3gp': { kind: 'video', subtype: '3gp' },
  mpeg: { kind: 'video', subtype: 'mpeg' },
  mpg: { kind: 'video', subtype: 'mpeg' },
};

export const MIME_MAP: Record<string, KindExpectation> = {
  'application/pdf': { kind: 'pdf' },
  'image/jpeg': { kind: 'image', subtype: 'jpg' },
  'image/jpg': { kind: 'image', subtype: 'jpg' },
  'image/png': { kind: 'image', subtype: 'png' },
  'image/webp': { kind: 'image', subtype: 'webp' },
  'image/gif': { kind: 'image', subtype: 'gif' },
  'image/bmp': { kind: 'image', subtype: 'bmp' },
  'image/x-ms-bmp': { kind: 'image', subtype: 'bmp' },
  'image/avif': { kind: 'image', subtype: 'avif' },
  'image/svg+xml': { kind: 'image', subtype: 'svg' },
  'image/heic': { kind: 'image', subtype: 'heic' },
  'image/heif': { kind: 'image', subtype: 'heif' },
  'application/zip': { kind: 'zip' },
  'application/x-zip-compressed': { kind: 'zip' },
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': { kind: 'docx' },
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': { kind: 'xlsx' },
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': { kind: 'pptx' },
  'text/plain': { kind: 'text', subtype: 'txt' },
  'text/markdown': { kind: 'text', subtype: 'md' },
  'text/html': { kind: 'text', subtype: 'html' },
  'application/json': { kind: 'text', subtype: 'json' },
  'text/json': { kind: 'text', subtype: 'json' },
  'text/csv': { kind: 'text', subtype: 'csv' },
  'text/tab-separated-values': { kind: 'text', subtype: 'csv' },
  'message/rfc822': { kind: 'text', subtype: 'eml' },
  'application/xml': { kind: 'text', subtype: 'xml' },
  'text/xml': { kind: 'text', subtype: 'xml' },
};

const MP4_VIDEO_BRANDS = new Set([
  'isom',
  'iso2',
  'mp41',
  'mp42',
  'avc1',
  'qt  ',
  'm4v ',
  '3gp4',
  '3gp5',
  '3gp6',
  '3gp7',
  '3g2a',
  'f4v ',
]);

function hasBytesAt(bytes: Uint8Array, offset: number, sig: readonly number[]): boolean {
  if (bytes.length < offset + sig.length) return false;
  for (let i = 0; i < sig.length; i += 1) {
    if (bytes[offset + i] !== sig[i]) return false;
  }
  return true;
}

function asciiAt(bytes: Uint8Array, start: number, length: number): string {
  if (bytes.length < start + length) return '';
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += String.fromCharCode(bytes[start + i]);
  }
  return out;
}

export function isZipMagic(bytes: Uint8Array): boolean {
  return (
    hasBytesAt(bytes, 0, [0x50, 0x4b, 0x03, 0x04]) ||
    hasBytesAt(bytes, 0, [0x50, 0x4b, 0x05, 0x06]) ||
    hasBytesAt(bytes, 0, [0x50, 0x4b, 0x07, 0x08])
  );
}

export function decodeUtf8TextPrefix(bytes: Uint8Array): string | null {
  if (bytes.length === 0) return null;
  const start = hasBytesAt(bytes, 0, [0xef, 0xbb, 0xbf]) ? 3 : 0;
  const slice = bytes.subarray(start);
  if (slice.length === 0) return null;

  for (let i = 0; i < slice.length; i += 1) {
    const b = slice[i];
    if (b === 0x00 || (b < 0x20 && b !== 0x09 && b !== 0x0a && b !== 0x0d) || b === 0x7f) {
      return null;
    }
  }

  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(slice);
  } catch {
    return null;
  }
}

function detectIsobmffKind(bytes: Uint8Array, ext: string, mime: string): KindExpectation | null {
  if (asciiAt(bytes, 4, 4) !== 'ftyp') return null;
  const brandLower = asciiAt(bytes, 8, 4).toLowerCase();
  if (brandLower === 'avif' || brandLower === 'avis') return { kind: 'image', subtype: 'avif' };
  if (brandLower === 'heic' || brandLower === 'heix' || brandLower === 'heim' || brandLower === 'heis') {
    return { kind: 'image', subtype: 'heic' };
  }
  if (brandLower === 'mif1' || brandLower === 'msf1') {
    if (ext === 'avif' || mime === 'image/avif') return { kind: 'image', subtype: 'avif' };
    if (ext === 'heic' || mime === 'image/heic') return { kind: 'image', subtype: 'heic' };
    return { kind: 'image', subtype: 'heif' };
  }
  if (brandLower === 'hevc' || brandLower === 'hevx') return { kind: 'image', subtype: 'heif' };
  if (brandLower === 'm4a ' || brandLower === 'm4b ') return { kind: 'audio', subtype: 'm4a' };
  if (MP4_VIDEO_BRANDS.has(brandLower)) {
    return { kind: 'video', subtype: brandLower === 'qt  ' ? 'mov' : 'mp4' };
  }
  return null;
}

export function detectMagicKind(bytes: Uint8Array, ext: string, mime: string): KindExpectation | null {
  // "PTLOCK01" (Private Toolkit encrypted file; matches lockFileHelpers.MAGIC_BYTES)
  if (hasBytesAt(bytes, 0, [0x50, 0x54, 0x4c, 0x4f, 0x43, 0x4b, 0x30, 0x31])) {
    return { kind: 'unknown', subtype: 'ptlock' };
  }
  if (
    hasBytesAt(bytes, 0, [0x25, 0x50, 0x44, 0x46, 0x2d]) ||
    (hasBytesAt(bytes, 0, [0xef, 0xbb, 0xbf]) && hasBytesAt(bytes, 3, [0x25, 0x50, 0x44, 0x46, 0x2d]))
  ) {
    return { kind: 'pdf' };
  }
  if (hasBytesAt(bytes, 0, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) {
    return { kind: 'image', subtype: 'png' };
  }
  if (hasBytesAt(bytes, 0, [0xff, 0xd8, 0xff])) return { kind: 'image', subtype: 'jpg' };
  if (
    hasBytesAt(bytes, 0, [0x47, 0x49, 0x46, 0x38, 0x37, 0x61]) ||
    hasBytesAt(bytes, 0, [0x47, 0x49, 0x46, 0x38, 0x39, 0x61])
  ) {
    return { kind: 'image', subtype: 'gif' };
  }
  if (asciiAt(bytes, 0, 4) === 'RIFF') {
    const riffType = asciiAt(bytes, 8, 4);
    if (riffType === 'WEBP') return { kind: 'image', subtype: 'webp' };
    if (riffType === 'WAVE') return { kind: 'audio', subtype: 'wav' };
    if (riffType === 'AVI ') return { kind: 'video', subtype: 'avi' };
  }
  if (
    hasBytesAt(bytes, 0, [0x42, 0x4d]) &&
    ((bytes.length >= 14 && bytes[6] === 0 && bytes[7] === 0 && bytes[8] === 0 && bytes[9] === 0) ||
      ext === 'bmp' ||
      mime === 'image/bmp' ||
      mime === 'image/x-ms-bmp')
  ) {
    return { kind: 'image', subtype: 'bmp' };
  }

  const isobmff = detectIsobmffKind(bytes, ext, mime);
  if (isobmff) return isobmff;

  if (asciiAt(bytes, 0, 3) === 'ID3') return { kind: 'audio', subtype: 'mp3' };
  if (bytes.length >= 2 && bytes[0] === 0xff && (bytes[1] === 0xfb || bytes[1] === 0xf3 || bytes[1] === 0xf2)) {
    return { kind: 'audio', subtype: 'mp3' };
  }
  if (bytes.length >= 2 && bytes[0] === 0xff && (bytes[1] === 0xf1 || bytes[1] === 0xf9)) {
    return { kind: 'audio', subtype: 'aac' };
  }
  if (asciiAt(bytes, 0, 4) === 'fLaC') return { kind: 'audio', subtype: 'flac' };
  if (asciiAt(bytes, 0, 4) === 'OggS') {
    return ext === 'ogv' || mime.startsWith('video/')
      ? { kind: 'video', subtype: 'ogg' }
      : { kind: 'audio', subtype: 'ogg' };
  }
  if (asciiAt(bytes, 0, 4) === 'MThd') return { kind: 'audio', subtype: 'midi' };
  if (asciiAt(bytes, 0, 4) === 'FORM') {
    const aiffType = asciiAt(bytes, 8, 4);
    if (aiffType === 'AIFF' || aiffType === 'AIFC') return { kind: 'audio', subtype: 'aiff' };
  }
  if (hasBytesAt(bytes, 0, [0x1a, 0x45, 0xdf, 0xa3])) {
    if (ext === 'mka' || ext === 'weba' || mime.startsWith('audio/')) {
      return { kind: 'audio', subtype: ext === 'weba' ? 'webm' : 'mka' };
    }
    return { kind: 'video', subtype: ext === 'mkv' ? 'mkv' : 'webm' };
  }
  if (hasBytesAt(bytes, 0, [0x46, 0x4c, 0x56, 0x01])) return { kind: 'video', subtype: 'flv' };
  if (hasBytesAt(bytes, 0, [0x00, 0x00, 0x01, 0xba]) || hasBytesAt(bytes, 0, [0x00, 0x00, 0x01, 0xb3])) {
    return { kind: 'video', subtype: 'mpeg' };
  }

  const textPrefix = decodeUtf8TextPrefix(bytes);
  if (textPrefix) {
    const lowered = textPrefix.trimStart().toLowerCase();
    if (lowered.startsWith('<svg')) return { kind: 'image', subtype: 'svg' };
    if (lowered.startsWith('<!doctype html') || lowered.startsWith('<html')) {
      return { kind: 'text', subtype: 'html' };
    }
    if (lowered.startsWith('<?xml')) {
      return ext === 'svg' || mime === 'image/svg+xml'
        ? { kind: 'image', subtype: 'svg' }
        : { kind: 'text', subtype: 'xml' };
    }
  }

  return null;
}

export function resolveMimeFallback(mime: string): KindExpectation | null {
  if (!mime) return null;
  const direct = MIME_MAP[mime];
  if (direct) return direct;
  if (mime.startsWith('text/')) return { kind: 'text', subtype: 'txt' };
  if (mime.startsWith('audio/')) return { kind: 'audio', subtype: mime.slice(6) };
  if (mime.startsWith('video/')) return { kind: 'video', subtype: mime.slice(6) };
  return null;
}

export function doesExtensionMatch(
  ext: string,
  kind: FileKind,
  subtype: FileSubtype | undefined
): boolean {
  if (!ext) return true;
  if (subtype === 'ptlock') {
    return ext === 'locked';
  }
  const expected = EXTENSION_MAP[ext];
  if (!expected || expected.kind !== kind) return false;
  if (expected.subtype && subtype && expected.subtype !== subtype) return false;
  return true;
}
