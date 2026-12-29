import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BASE64_ZIP_NAME,
  buildBatchBase64FileNames,
} from './base64BatchHelpers.ts';

test('buildBatchBase64FileNames appends .b64.txt and deduplicates collisions case-insensitively', () => {
  assert.equal(BASE64_ZIP_NAME, 'base64-encoded.zip');

  const names = buildBatchBase64FileNames([
    'photo.png',
    'photo.png',
    'PHOTO.PNG',
    'report.pdf',
  ]);

  assert.deepEqual(names, [
    'photo.png.b64.txt',
    'photo.png.b64-2.txt',
    'PHOTO.PNG.b64-3.txt',
    'report.pdf.b64.txt',
  ]);
});

test('buildBatchBase64FileNames sanitizes invalid filename characters and handles empty names', () => {
  const names = buildBatchBase64FileNames(['', '   ', 'a:b*c?.txt']);
  assert.deepEqual(names, [
    'encoded.b64.txt',
    'encoded.b64-2.txt',
    'abc.txt.b64.txt',
  ]);
});
