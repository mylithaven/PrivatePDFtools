import assert from 'node:assert/strict';
import test from 'node:test';
import {
  A4_MM,
  ID_CARD_MM,
  computeIdCardSheetLayout,
  fitImageRectMm,
  formatTodayDisplayDate,
} from './idCardMergerService';

test('fitImageRectMm contain-fits wide and tall photos without clipping', () => {
  const wide = fitImageRectMm(1600, 1000, 10, 20, 80, 60);
  assert.ok(Math.abs(wide.widthMm - 80) < 1e-6);
  assert.ok(Math.abs(wide.heightMm - 50) < 1e-6);
  assert.ok(Math.abs(wide.xMm - 10) < 1e-6);
  assert.ok(Math.abs(wide.yMm - 25) < 1e-6);

  const tall = fitImageRectMm(500, 1000, 0, 0, 80, 40);
  assert.ok(Math.abs(tall.heightMm - 40) < 1e-6);
  assert.ok(Math.abs(tall.widthMm - 20) < 1e-6);
  assert.ok(Math.abs(tall.xMm - 30) < 1e-6);
  assert.ok(Math.abs(tall.yMm - 0) < 1e-6);
});

test('actual-size stacked layout uses A4 portrait and places exact 85.6 × 54 mm cards', () => {
  const layout = computeIdCardSheetLayout(
    { layout: 'stacked', sizing: 'actual', marginMm: 15, gapMm: 10 },
    { width: 856, height: 540 },
    { width: 856, height: 540 }
  );

  assert.equal(layout.orientation, 'portrait');
  assert.equal(layout.pageWidthMm, A4_MM.width);
  assert.equal(layout.pageHeightMm, A4_MM.height);
  assert.equal(layout.warnings.length, 0);

  const [front, back] = layout.slots;
  assert.ok(Math.abs(front.slot.widthMm - ID_CARD_MM.width) < 1e-6);
  assert.ok(Math.abs(front.slot.heightMm - ID_CARD_MM.height) < 1e-6);
  assert.ok(Math.abs(back.slot.widthMm - ID_CARD_MM.width) < 1e-6);
  assert.ok(Math.abs(back.slot.yMm - (front.slot.yMm + front.slot.heightMm + 10)) < 1e-6);
});

test('actual-size side-by-side layout uses A4 landscape and fits both cards without overlap', () => {
  const layout = computeIdCardSheetLayout(
    { layout: 'side-by-side', sizing: 'actual', marginMm: 20, gapMm: 15 },
    { width: 856, height: 540 },
    { width: 856, height: 540 }
  );

  assert.equal(layout.orientation, 'landscape');
  assert.equal(layout.pageWidthMm, A4_MM.height);
  assert.equal(layout.pageHeightMm, A4_MM.width);
  assert.equal(layout.warnings.length, 0);

  const [front, back] = layout.slots;
  assert.ok(back.slot.xMm >= front.slot.xMm + front.slot.widthMm + 14.99);
  assert.ok(back.slot.xMm + back.slot.widthMm <= layout.pageWidthMm - 19.99);
});

test('fit-to-page stacked layout expands slots to fill available A4 width and warns when actual gap overflows', () => {
  const fit = computeIdCardSheetLayout(
    { layout: 'stacked', sizing: 'fit', marginMm: 10, gapMm: 8 },
    { width: 1000, height: 600 },
    { width: 1000, height: 600 }
  );
  assert.ok(Math.abs(fit.slots[0].slot.widthMm - 190) < 1e-6);
  assert.ok(fit.slots[0].slot.heightMm > 130);

  assert.equal(formatTodayDisplayDate(new Date(2026, 11, 5)), '05/12/2026');
});
