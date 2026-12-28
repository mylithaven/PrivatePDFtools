import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  deletePageFromList,
  duplicatePageInList,
  movePageInList,
  normalizeRotation,
  restoreOriginalPages,
  reversePageList,
  rotateAllPages,
  rotatePageInList,
  type EditablePage,
} from './pageEditorHelpers';

function makeSamplePages(): EditablePage[] {
  return [
    { id: 'p1', sourcePageNumber: 1, thumbnailUrl: 'blob:1', rotation: 0 },
    { id: 'p2', sourcePageNumber: 2, thumbnailUrl: 'blob:2', rotation: 90 },
    { id: 'p3', sourcePageNumber: 3, thumbnailUrl: 'blob:3', rotation: 270 },
  ];
}

test('normalizeRotation wraps negative and overflow angles into [0, 360)', () => {
  assert.equal(normalizeRotation(0), 0);
  assert.equal(normalizeRotation(-90), 270);
  assert.equal(normalizeRotation(360), 0);
  assert.equal(normalizeRotation(450), 90);
  assert.equal(normalizeRotation(-450), 270);
});

test('movePageInList reorders immutably and ignores out-of-range moves', () => {
  const original = makeSamplePages();
  const moved = movePageInList(original, 0, 2);
  assert.deepEqual(
    moved.map((p) => p.id),
    ['p2', 'p3', 'p1']
  );
  assert.deepEqual(
    original.map((p) => p.id),
    ['p1', 'p2', 'p3']
  );
  assert.equal(movePageInList(original, 0, -1), original);
  assert.equal(movePageInList(original, 2, 3), original);
  assert.equal(movePageInList(original, 1, 1), original);
});

test('rotatePageInList and rotateAllPages update rotation cleanly', () => {
  const original = makeSamplePages();
  const single = rotatePageInList(original, 'p3', 90);
  assert.deepEqual(
    single.map((p) => p.rotation),
    [0, 90, 0]
  );

  const allLeft = rotateAllPages(original, -90);
  assert.deepEqual(
    allLeft.map((p) => p.rotation),
    [270, 0, 180]
  );
});

test('duplicatePageInList, deletePageFromList, reversePageList, and restoreOriginalPages preserve immutability', () => {
  const original = makeSamplePages();
  const duplicated = duplicatePageInList(original, 1, 'p2-copy');
  assert.deepEqual(
    duplicated.map((p) => p.id),
    ['p1', 'p2', 'p2-copy', 'p3']
  );
  assert.equal(duplicated[2].sourcePageNumber, 2);
  assert.equal(duplicated[2].rotation, 90);
  assert.equal(duplicatePageInList(original, 99, 'x'), original);

  const deleted = deletePageFromList(duplicated, 'p2');
  assert.deepEqual(
    deleted.map((p) => p.id),
    ['p1', 'p2-copy', 'p3']
  );

  const reversed = reversePageList(original);
  assert.deepEqual(
    reversed.map((p) => p.id),
    ['p3', 'p2', 'p1']
  );

  let count = 0;
  const restored = restoreOriginalPages(original, () => `new-${++count}`);
  assert.deepEqual(
    restored.map((p) => [p.id, p.sourcePageNumber, p.rotation]),
    [
      ['new-1', 1, 0],
      ['new-2', 2, 0],
      ['new-3', 3, 0],
    ]
  );
});
