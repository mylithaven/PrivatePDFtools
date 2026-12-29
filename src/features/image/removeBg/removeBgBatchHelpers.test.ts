import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  appendRemoveBgFiles,
  buildBatchRemoveBgFilenames,
  REMOVE_BG_BATCH_LIMIT,
} from './removeBgBatchHelpers';

function makeFile(name: string, size = 100, lastModified = 1): File {
  return new File([new Uint8Array(size)], name, { type: 'image/png', lastModified });
}

test('appendRemoveBgFiles enforces the 20-image limit and skips duplicates', () => {
  assert.equal(REMOVE_BG_BATCH_LIMIT, 20);

  const existing = [{ file: makeFile('a.png', 10, 1) }];
  const incoming = [
    makeFile('a.png', 10, 1), // duplicate
    ...Array.from({ length: 22 }, (_, i) => makeFile(`photo-${i + 1}.png`, 20 + i, 2)),
  ];

  const { added, skippedOverLimit } = appendRemoveBgFiles(existing, incoming);
  assert.equal(added.length, 19);
  assert.equal(skippedOverLimit, 3);
  assert.equal(added[0].name, 'photo-1.png');
  assert.equal(added[18].name, 'photo-19.png');
});

test('appendRemoveBgFiles rejects all new files when queue is already full', () => {
  const full = Array.from({ length: 20 }, (_, i) => ({
    file: makeFile(`img-${i}.png`, 10 + i, 1),
  }));
  const { added, skippedOverLimit } = appendRemoveBgFiles(full, [
    makeFile('extra-1.png', 50, 2),
    makeFile('extra-2.png', 51, 2),
  ]);
  assert.equal(added.length, 0);
  assert.equal(skippedOverLimit, 2);
});

test('buildBatchRemoveBgFilenames deduplicates colliding output names cleanly', () => {
  assert.deepEqual(
    buildBatchRemoveBgFilenames(['Portrait.jpg', 'Portrait.PNG', 'team photo.webp']),
    ['Portrait-transparent.png', 'Portrait-transparent-2.png', 'team photo-transparent.png']
  );
});
