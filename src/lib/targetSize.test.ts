import assert from 'node:assert/strict';
import test from 'node:test';
import { formatTargetLabel, parseTargetSizeBytes } from './targetSize';

test('parseTargetSizeBytes parses valid KB and MB strings and rejects invalid inputs', () => {
  assert.equal(parseTargetSizeBytes('250', 'kb'), 250 * 1024);
  assert.equal(parseTargetSizeBytes(' 1.5 ', 'mb'), Math.round(1.5 * 1024 * 1024));
  assert.equal(parseTargetSizeBytes('0.2', 'kb'), 1024);
  assert.equal(parseTargetSizeBytes('', 'kb'), undefined);
  assert.equal(parseTargetSizeBytes('   ', 'mb'), undefined);
  assert.equal(parseTargetSizeBytes('0', 'kb'), undefined);
  assert.equal(parseTargetSizeBytes('-5', 'mb'), undefined);
  assert.equal(parseTargetSizeBytes('Infinity', 'kb'), undefined);
  assert.equal(parseTargetSizeBytes('abc', 'kb'), undefined);
});

test('formatTargetLabel formats byte budgets cleanly in KB and MB', () => {
  assert.equal(formatTargetLabel(0), '0 KB');
  assert.equal(formatTargetLabel(-100), '0 KB');
  assert.equal(formatTargetLabel(512), '1 KB');
  assert.equal(formatTargetLabel(250 * 1024), '250 KB');
  assert.equal(formatTargetLabel(1024 * 1024), '1 MB');
  assert.equal(formatTargetLabel(Math.round(1.5 * 1024 * 1024)), '1.5 MB');
  assert.equal(formatTargetLabel(2 * 1024 * 1024), '2 MB');
});
