import assert from 'node:assert/strict';
import test from 'node:test';
import { MAX_PREVIEW_DIM, MIN_BOX_FRAC } from './constants';
import {
  clientPointToStageFrac,
  computePreviewDimensions,
  describeRegionAriaLabel,
  draftBoxToRect,
  finalizeDraftRegion,
  hasSignificantMove,
  moveBlurRegion,
  pointerDeltaToStageFrac,
} from './regionGeometry';

function assertClose(actual: number, expected: number, epsilon = 1e-9) {
  assert.ok(
    Math.abs(actual - expected) <= epsilon,
    `expected ${actual} to be within ${epsilon} of ${expected}`
  );
}

test('clientPointToStageFrac clamps stage points and guards zero-sized rects', () => {
  const inside = clientPointToStageFrac(150, 80, 100, 30, 200, 100);
  assertClose(inside.x, 0.25);
  assertClose(inside.y, 0.5);

  const clamped = clientPointToStageFrac(50, 250, 100, 30, 200, 100);
  assert.deepEqual(clamped, { x: 0, y: 1 });

  assert.deepEqual(clientPointToStageFrac(10, 10, 0, 0, 0, 100), { x: 0, y: 0 });
});

test('draftBoxToRect and finalizeDraftRegion handle reverse drags and MIN_BOX_FRAC', () => {
  const draft = { startX: 0.7, startY: 0.6, currentX: 0.2, currentY: 0.1 };
  const rect = draftBoxToRect(draft);
  assertClose(rect.x, 0.2);
  assertClose(rect.y, 0.1);
  assertClose(rect.width, 0.5);
  assertClose(rect.height, 0.5);

  const region = finalizeDraftRegion(draft, 'pixelate', 24, 'reg-1');
  assert.ok(region);
  assert.equal(region.id, 'reg-1');
  assert.equal(region.mode, 'pixelate');
  assert.equal(region.strength, 24);
  assertClose(region.width, 0.5);

  const tiny = {
    startX: 0.3,
    startY: 0.3,
    currentX: 0.3 + MIN_BOX_FRAC * 0.5,
    currentY: 0.3 + MIN_BOX_FRAC * 3,
  };
  assert.equal(finalizeDraftRegion(tiny, 'blur', 18, 'tiny'), null);
});

test('moveBlurRegion clamps within stage bounds and pointerDeltaToStageFrac detects moves', () => {
  const region = {
    id: 'r1',
    x: 0.2,
    y: 0.25,
    width: 0.3,
    height: 0.2,
    mode: 'blur' as const,
    strength: 18,
  };

  const shifted = moveBlurRegion(region, region.x, region.y, 0.1, -0.05);
  assertClose(shifted.x, 0.3);
  assertClose(shifted.y, 0.2);

  const clampedTopLeft = moveBlurRegion(region, region.x, region.y, -0.9, -0.9);
  assertClose(clampedTopLeft.x, 0);
  assertClose(clampedTopLeft.y, 0);

  const clampedBottomRight = moveBlurRegion(region, region.x, region.y, 0.9, 0.9);
  assertClose(clampedBottomRight.x, 0.7);
  assertClose(clampedBottomRight.y, 0.8);

  assert.equal(pointerDeltaToStageFrac(0, 0, 10, 10, 0, 100), null);
  const delta = pointerDeltaToStageFrac(100, 100, 150, 125, 200, 100);
  assert.ok(delta);
  assertClose(delta.dx, 0.25);
  assertClose(delta.dy, 0.25);

  assert.equal(hasSignificantMove(0.001, 0.001), false);
  assert.equal(hasSignificantMove(0.003, 0), true);
});

test('computePreviewDimensions scales oversized images and describeRegionAriaLabel matches modes', () => {
  assert.deepEqual(computePreviewDimensions(800, 600), { width: 800, height: 600 });

  const scaled = computePreviewDimensions(2200, 1100);
  assert.deepEqual(scaled, { width: MAX_PREVIEW_DIM, height: MAX_PREVIEW_DIM / 2 });

  const base = { id: 'x', x: 0, y: 0, width: 0.2, height: 0.2, strength: 10 };
  assert.equal(describeRegionAriaLabel({ ...base, mode: 'blur' }), 'Blurred region. Drag to move.');
  assert.equal(
    describeRegionAriaLabel({ ...base, mode: 'pixelate' }),
    'Pixelated region. Drag to move.'
  );
  assert.equal(
    describeRegionAriaLabel({ ...base, mode: 'black' }),
    'Solid black region. Drag to move.'
  );
});
