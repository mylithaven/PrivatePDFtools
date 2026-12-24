import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeCoverCropRectPx,
  computePassportSheetLayout,
  resolvePassportPhotoSizeMm,
} from './passportPhotoSheetService';

test('computeCoverCropRectPx preserves target aspect ratio and clamps pan inside image bounds', () => {
  const wide = computeCoverCropRectPx(2000, 1000, 35, 45, { zoom: 1, offsetX: 0, offsetY: 0 });
  assert.ok(Math.abs(wide.sw / wide.sh - 35 / 45) < 1e-4);
  assert.equal(wide.sy, 0);
  assert.equal(wide.sh, 1000);

  const clampedLeft = computeCoverCropRectPx(2000, 1000, 35, 45, { zoom: 1.5, offsetX: 5, offsetY: 5 });
  assert.equal(clampedLeft.sx, 0);
  assert.equal(clampedLeft.sy, 0);

  const clampedRight = computeCoverCropRectPx(2000, 1000, 35, 45, { zoom: 1.5, offsetX: -5, offsetY: -5 });
  assert.ok(Math.abs(clampedRight.sx + clampedRight.sw - 2000) < 1e-6);
  assert.ok(Math.abs(clampedRight.sy + clampedRight.sh - 1000) < 1e-6);
});

test('35×45 mm fits 6 and 8 copies on 4×6 inch sheet at true millimetre size', () => {
  const six = computePassportSheetLayout('4x6in', 35, 45, 6);
  assert.equal(six.fitsAtActualSize, true);
  assert.equal(six.placedCopies, 6);
  assert.equal(six.warning, null);

  const eight = computePassportSheetLayout('4x6in', 35, 45, 8);
  assert.equal(eight.fitsAtActualSize, true);
  assert.equal(eight.placedCopies, 8);
  assert.equal(eight.warning, null);
  assert.equal(eight.orientation, 'landscape');
  assert.equal(eight.tiles.length, 8);
  for (const tile of eight.tiles) {
    assert.ok(tile.xMm >= -1e-6 && tile.xMm + tile.widthMm <= eight.sheetWidthMm + 1e-6);
    assert.ok(tile.yMm >= -1e-6 && tile.yMm + tile.heightMm <= eight.sheetHeightMm + 1e-6);
  }
});

test('2×2 inch fits 6 on 4×6 inch, warns for 12 on 4×6 inch, and fits 12 on A4', () => {
  const twoByTwo = resolvePassportPhotoSizeMm('2x2in', 0, 0);
  assert.equal(twoByTwo.widthMm, 50.8);
  assert.equal(twoByTwo.heightMm, 50.8);

  const sixOn4x6 = computePassportSheetLayout('4x6in', twoByTwo.widthMm, twoByTwo.heightMm, 6);
  assert.equal(sixOn4x6.fitsAtActualSize, true);
  assert.equal(sixOn4x6.placedCopies, 6);

  const twelveOn4x6 = computePassportSheetLayout('4x6in', twoByTwo.widthMm, twoByTwo.heightMm, 12);
  assert.equal(twelveOn4x6.fitsAtActualSize, false);
  assert.equal(twelveOn4x6.maxFitCopies, 6);
  assert.equal(twelveOn4x6.placedCopies, 6);
  assert.ok(twelveOn4x6.warning && twelveOn4x6.warning.includes('6 copies'));

  const twelveOnA4 = computePassportSheetLayout('a4', twoByTwo.widthMm, twoByTwo.heightMm, 12);
  assert.equal(twelveOnA4.fitsAtActualSize, true);
  assert.equal(twelveOnA4.placedCopies, 12);
  assert.equal(twelveOnA4.warning, null);
});
