import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateSavedPercent, hasAnyUnmetTarget } from './quickActionResultsStats';

test('calculateSavedPercent handles reductions, growth, and zero original size', () => {
  assert.equal(calculateSavedPercent(0, 100), 0);
  assert.equal(calculateSavedPercent(-10, 5), 0);
  assert.equal(calculateSavedPercent(1000, 250), 75);
  assert.equal(calculateSavedPercent(1000, 333), 67);
  assert.equal(calculateSavedPercent(1000, 1000), 0);
  assert.equal(calculateSavedPercent(1000, 1200), -20);
});

test('hasAnyUnmetTarget returns true only when an item explicitly has targetMet === false', () => {
  assert.equal(hasAnyUnmetTarget([]), false);
  assert.equal(hasAnyUnmetTarget([{}, { targetMet: undefined }, { targetMet: true }]), false);
  assert.equal(hasAnyUnmetTarget([{ targetMet: true }, { targetMet: false }]), true);
});
