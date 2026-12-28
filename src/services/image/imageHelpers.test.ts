import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  applyPixelAdjustmentsToBuffer,
  clamp01,
  clampQuality,
  computeCropRectPixels,
  computeOrientedDimensions,
  computeSavedPercent,
  encodeRgbaToBmpBuffer,
  extensionForMime,
  formatSupportsTransparency,
} from './imageHelpers';

test('extensionForMime, transparency, clamp, and saved percent helpers', () => {
  assert.equal(extensionForMime('image/jpeg'), 'jpg');
  assert.equal(extensionForMime('image/png'), 'png');
  assert.equal(extensionForMime('image/webp'), 'webp');
  assert.equal(extensionForMime('image/bmp'), 'bmp');

  assert.equal(formatSupportsTransparency('image/png'), true);
  assert.equal(formatSupportsTransparency('image/webp'), true);
  assert.equal(formatSupportsTransparency('image/jpeg'), false);
  assert.equal(formatSupportsTransparency('image/bmp'), false);

  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(1.4), 1);
  assert.equal(clampQuality(undefined, 0.92), 0.92);
  assert.equal(clampQuality(0.01), 0.1);
  assert.equal(clampQuality(2), 1);

  assert.equal(computeSavedPercent(1000, 250), 75);
  assert.equal(computeSavedPercent(0, 100), 0);
});

test('orientation and crop helpers handle rotation wrapping and clamping', () => {
  assert.deepEqual(computeOrientedDimensions(400, 200, -90), {
    normalizedRot: 270,
    orientedWidth: 200,
    orientedHeight: 400,
  });
  assert.deepEqual(computeOrientedDimensions(400, 200, 180), {
    normalizedRot: 180,
    orientedWidth: 400,
    orientedHeight: 200,
  });

  assert.deepEqual(
    computeCropRectPixels(100, 200, { x: 0.8, y: 0.1, width: 0.5, height: 0.25 }),
    { sx: 80, sy: 20, sw: 20, sh: 50 }
  );
});

test('applyPixelAdjustmentsToBuffer and encodeRgbaToBmpBuffer process pixels accurately', () => {
  const rgba = new Uint8ClampedArray([100, 150, 200, 255]);
  applyPixelAdjustmentsToBuffer(rgba, 100, 100, true);
  const expectedLuma = Math.round(0.2126 * 100 + 0.7152 * 150 + 0.0722 * 200);
  assert.equal(rgba[0], expectedLuma);
  assert.equal(rgba[1], expectedLuma);
  assert.equal(rgba[2], expectedLuma);
  assert.equal(rgba[3], 255);

  // 1x2 image: top row red, bottom row blue
  const pixels = new Uint8ClampedArray([
    255, 0, 0, 255,
    0, 0, 255, 255,
  ]);
  const buf = encodeRgbaToBmpBuffer(pixels, 1, 2);
  const bytes = new Uint8Array(buf);
  const view = new DataView(buf);
  assert.equal(bytes[0], 0x42);
  assert.equal(bytes[1], 0x4d);
  assert.equal(view.getInt32(18, true), 1);
  assert.equal(view.getInt32(22, true), 2);
  // Bottom row written first in BGR order -> blue pixel (255, 0, 0)
  assert.deepEqual(Array.from(bytes.slice(54, 57)), [255, 0, 0]);
  // Second row (top row, stride=4) -> red pixel (0, 0, 255)
  assert.deepEqual(Array.from(bytes.slice(58, 61)), [0, 0, 255]);
});
