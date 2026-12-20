import { ToolkitError, normalizeError } from '../lib/errors';

export interface ImageMetadataEntry {
  label: string;
  value: string;
  category: 'Camera' | 'Capture' | 'Location' | 'File' | 'Other';
}

export interface ImageMetadataReport {
  format: string;
  width: number;
  height: number;
  fileSize: number;
  lastModified: string | null;
  hasExif: boolean;
  hasGps: boolean;
  hasOtherMetadata: boolean;
  metadataChunks: string[];
  entries: ImageMetadataEntry[];
}

export type StripMetadataFormat = 'image/jpeg' | 'image/png' | 'image/webp';

export interface StripMetadataResult {
  name: string;
  blob: Blob;
  originalSize: number;
  newSize: number;
  width: number;
  height: number;
  remainingReport: ImageMetadataReport;
}

const ORIENTATION_LABELS: Record<number, string> = {
  1: 'Normal (1)',
  2: 'Flipped horizontal (2)',
  3: 'Rotated 180° (3)',
  4: 'Flipped vertical (4)',
  5: 'Transposed (5)',
  6: 'Rotated 90° CW (6)',
  7: 'Transversed (7)',
  8: 'Rotated 90° CCW (8)',
};

const COLOR_SPACE_LABELS: Record<number, string> = {
  1: 'sRGB',
  65535: 'Uncalibrated',
};

function readAscii(bytes: Uint8Array, offset: number, length: number): string {
  let out = '';
  const end = Math.min(bytes.length, offset + length);
  for (let i = offset; i < end; i++) {
    const code = bytes[i];
    if (code === 0) break;
    if (code >= 32 && code <= 126) {
      out += String.fromCharCode(code);
    }
  }
  return out.trim();
}

function formatExifDate(raw: string): string {
  const m = raw.match(/^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2}):(\d{2})/);
  if (!m) return raw;
  const [, y, mo, d, hh, mm, ss] = m;
  return `${y}-${mo}-${d} ${hh}:${mm}:${ss}`;
}

function readTiffValue(
  view: DataView,
  bytes: Uint8Array,
  tiffStart: number,
  tiffEnd: number,
  entryOffset: number,
  littleEndian: boolean
): unknown {
  if (entryOffset + 12 > tiffEnd) return null;
  const type = view.getUint16(entryOffset + 2, littleEndian);
  const count = view.getUint32(entryOffset + 4, littleEndian);

  const typeSizes: Record<number, number> = {
    1: 1, // BYTE
    2: 1, // ASCII
    3: 2, // SHORT
    4: 4, // LONG
    5: 8, // RATIONAL
    7: 1, // UNDEFINED
    9: 4, // SLONG
    10: 8, // SRATIONAL
  };

  const size = typeSizes[type];
  if (!size || count === 0) return null;

  const totalBytes = size * count;
  const valueOffset =
    totalBytes <= 4
      ? entryOffset + 8
      : tiffStart + view.getUint32(entryOffset + 8, littleEndian);

  if (valueOffset < tiffStart || valueOffset + totalBytes > tiffEnd) return null;

  if (type === 2) {
    return readAscii(bytes, valueOffset, count);
  }
  if (type === 3) {
    if (count === 1) return view.getUint16(valueOffset, littleEndian);
    const arr: number[] = [];
    for (let i = 0; i < Math.min(count, 4); i++) {
      arr.push(view.getUint16(valueOffset + i * 2, littleEndian));
    }
    return arr;
  }
  if (type === 4) {
    return view.getUint32(valueOffset, littleEndian);
  }
  if (type === 9) {
    return view.getInt32(valueOffset, littleEndian);
  }
  if (type === 5) {
    const readRational = (pos: number): number | null => {
      const num = view.getUint32(pos, littleEndian);
      const den = view.getUint32(pos + 4, littleEndian);
      return den === 0 ? null : num / den;
    };
    if (count === 1) return readRational(valueOffset);
    const arr: number[] = [];
    for (let i = 0; i < Math.min(count, 4); i++) {
      const v = readRational(valueOffset + i * 8);
      if (v === null) return null;
      arr.push(v);
    }
    return arr;
  }
  if (type === 10) {
    const num = view.getInt32(valueOffset, littleEndian);
    const den = view.getInt32(valueOffset + 4, littleEndian);
    return den === 0 ? null : num / den;
  }
  if (type === 1) {
    return bytes[valueOffset];
  }

  return null;
}

function readIfdTags(
  view: DataView,
  bytes: Uint8Array,
  tiffStart: number,
  tiffEnd: number,
  ifdRelativeOffset: number,
  littleEndian: boolean
): Map<number, unknown> {
  const map = new Map<number, unknown>();
  const ifdStart = tiffStart + ifdRelativeOffset;
  if (ifdStart < tiffStart || ifdStart + 2 > tiffEnd) return map;

  const entryCount = view.getUint16(ifdStart, littleEndian);
  for (let i = 0; i < entryCount && i < 256; i++) {
    const entryOffset = ifdStart + 2 + i * 12;
    if (entryOffset + 12 > tiffEnd) break;
    const tag = view.getUint16(entryOffset, littleEndian);
    const val = readTiffValue(view, bytes, tiffStart, tiffEnd, entryOffset, littleEndian);
    if (val !== null && val !== '') {
      map.set(tag, val);
    }
  }
  return map;
}

function dmsToDecimal(dms: unknown, ref: unknown): number | null {
  if (!Array.isArray(dms) || dms.length < 3) return null;
  const [deg, min, sec] = dms as number[];
  if (![deg, min, sec].every((v) => typeof v === 'number' && Number.isFinite(v))) return null;
  let dec = deg + min / 60 + sec / 3600;
  if (ref === 'S' || ref === 'W') dec = -dec;
  return dec;
}

function formatExposure(val: unknown): string | null {
  if (typeof val !== 'number' || !Number.isFinite(val) || val <= 0) return null;
  if (val >= 1) return `${Number(val.toFixed(2))} s`;
  const denom = Math.round(1 / val);
  return denom > 0 ? `1/${denom} s` : `${val} s`;
}

function parseTiffExif(
  bytes: Uint8Array,
  tiffStart: number,
  tiffLength: number
): { entries: ImageMetadataEntry[]; hasExif: boolean; hasGps: boolean } {
  const entries: ImageMetadataEntry[] = [];
  const tiffEnd = Math.min(bytes.length, tiffStart + tiffLength);
  if (tiffEnd - tiffStart < 8) {
    return { entries, hasExif: false, hasGps: false };
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const byteOrder = readAscii(bytes, tiffStart, 2);
  if (byteOrder !== 'II' && byteOrder !== 'MM') {
    return { entries, hasExif: false, hasGps: false };
  }
  const littleEndian = byteOrder === 'II';
  const magic = view.getUint16(tiffStart + 2, littleEndian);
  if (magic !== 42) {
    return { entries, hasExif: false, hasGps: false };
  }

  const firstIfdOffset = view.getUint32(tiffStart + 4, littleEndian);
  const ifd0 = readIfdTags(view, bytes, tiffStart, tiffEnd, firstIfdOffset, littleEndian);

  const pushStr = (label: string, val: unknown, category: ImageMetadataEntry['category']) => {
    if (typeof val === 'string' && val.trim()) {
      entries.push({ label, value: val.trim(), category });
    }
  };

  pushStr('Camera make', ifd0.get(0x010f), 'Camera');
  pushStr('Camera model', ifd0.get(0x0110), 'Camera');
  pushStr('Software', ifd0.get(0x0131), 'Camera');
  pushStr('Artist', ifd0.get(0x013b), 'Other');
  pushStr('Copyright', ifd0.get(0x8298), 'Other');
  pushStr('Description', ifd0.get(0x010e), 'Other');

  const orientation = ifd0.get(0x0112);
  if (typeof orientation === 'number' && ORIENTATION_LABELS[orientation]) {
    entries.push({ label: 'Orientation', value: ORIENTATION_LABELS[orientation], category: 'Camera' });
  }

  const modDate = ifd0.get(0x0132);
  if (typeof modDate === 'string' && modDate.trim()) {
    entries.push({ label: 'Date modified', value: formatExifDate(modDate), category: 'Capture' });
  }

  // Exif SubIFD
  const exifOffset = ifd0.get(0x8769);
  if (typeof exifOffset === 'number') {
    const exifIfd = readIfdTags(view, bytes, tiffStart, tiffEnd, exifOffset, littleEndian);

    const dateOrig = exifIfd.get(0x9003);
    if (typeof dateOrig === 'string' && dateOrig.trim()) {
      entries.push({ label: 'Date taken', value: formatExifDate(dateOrig), category: 'Capture' });
    }
    const dateDig = exifIfd.get(0x9004);
    if (typeof dateDig === 'string' && dateDig.trim() && dateDig !== dateOrig) {
      entries.push({ label: 'Date digitized', value: formatExifDate(dateDig), category: 'Capture' });
    }

    pushStr('Lens make', exifIfd.get(0xa433), 'Camera');
    pushStr('Lens model', exifIfd.get(0xa434), 'Camera');

    const exposure = formatExposure(exifIfd.get(0x829a));
    if (exposure) entries.push({ label: 'Exposure', value: exposure, category: 'Capture' });

    const fNumber = exifIfd.get(0x829d);
    if (typeof fNumber === 'number' && Number.isFinite(fNumber)) {
      entries.push({ label: 'Aperture', value: `f/${Number(fNumber.toFixed(1))}`, category: 'Capture' });
    }

    const iso = exifIfd.get(0x8827);
    if (typeof iso === 'number' || (Array.isArray(iso) && typeof iso[0] === 'number')) {
      const isoVal = Array.isArray(iso) ? iso[0] : iso;
      entries.push({ label: 'ISO', value: String(isoVal), category: 'Capture' });
    }

    const focal = exifIfd.get(0x920a);
    if (typeof focal === 'number' && Number.isFinite(focal)) {
      entries.push({ label: 'Focal length', value: `${Number(focal.toFixed(1))} mm`, category: 'Capture' });
    }

    const bias = exifIfd.get(0x9204);
    if (typeof bias === 'number' && Number.isFinite(bias)) {
      const sign = bias > 0 ? '+' : '';
      entries.push({ label: 'Exposure bias', value: `${sign}${Number(bias.toFixed(2))} EV`, category: 'Capture' });
    }

    const flash = exifIfd.get(0x9209);
    if (typeof flash === 'number') {
      entries.push({
        label: 'Flash',
        value: (flash & 1) === 1 ? 'Fired' : 'Did not fire',
        category: 'Capture',
      });
    }

    const colorSpace = exifIfd.get(0xa001);
    if (typeof colorSpace === 'number' && COLOR_SPACE_LABELS[colorSpace]) {
      entries.push({ label: 'Color space', value: COLOR_SPACE_LABELS[colorSpace], category: 'Other' });
    }
  }

  // GPS SubIFD
  let hasGps = false;
  const gpsOffset = ifd0.get(0x8825);
  if (typeof gpsOffset === 'number') {
    const gpsIfd = readIfdTags(view, bytes, tiffStart, tiffEnd, gpsOffset, littleEndian);
    const lat = dmsToDecimal(gpsIfd.get(0x0002), gpsIfd.get(0x0001));
    const lon = dmsToDecimal(gpsIfd.get(0x0004), gpsIfd.get(0x0003));
    if (lat !== null && lon !== null) {
      hasGps = true;
      entries.push({
        label: 'GPS coordinates',
        value: `${lat.toFixed(5)}, ${lon.toFixed(5)}`,
        category: 'Location',
      });
    }
    const alt = gpsIfd.get(0x0006);
    if (typeof alt === 'number' && Number.isFinite(alt)) {
      hasGps = true;
      const ref = gpsIfd.get(0x0005);
      const signed = ref === 1 ? -alt : alt;
      entries.push({
        label: 'GPS altitude',
        value: `${Number(signed.toFixed(1))} m`,
        category: 'Location',
      });
    }
  }

  return { entries, hasExif: entries.length > 0 || ifd0.size > 0, hasGps };
}

function parseJpegMetadata(bytes: Uint8Array): {
  entries: ImageMetadataEntry[];
  hasExif: boolean;
  hasGps: boolean;
  chunks: string[];
} {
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

function parsePngMetadata(bytes: Uint8Array): {
  entries: ImageMetadataEntry[];
  hasExif: boolean;
  hasGps: boolean;
  chunks: string[];
} {
  const entries: ImageMetadataEntry[] = [];
  const chunks: string[] = [];
  let hasExif = false;
  let hasGps = false;

  if (bytes.length < 8 || bytes[0] !== 0x89 || bytes[1] !== 0x50 || bytes[2] !== 0x4e || bytes[3] !== 0x47) {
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

function parseWebpMetadata(bytes: Uint8Array): {
  entries: ImageMetadataEntry[];
  hasExif: boolean;
  hasGps: boolean;
  chunks: string[];
} {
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

async function readImageDimensionsFromBlob(blob: Blob): Promise<{ width: number; height: number }> {
  const url = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new ToolkitError('UNSUPPORTED_FORMAT', 'Could not read image dimensions.'));
      el.src = url;
    });
    return { width: img.naturalWidth, height: img.naturalHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function readImageMetadata(file: File | Blob, filename?: string): Promise<ImageMetadataReport> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This image file appears to be empty.');
  }

  const [buffer, dimensions] = await Promise.all([
    file.arrayBuffer(),
    readImageDimensionsFromBlob(file),
  ]);
  const bytes = new Uint8Array(buffer);
  const mime = (file.type || '').toLowerCase();
  const ext = (filename ?? (file instanceof File ? file.name : '')).split('.').pop()?.toLowerCase() ?? '';

  let parsed = {
    entries: [] as ImageMetadataEntry[],
    hasExif: false,
    hasGps: false,
    chunks: [] as string[],
  };

  if (mime === 'image/jpeg' || mime === 'image/jpg' || ext === 'jpg' || ext === 'jpeg' || (bytes[0] === 0xff && bytes[1] === 0xd8)) {
    parsed = parseJpegMetadata(bytes);
  } else if (mime === 'image/png' || ext === 'png' || (bytes[0] === 0x89 && bytes[1] === 0x50)) {
    parsed = parsePngMetadata(bytes);
  } else if (mime === 'image/webp' || ext === 'webp' || readAscii(bytes, 8, 4) === 'WEBP') {
    parsed = parseWebpMetadata(bytes);
  }

  const lastModified =
    file instanceof File && file.lastModified
      ? new Date(file.lastModified).toLocaleString(undefined, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      : null;

  return {
    format: mime || (ext ? `image/${ext}` : 'unknown'),
    width: dimensions.width,
    height: dimensions.height,
    fileSize: file.size,
    lastModified,
    hasExif: parsed.hasExif,
    hasGps: parsed.hasGps,
    hasOtherMetadata: parsed.chunks.length > 0 && !parsed.hasExif,
    metadataChunks: parsed.chunks,
    entries: parsed.entries,
  };
}

function getBaseName(filename: string): string {
  const dot = filename.lastIndexOf('.');
  return (dot > 0 ? filename.slice(0, dot) : filename).trim() || 'image';
}

export async function stripImageMetadata(
  file: File,
  options: { format: StripMetadataFormat; quality?: number }
): Promise<StripMetadataResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This image file appears to be empty.');
  }

  const objectUrl = URL.createObjectURL(file);
  const canvas = document.createElement('canvas');

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new ToolkitError('UNSUPPORTED_FORMAT', `Could not read "${file.name}".`));
      el.src = objectUrl;
    });

    const width = img.naturalWidth;
    const height = img.naturalHeight;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to re-encode this image.');
    }

    if (options.format === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
    }

    ctx.drawImage(img, 0, 0, width, height);

    const quality =
      options.format === 'image/png'
        ? undefined
        : Math.max(0.1, Math.min(1, options.quality ?? 0.92));

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) =>
          b
            ? resolve(b)
            : reject(new ToolkitError('UNSUPPORTED_FORMAT', 'Could not re-encode this image.')),
        options.format,
        quality
      );
    });

    if (options.format === 'image/webp' && blob.type !== 'image/webp') {
      throw new ToolkitError(
        'UNSUPPORTED_FORMAT',
        'WebP encoding is not supported in this browser. Try JPG or PNG.'
      );
    }

    const ext = options.format === 'image/png' ? 'png' : options.format === 'image/webp' ? 'webp' : 'jpg';
    const name = `${getBaseName(file.name)}-clean.${ext}`;
    const remainingReport = await readImageMetadata(blob, name);

    return {
      name,
      blob,
      originalSize: file.size,
      newSize: blob.size,
      width,
      height,
      remainingReport,
    };
  } catch (err) {
    throw normalizeError(err);
  } finally {
    canvas.width = 0;
    canvas.height = 0;
    URL.revokeObjectURL(objectUrl);
  }
}
