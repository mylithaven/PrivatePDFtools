import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildImageFilterCss,
  clampCropHeight,
  clampCropWidth,
  clampCropX,
  clampCropY,
  computeCenteredAspectCrop,
  defaultExportFormat,
  FULL_CROP,
  getOrientedDimensions,
  getOutputCropDimensions,
  hasCustomCrop,
  isLossyExportFormat,
  normalizeRotation,
  resolveEditorTargetSizeBytes,
} from './imageEditor';

test('defaultExportFormat preserves PNG/WebP and defaults others to JPEG', () => {
  assert.equal(defaultExportFormat({ type: 'image/png' }), 'image/png');
  assert.equal(defaultExportFormat({ type: 'IMAGE/WEBP' }), 'image/webp');
  assert.equal(defaultExportFormat({ type: 'image/jpeg' }), 'image/jpeg');
  assert.equal(defaultExportFormat({ type: 'image/heic' }), 'image/jpeg');
});

test('normalizeRotation wraps negative and overflow deltas into [0, 360)', () => {
  assert.equal(normalizeRotation(0, -90), 270);
  assert.equal(normalizeRotation(270, 90), 0);
  assert.equal(normalizeRotation(180, 90), 270);
});

test('getOrientedDimensions swaps width and height on 90/270 rotations', () => {
  assert.deepEqual(getOrientedDimensions(800, 600, 0), {
    swapSides: false,
    orientedW: 800,
    orientedH: 600,
  });
  assert.deepEqual(getOrientedDimensions(800, 600, 90), {
    swapSides: true,
    orientedW: 600,
    orientedH: 800,
  });
  assert.deepEqual(getOrientedDimensions(800, 600, 180), {
    swapSides: false,
    orientedW: 800,
    orientedH: 600,
  });
});

test('computeCenteredAspectCrop centers horizontally for wide images and vertically for tall ones', () => {
  const squareFromWide = computeCenteredAspectCrop(200, 100, 1);
  assert.equal(squareFromWide.width, 0.5);
  assert.equal(squareFromWide.x, 0.25);
  assert.equal(squareFromWide.y, 0);
  assert.equal(squareFromWide.height, 1);

  const squareFromTall = computeCenteredAspectCrop(100, 200, 1);
  assert.equal(squareFromTall.height, 0.5);
  assert.equal(squareFromTall.y, 0.25);
  assert.equal(squareFromTall.x, 0);
  assert.equal(squareFromTall.width, 1);
});

test('crop clamp helpers enforce minimum span and stay inside [0, 1]', () => {
  const minW = clampCropWidth({ x: 0.9, y: 0, width: 0.1, height: 1 }, 5);
  assert.equal(minW.width, 0.15);
  assert.ok(Math.abs(minW.x - 0.85) < 1e-9);

  const maxH = clampCropHeight({ x: 0, y: 0.4, width: 1, height: 0.5 }, 120);
  assert.equal(maxH.height, 1);
  assert.equal(maxH.y, 0);

  const shiftedX = clampCropX({ x: 0, y: 0, width: 0.6, height: 1 }, 80);
  assert.ok(Math.abs(shiftedX.x - 0.4) < 1e-9);

  const shiftedY = clampCropY({ x: 0, y: 0.2, width: 1, height: 0.7 }, -10);
  assert.equal(shiftedY.y, 0);
});

test('filter CSS, output crop dimensions, and hasCustomCrop match expected values', () => {
  assert.equal(buildImageFilterCss(110, 95, false), 'brightness(110%) contrast(95%)');
  assert.equal(buildImageFilterCss(100, 100, true), 'brightness(100%) contrast(100%) grayscale(100%)');

  assert.deepEqual(
    getOutputCropDimensions({ x: 0.25, y: 0, width: 0.5, height: 0.5 }, 1000, 800),
    { width: 500, height: 400 }
  );

  assert.equal(hasCustomCrop(FULL_CROP), false);
  assert.equal(hasCustomCrop({ x: 0.1, y: 0, width: 0.9, height: 1 }), true);
});

test('isLossyExportFormat and resolveEditorTargetSizeBytes only apply target size to JPG/WebP', () => {
  assert.equal(isLossyExportFormat('image/jpeg'), true);
  assert.equal(isLossyExportFormat('image/webp'), true);
  assert.equal(isLossyExportFormat('image/png'), false);

  assert.equal(resolveEditorTargetSizeBytes('image/jpeg', 'target', '200', 'kb'), 200 * 1024);
  assert.equal(resolveEditorTargetSizeBytes('image/webp', 'target', '1.5', 'mb'), 1.5 * 1024 * 1024);
  assert.equal(resolveEditorTargetSizeBytes('image/png', 'target', '200', 'kb'), undefined);
  assert.equal(resolveEditorTargetSizeBytes('image/jpeg', 'quality', '200', 'kb'), undefined);
  assert.equal(resolveEditorTargetSizeBytes('image/jpeg', 'target', '0', 'kb'), undefined);
  assert.equal(resolveEditorTargetSizeBytes('image/webp', 'target', 'abc', 'mb'), undefined);
});
