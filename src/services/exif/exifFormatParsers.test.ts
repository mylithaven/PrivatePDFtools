import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseImageMetadataBytes, parseJpegMetadata, parsePngMetadata, parseWebpMetadata } from './exifFormatParsers';
import { dmsToDecimal, formatExifDate, formatExposure, readAscii } from './exifTiffParser';

function asciiBytes(text: string): number[] {
  return Array.from(text, (ch) => ch.charCodeAt(0));
}

test('exifTiffParser scalar helpers format dates, GPS DMS, exposure, and ASCII', () => {
  assert.equal(formatExifDate('2026:03:15 14:22:09'), '2026-03-15 14:22:09');
  assert.equal(formatExifDate('invalid'), 'invalid');

  assert.equal(dmsToDecimal([12, 30, 0], 'S'), -12.5);
  assert.equal(dmsToDecimal([77, 15, 0], 'E'), 77.25);
  assert.equal(dmsToDecimal([12, 30], 'N'), null);

  assert.equal(formatExposure(2), '2 s');
  assert.equal(formatExposure(0.004), '1/250 s');
  assert.equal(formatExposure(0), null);

  assert.equal(readAscii(new Uint8Array([...asciiBytes('Canon'), 0, ...asciiBytes('Extra')]), 0, 10), 'Canon');
});

test('parseJpegMetadata extracts COM segment and detects unknown/empty buffers safely', () => {
  const comment = asciiBytes('Hello');
  const segLen = comment.length + 2;
  const jpeg = new Uint8Array([
    0xff, 0xd8,
    0xff, 0xfe,
    (segLen >> 8) & 0xff, segLen & 0xff,
    ...comment,
    0xff, 0xd9,
  ]);
  const result = parseJpegMetadata(jpeg);
  assert.deepEqual(result.chunks, ['Comment (COM)']);
  assert.deepEqual(result.entries, [{ label: 'Comment', value: 'Hello', category: 'Other' }]);
  assert.equal(result.hasExif, false);

  assert.deepEqual(parseImageMetadataBytes(new Uint8Array([1, 2, 3]), '', ''), {
    entries: [],
    hasExif: false,
    hasGps: false,
    chunks: [],
  });
});

test('parsePngMetadata and parseWebpMetadata read text and XMP chunks', () => {
  const textPayload = [...asciiBytes('Author'), 0, ...asciiBytes('Alice')];
  const pngLen = textPayload.length;
  const png = new Uint8Array([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
    (pngLen >>> 24) & 0xff, (pngLen >>> 16) & 0xff, (pngLen >>> 8) & 0xff, pngLen & 0xff,
    ...asciiBytes('tEXt'),
    ...textPayload,
    0, 0, 0, 0,
    0, 0, 0, 0, ...asciiBytes('IEND'), 0, 0, 0, 0,
  ]);
  const pngResult = parsePngMetadata(png);
  assert.deepEqual(pngResult.chunks, ['Text (tEXt)']);
  assert.deepEqual(pngResult.entries, [{ label: 'Author', value: 'Alice', category: 'Other' }]);

  // Minimal little-endian TIFF with 1 IFD0 entry: Make (0x010f) = "Acme\0"
  const tiff = [
    0x49, 0x49, // 'II'
    0x2a, 0x00, // magic 42
    0x08, 0x00, 0x00, 0x00, // IFD0 offset = 8
    0x01, 0x00, // 1 entry
    0x0f, 0x01, // tag 0x010f (Make)
    0x02, 0x00, // type ASCII
    0x05, 0x00, 0x00, 0x00, // count 5
    0x1a, 0x00, 0x00, 0x00, // value offset = 26
    0x00, 0x00, 0x00, 0x00, // next IFD = 0
    ...asciiBytes('Acme'), 0,
  ];
  const exifPayload = [...asciiBytes('Exif'), 0, 0, ...tiff];
  const exifSize = exifPayload.length;
  const padded = exifSize % 2 === 1 ? [0] : [];
  const riffSize = 4 + 8 + exifSize + padded.length;
  const webp = new Uint8Array([
    ...asciiBytes('RIFF'),
    riffSize & 0xff, (riffSize >>> 8) & 0xff, (riffSize >>> 16) & 0xff, (riffSize >>> 24) & 0xff,
    ...asciiBytes('WEBP'),
    ...asciiBytes('EXIF'),
    exifSize & 0xff, (exifSize >>> 8) & 0xff, (exifSize >>> 16) & 0xff, (exifSize >>> 24) & 0xff,
    ...exifPayload,
    ...padded,
  ]);
  const webpResult = parseWebpMetadata(webp);
  assert.deepEqual(webpResult.chunks, ['EXIF']);
  assert.equal(webpResult.hasExif, true);
  assert.deepEqual(webpResult.entries, [{ label: 'Camera make', value: 'Acme', category: 'Camera' }]);
});
