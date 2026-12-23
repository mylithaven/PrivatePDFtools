import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clientPointToStageFrac,
  draftBoxToRect,
  hasSignificantMove,
  hitTestRects,
  isPointInRect,
  isRectAboveMinSpan,
  moveNormalizedRect,
  pointerDeltaToStageFrac,
  resizeNormalizedRect,
} from './geometry';

function assertClose(actual: number, expected: number, epsilon = 1e-9) {
  assert.ok(
    Math.abs(actual - expected) <= epsilon,
    `expected ${actual} to be within ${epsilon} of ${expected}`
  );
}

test('regionEditor geometry converts stage coordinates and guards invalid stage dimensions', () => {
  const pt = clientPointToStageFrac(150, 75, 100, 50, 200, 100);
  assertClose(pt.x, 0.25);
  assertClose(pt.y, 0.25);

  assert.deepEqual(clientPointToStageFrac(10, 20, 0, 0, 0, 100), { x: 0, y: 0 });
  assert.equal(pointerDeltaToStageFrac(0, 0, 10, 10, 100, 0), null);

  const delta = pointerDeltaToStageFrac(10, 20, 60, 45, 200, 100);
  assert.ok(delta);
  assertClose(delta.dx, 0.25);
  assertClose(delta.dy, 0.25);
  assert.equal(hasSignificantMove(0.001, 0), false);
  assert.equal(hasSignificantMove(0.005, 0), true);
});

test('regionEditor draft, move, and resize respect bounds and minSpan', () => {
  const rect = draftBoxToRect({ startX: 0.8, startY: 0.7, currentX: 0.3, currentY: 0.2 });
  assertClose(rect.x, 0.3);
  assertClose(rect.y, 0.2);
  assertClose(rect.width, 0.5);
  assertClose(rect.height, 0.5);
  assert.equal(isRectAboveMinSpan(rect, 0.01), true);
  assert.equal(isRectAboveMinSpan({ x: 0.1, y: 0.1, width: 0.005, height: 0.1 }, 0.01), false);

  const moved = moveNormalizedRect({ id: 'a', x: 0.2, y: 0.2, width: 0.3, height: 0.3 }, 0.2, 0.2, 0.9, -0.9);
  assertClose(moved.x, 0.7);
  assertClose(moved.y, 0);

  const resizedSe = resizeNormalizedRect(
    { id: 'a', x: 0.2, y: 0.2, width: 0.4, height: 0.4 },
    'se',
    -0.8,
    0.8,
    0.05
  );
  assertClose(resizedSe.width, 0.05);
  assertClose(resizedSe.height, 0.8);

  const resizedNw = resizeNormalizedRect(
    { id: 'a', x: 0.2, y: 0.2, width: 0.4, height: 0.4 },
    'nw',
    -0.5,
    0.8,
    0.05
  );
  assertClose(resizedNw.x, 0);
  assertClose(resizedNw.y, 0.55);
  assertClose(resizedNw.width, 0.6);
  assertClose(resizedNw.height, 0.05);
});

test('regionEditor hitTestRects returns topmost overlapping rect or null', () => {
  const bottom = { id: 'bottom', x: 0.1, y: 0.1, width: 0.5, height: 0.5 };
  const top = { id: 'top', x: 0.2, y: 0.2, width: 0.2, height: 0.2 };

  assert.equal(isPointInRect({ x: 0.25, y: 0.25 }, bottom), true);
  assert.equal(hitTestRects({ x: 0.25, y: 0.25 }, [bottom, top])?.id, 'top');
  assert.equal(hitTestRects({ x: 0.15, y: 0.15 }, [bottom, top])?.id, 'bottom');
  assert.equal(hitTestRects({ x: 0.9, y: 0.9 }, [bottom, top]), null);
});
