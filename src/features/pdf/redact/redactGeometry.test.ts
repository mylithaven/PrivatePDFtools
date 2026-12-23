import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DPI_OPTIONS,
  MIN_BOX_FRAC,
  clientPointToStageFrac,
  draftBoxToRect,
  finalizeDraftBox,
  moveRedactionBox,
  pointerDeltaToStageFrac,
  summarizeRedactedPages,
} from './redactGeometry';

function assertClose(actual: number, expected: number, epsilon = 1e-9) {
  assert.ok(
    Math.abs(actual - expected) <= epsilon,
    `expected ${actual} to be within ${epsilon} of ${expected}`
  );
}

test('clientPointToStageFrac clamps stage coordinates within [0, 1]', () => {
  const inside = clientPointToStageFrac(150, 75, 100, 50, 200, 100);
  assertClose(inside.x, 0.25);
  assertClose(inside.y, 0.25);

  const outside = clientPointToStageFrac(50, 250, 100, 50, 200, 100);
  assert.deepEqual(outside, { x: 0, y: 1 });
});

test('draftBoxToRect and finalizeDraftBox handle reverse drags and MIN_BOX_FRAC', () => {
  const reverseDraft = { startX: 0.6, startY: 0.5, currentX: 0.2, currentY: 0.1 };
  const rect = draftBoxToRect(reverseDraft);
  assertClose(rect.x, 0.2);
  assertClose(rect.y, 0.1);
  assertClose(rect.width, 0.4);
  assertClose(rect.height, 0.4);

  const finalized = finalizeDraftBox(reverseDraft, 3, 'box-1');
  assert.ok(finalized);
  assert.equal(finalized.id, 'box-1');
  assert.equal(finalized.pageNumber, 3);
  assertClose(finalized.width, 0.4);

  const tinyDraft = {
    startX: 0.5,
    startY: 0.5,
    currentX: 0.5 + MIN_BOX_FRAC * 0.5,
    currentY: 0.5 + MIN_BOX_FRAC * 2,
  };
  assert.equal(finalizeDraftBox(tinyDraft, 1, 'tiny'), null);
});

test('moveRedactionBox clamps movement inside stage bounds without resizing', () => {
  const box = { id: 'b1', pageNumber: 1, x: 0.2, y: 0.3, width: 0.25, height: 0.15 };

  const moved = moveRedactionBox(box, box.x, box.y, 0.1, -0.1);
  assertClose(moved.x, 0.3);
  assertClose(moved.y, 0.2);
  assertClose(moved.width, 0.25);
  assertClose(moved.height, 0.15);

  const clampedTopLeft = moveRedactionBox(box, box.x, box.y, -0.9, -0.9);
  assertClose(clampedTopLeft.x, 0);
  assertClose(clampedTopLeft.y, 0);

  const clampedBottomRight = moveRedactionBox(box, box.x, box.y, 0.9, 0.9);
  assertClose(clampedBottomRight.x, 0.75);
  assertClose(clampedBottomRight.y, 0.85);

  const delta = pointerDeltaToStageFrac(10, 20, 60, 45, 200, 100);
  assert.ok(delta);
  assertClose(delta.dx, 0.25);
  assertClose(delta.dy, 0.25);
});

test('DPI_OPTIONS and summarizeRedactedPages return sorted page counts', () => {
  assert.deepEqual(DPI_OPTIONS, [150, 200, 300]);

  const summaries = summarizeRedactedPages([
    { id: 'a', pageNumber: 4, x: 0.1, y: 0.1, width: 0.2, height: 0.2 },
    { id: 'b', pageNumber: 2, x: 0.1, y: 0.1, width: 0.2, height: 0.2 },
    { id: 'c', pageNumber: 4, x: 0.3, y: 0.3, width: 0.2, height: 0.2 },
  ]);
  assert.deepEqual(summaries, [
    { pageNumber: 2, count: 1 },
    { pageNumber: 4, count: 2 },
  ]);
});
