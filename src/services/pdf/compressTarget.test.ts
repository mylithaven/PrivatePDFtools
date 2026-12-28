import assert from 'node:assert/strict';
import test from 'node:test';
import {
  TARGET_QUALITY_TIERS,
  dedupeCompressedPdfNames,
  estimatePdfContainerOverhead,
  parseTargetSizeBytes,
  pickDpiLadderForTarget,
  selectBestTierIndex,
} from './compressTarget';

test('pickDpiLadderForTarget adapts starting DPI based on per-page byte budget', () => {
  assert.deepEqual(pickDpiLadderForTarget(1024 * 1024, 5), [150, 120, 100, 72]);
  assert.deepEqual(pickDpiLadderForTarget(400 * 1024, 5), [120, 100, 72]);
  assert.deepEqual(pickDpiLadderForTarget(200 * 1024, 5), [100, 72]);
  assert.deepEqual(pickDpiLadderForTarget(100 * 1024, 10), [72]);
});

test('selectBestTierIndex chooses highest-quality tier fitting within target plus container overhead', () => {
  const totalPages = 4;
  const overhead = estimatePdfContainerOverhead(totalPages);
  const target = 250_000;
  const tierTotals = [420_000, 310_000, 240_000, 180_000, 130_000, 90_000, 60_000];

  const picked = selectBestTierIndex(tierTotals, target, totalPages);
  assert.equal(picked.fitsEstimate, true);
  assert.equal(picked.index, 2);
  assert.ok(tierTotals[picked.index] + overhead <= target);

  const strict = selectBestTierIndex(tierTotals, 40_000, totalPages);
  assert.equal(strict.fitsEstimate, false);
  assert.equal(strict.index, TARGET_QUALITY_TIERS.length - 1);
});

test('parseTargetSizeBytes parses KB and MB safely and rejects invalid values', () => {
  assert.equal(parseTargetSizeBytes('250', 'kb'), 250 * 1024);
  assert.equal(parseTargetSizeBytes('1.5', 'mb'), Math.round(1.5 * 1024 * 1024));
  assert.equal(parseTargetSizeBytes('0.2', 'kb'), 1024);
  assert.equal(parseTargetSizeBytes('0', 'kb'), undefined);
  assert.equal(parseTargetSizeBytes('-5', 'mb'), undefined);
  assert.equal(parseTargetSizeBytes('abc', 'kb'), undefined);
});

test('dedupeCompressedPdfNames avoids ZIP filename collisions', () => {
  assert.deepEqual(
    dedupeCompressedPdfNames(['report.pdf', 'notes.pdf', 'report.pdf', 'Report.pdf']),
    [
      'report-compressed.pdf',
      'notes-compressed.pdf',
      'report-compressed-2.pdf',
      'Report-compressed-3.pdf',
    ]
  );
});
