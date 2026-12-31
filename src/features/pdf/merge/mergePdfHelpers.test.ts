import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  computeMergeSummary,
  movePdfItem,
  sanitizePdfFilename,
  type PdfItem,
} from './mergePdfHelpers';

test('sanitizePdfFilename cleans invalid characters, appends .pdf, and falls back when empty', () => {
  assert.equal(sanitizePdfFilename(''), 'merged.pdf');
  assert.equal(sanitizePdfFilename('   '), 'merged.pdf');
  assert.equal(sanitizePdfFilename('combined'), 'combined.pdf');
  assert.equal(sanitizePdfFilename('report.PDF'), 'report.pdf');
  assert.equal(sanitizePdfFilename('a<b>c:d?.pdf'), 'abcd.pdf');
});

test('movePdfItem reorders immutably and ignores out-of-range indices', () => {
  const make = (id: string): PdfItem => ({
    id,
    file: {} as File,
    pageCount: 1,
    thumbnailUrl: null,
    thumbnailLoading: false,
    thumbnailError: null,
    needsPassword: false,
    passwordError: null,
  });
  const list = [make('1'), make('2'), make('3')];
  const moved = movePdfItem(list, 2, 0);
  assert.deepEqual(moved.map((i) => i.id), ['3', '1', '2']);
  assert.deepEqual(list.map((i) => i.id), ['1', '2', '3']);
  assert.equal(movePdfItem(list, 0, -1), list);
  assert.equal(movePdfItem(list, 0, 5), list);
});

test('computeMergeSummary calculates locked flag and total pages accurately', () => {
  assert.deepEqual(computeMergeSummary([]), {
    hasLockedItems: false,
    totalSelectedPages: 0,
    allPagesKnown: false,
  });
  assert.deepEqual(
    computeMergeSummary([
      { needsPassword: false, pageCount: 3 },
      { needsPassword: true, pageCount: null },
    ]),
    {
      hasLockedItems: true,
      totalSelectedPages: 3,
      allPagesKnown: false,
    }
  );
  assert.deepEqual(
    computeMergeSummary([
      { needsPassword: false, pageCount: 4 },
      { needsPassword: false, pageCount: 6 },
    ]),
    {
      hasLockedItems: false,
      totalSelectedPages: 10,
      allPagesKnown: true,
    }
  );
});
