import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_CROP,
  MIN_SPAN,
  PRESETS,
  applyCropDrag,
  computePixelCropRect,
  pointerDeltaToNormalized,
} from './cropBoxGeometry';

function assertClose(actual: number, expected: number, epsilon = 1e-9) {
  assert.ok(
    Math.abs(actual - expected) <= epsilon,
    `expected ${actual} to be within ${epsilon} of ${expected}`
  );
}

test('DEFAULT_CROP and PRESETS stay within [0, 1] with valid spans', () => {
  assert.ok(DEFAULT_CROP.left >= 0 && DEFAULT_CROP.right <= 1);
  assert.ok(DEFAULT_CROP.top >= 0 && DEFAULT_CROP.bottom <= 1);
  assert.ok(DEFAULT_CROP.right - DEFAULT_CROP.left >= MIN_SPAN);
  assert.ok(DEFAULT_CROP.bottom - DEFAULT_CROP.top >= MIN_SPAN);

  for (const preset of PRESETS) {
    assert.ok(preset.box.left >= 0 && preset.box.right <= 1);
    assert.ok(preset.box.top >= 0 && preset.box.bottom <= 1);
    assert.ok(preset.box.right - preset.box.left >= MIN_SPAN);
    assert.ok(preset.box.bottom - preset.box.top >= MIN_SPAN);
  }
});

test('applyCropDrag move shifts box and clamps to stage edges preserving size', () => {
  const origin = { left: 0.2, top: 0.25, right: 0.7, bottom: 0.75 };
  const shifted = applyCropDrag(origin, 'move', 0.1, -0.05);
  assertClose(shifted.left, 0.3);
  assertClose(shifted.top, 0.2);
  assertClose(shifted.right, 0.8);
  assertClose(shifted.bottom, 0.7);

  const clampedTopLeft = applyCropDrag(origin, 'move', -0.5, -0.5);
  assertClose(clampedTopLeft.left, 0);
  assertClose(clampedTopLeft.top, 0);
  assertClose(clampedTopLeft.right, 0.5);
  assertClose(clampedTopLeft.bottom, 0.5);

  const clampedBottomRight = applyCropDrag(origin, 'move', 0.8, 0.8);
  assertClose(clampedBottomRight.left, 0.5);
  assertClose(clampedBottomRight.top, 0.5);
  assertClose(clampedBottomRight.right, 1);
  assertClose(clampedBottomRight.bottom, 1);
});

test('applyCropDrag edge and corner handles enforce outer bounds and MIN_SPAN', () => {
  const origin = { left: 0.2, top: 0.2, right: 0.8, bottom: 0.8 };

  const shrinkWest = applyCropDrag(origin, 'w', 0.9, 0);
  assertClose(shrinkWest.left, origin.right - MIN_SPAN);
  assertClose(shrinkWest.right, origin.right);

  const expandWest = applyCropDrag(origin, 'w', -0.5, 0);
  assertClose(expandWest.left, 0);

  const shrinkEast = applyCropDrag(origin, 'e', -0.9, 0);
  assertClose(shrinkEast.right, origin.left + MIN_SPAN);

  const expandNorthEast = applyCropDrag(origin, 'ne', 0.5, -0.5);
  assertClose(expandNorthEast.top, 0);
  assertClose(expandNorthEast.right, 1);
  assertClose(expandNorthEast.left, origin.left);
  assertClose(expandNorthEast.bottom, origin.bottom);

  const shrinkSouthWest = applyCropDrag(origin, 'sw', 0.9, -0.9);
  assertClose(shrinkSouthWest.left, origin.right - MIN_SPAN);
  assertClose(shrinkSouthWest.bottom, origin.top + MIN_SPAN);
});

test('pointerDeltaToNormalized and computePixelCropRect scale coordinates safely', () => {
  const delta = pointerDeltaToNormalized(100, 50, 150, 75, 200, 100);
  assertClose(delta.dx, 0.25);
  assertClose(delta.dy, 0.25);

  const zeroGuard = pointerDeltaToNormalized(0, 0, 10, 20, 0, -5);
  assert.deepEqual(zeroGuard, { dx: 10, dy: 20 });

  const pixels = computePixelCropRect({ left: 0.1, top: 0.2, right: 0.9, bottom: 0.7 }, 1000, 500);
  assert.deepEqual(pixels, { sx: 100, sy: 100, sw: 800, sh: 250 });

  const minPixels = computePixelCropRect({ left: 0.5, top: 0.5, right: 0.5, bottom: 0.5 }, 100, 100);
  assert.deepEqual(minPixels, { sx: 50, sy: 50, sw: 1, sh: 1 });
});
