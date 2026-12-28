import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  buildOutputFilename,
  clampBookmarkPage,
  cloneBookmarkItems,
  moveBookmarkRow,
  removeBookmarkRow,
  updateBookmarkRow,
} from './bookmarksHelpers';

test('buildOutputFilename and clampBookmarkPage normalize output names and page bounds', () => {
  assert.equal(buildOutputFilename('book.PDF'), 'book-bookmarked.pdf');
  assert.equal(buildOutputFilename('.pdf'), 'document-bookmarked.pdf');
  assert.equal(clampBookmarkPage('0', 10), 1);
  assert.equal(clampBookmarkPage('99', 10), 10);
  assert.equal(clampBookmarkPage('abc', 10), 1);
  assert.equal(clampBookmarkPage('4', 10), 4);
});

test('cloneBookmarkItems, updateBookmarkRow, moveBookmarkRow, and removeBookmarkRow keep levels valid', () => {
  let seq = 0;
  const cloned = cloneBookmarkItems(
    [
      { id: 'a', title: 'Ch 1', pageNumber: 1, level: 0 },
      { id: 'b', title: 'Sec 1.1', pageNumber: 2, level: 1 },
      { id: 'c', title: 'Sub 1.1.1', pageNumber: 3, level: 2 },
    ],
    () => `id-${++seq}`
  );
  assert.deepEqual(
    cloned.map((x) => x.id),
    ['id-1', 'id-2', 'id-3']
  );

  const movedUp = moveBookmarkRow(cloned, 2, -1);
  assert.deepEqual(
    movedUp.map((x) => [x.id, x.level]),
    [
      ['id-1', 0],
      ['id-3', 1],
      ['id-2', 1],
    ]
  );

  const updated = updateBookmarkRow(cloned, 'id-3', { title: 'Updated' });
  assert.equal(updated[2].title, 'Updated');

  const removed = removeBookmarkRow(cloned, 'id-2');
  assert.deepEqual(
    removed.map((x) => [x.id, x.level]),
    [
      ['id-1', 0],
      ['id-3', 1],
    ]
  );
});
