import type { ImageMetadataEntry } from './exifTypes';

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

export function readAscii(bytes: Uint8Array, offset: number, length: number): string {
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

export function formatExifDate(raw: string): string {
  const m = raw.match(/^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2}):(\d{2})/);
  if (!m) return raw;
  const [, y, mo, d, hh, mm, ss] = m;
  return `${y}-${mo}-${d} ${hh}:${mm}:${ss}`;
}

export function dmsToDecimal(dms: unknown, ref: unknown): number | null {
  if (!Array.isArray(dms) || dms.length < 3) return null;
  const [deg, min, sec] = dms as number[];
  if (![deg, min, sec].every((v) => typeof v === 'number' && Number.isFinite(v))) return null;
  let dec = deg + min / 60 + sec / 3600;
  if (ref === 'S' || ref === 'W') dec = -dec;
  return dec;
}

export function formatExposure(val: unknown): string | null {
  if (typeof val !== 'number' || !Number.isFinite(val) || val <= 0) return null;
  if (val >= 1) return `${Number(val.toFixed(2))} s`;
  const denom = Math.round(1 / val);
  return denom > 0 ? `1/${denom} s` : `${val} s`;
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

export function parseTiffExif(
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
