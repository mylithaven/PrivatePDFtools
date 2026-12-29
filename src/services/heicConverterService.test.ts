import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildConvertedFilename,
  clampJpegQuality,
  detectInputKind,
  getOutputExtension,
} from './heicConverterService';

test('detectInputKind recognizes HEIC, HEIF, AVIF, SVG by extension or MIME type', () => {
  assert.equal(detectInputKind({ name: 'IMG_1024.HEIC' }), 'heic');
  assert.equal(detectInputKind({ name: 'photo.heif' }), 'heic');
  assert.equal(detectInputKind({ name: 'upload.bin', type: 'image/heic' }), 'heic');
  assert.equal(detectInputKind({ name: 'upload.bin', type: 'image/heif-sequence' }), 'heic');
  assert.equal(detectInputKind({ name: 'banner.avif' }), 'avif');
  assert.equal(detectInputKind({ name: 'upload.bin', type: 'image/avif' }), 'avif');
  assert.equal(detectInputKind({ name: 'logo.svg' }), 'svg');
  assert.equal(detectInputKind({ name: 'upload.bin', type: 'image/svg+xml' }), 'svg');
  assert.equal(detectInputKind({ name: 'photo.png', type: 'image/png' }), 'other');
});

test('buildConvertedFilename and getOutputExtension produce clean jpg/png/webp filenames', () => {
  assert.equal(getOutputExtension('image/jpeg'), 'jpg');
  assert.equal(getOutputExtension('image/png'), 'png');
  assert.equal(getOutputExtension('image/webp'), 'webp');
  assert.equal(buildConvertedFilename('IMG_0042.HEIC', 'image/jpeg'), 'IMG_0042.jpg');
  assert.equal(buildConvertedFilename('vector.logo.svg', 'image/png'), 'vector.logo.png');
  assert.equal(buildConvertedFilename('photo.avif', 'image/webp'), 'photo.webp');
});

test('clampJpegQuality bounds invalid or out-of-range values safely', () => {
  assert.equal(clampJpegQuality(0.85), 0.85);
  assert.equal(clampJpegQuality(0), 0.1);
  assert.equal(clampJpegQuality(2), 1);
  assert.equal(clampJpegQuality(Number.NaN), 0.9);
});
