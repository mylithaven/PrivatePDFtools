import assert from 'node:assert/strict';
import { test } from 'node:test';
import { computePageToolsValidation } from './pageToolsValidation';

test('computePageToolsValidation clamps counts and validates insert options', () => {
  const valid = computePageToolsValidation({
    hasFile: true,
    pageCount: 5,
    hasMetaError: false,
    isProcessing: false,
    insertEnabled: true,
    resizeEnabled: false,
    placement: 'before',
    targetPage: '3',
    blankCount: '2',
  });
  assert.deepEqual(valid, {
    parsedCount: 2,
    parsedPageNum: 3,
    isBlankCountValid: true,
    isTargetPageValid: true,
    canApply: true,
  });

  const outOfRange = computePageToolsValidation({
    hasFile: true,
    pageCount: 5,
    hasMetaError: false,
    isProcessing: false,
    insertEnabled: true,
    resizeEnabled: false,
    placement: 'after',
    targetPage: '9',
    blankCount: '150',
  });
  assert.equal(outOfRange.parsedCount, 100);
  assert.equal(outOfRange.parsedPageNum, 5);
  assert.equal(outOfRange.isBlankCountValid, false);
  assert.equal(outOfRange.isTargetPageValid, false);
  assert.equal(outOfRange.canApply, false);
});

test('computePageToolsValidation skips insert bounds when insert is disabled or start/end', () => {
  const resizeOnly = computePageToolsValidation({
    hasFile: true,
    pageCount: 3,
    hasMetaError: false,
    isProcessing: false,
    insertEnabled: false,
    resizeEnabled: true,
    placement: 'before',
    targetPage: '99',
    blankCount: '0',
  });
  assert.equal(resizeOnly.isBlankCountValid, true);
  assert.equal(resizeOnly.isTargetPageValid, true);
  assert.equal(resizeOnly.canApply, true);

  const neitherEnabled = computePageToolsValidation({
    hasFile: true,
    pageCount: 3,
    hasMetaError: false,
    isProcessing: false,
    insertEnabled: false,
    resizeEnabled: false,
    placement: 'end',
    targetPage: '1',
    blankCount: '1',
  });
  assert.equal(neitherEnabled.canApply, false);

  const endPlacement = computePageToolsValidation({
    hasFile: true,
    pageCount: 3,
    hasMetaError: false,
    isProcessing: false,
    insertEnabled: true,
    resizeEnabled: false,
    placement: 'end',
    targetPage: 'invalid',
    blankCount: '1',
  });
  assert.equal(endPlacement.isTargetPageValid, true);
  assert.equal(endPlacement.canApply, true);
});
