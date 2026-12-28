import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getCompareLineMeta, getInitialActivePage } from './comparePdfsHelpers';

test('getInitialActivePage picks the first changed page or falls back to page 1', () => {
  assert.equal(getInitialActivePage([]), 1);
  assert.equal(
    getInitialActivePage([
      { pageNumber: 1, hasChanges: false },
      { pageNumber: 2, hasChanges: false },
    ]),
    1
  );
  assert.equal(
    getInitialActivePage([
      { pageNumber: 1, hasChanges: false },
      { pageNumber: 2, hasChanges: true },
      { pageNumber: 3, hasChanges: true },
    ]),
    2
  );
});

test('getCompareLineMeta maps add, remove, and equal kinds to expected markers and colors', () => {
  assert.equal(getCompareLineMeta('add').marker, '+');
  assert.equal(getCompareLineMeta('add').bg, 'var(--color-success-soft)');
  assert.equal(getCompareLineMeta('remove').marker, '−');
  assert.equal(getCompareLineMeta('remove').bg, 'var(--color-error-soft)');
  assert.equal(getCompareLineMeta('equal').marker, ' ');
  assert.equal(getCompareLineMeta('equal').bg, 'transparent');
});
