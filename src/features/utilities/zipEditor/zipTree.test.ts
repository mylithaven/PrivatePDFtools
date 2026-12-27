import assert from 'node:assert/strict';
import test from 'node:test';
import type { ZipEntryInfo } from '../../../services/zipEditService';
import {
  buildZipTree,
  collectFolderPaths,
  computeSelectedSavings,
  filterZipTree,
  getFolderCheckState,
  selectByPattern,
  selectLargerThanBytes,
  selectTopNLargest,
} from './zipTree';

const SAMPLE_ENTRIES: ZipEntryInfo[] = [
  { path: 'README.md', size: 1_000, compressedSize: 400, date: new Date(0), isFolder: false },
  { path: 'docs/guide.pdf', size: 5_000_000, compressedSize: 4_800_000, date: new Date(0), isFolder: false },
  { path: 'docs/notes/old.log', size: 200_000, compressedSize: 40_000, date: new Date(0), isFolder: false },
  { path: 'media/video.mp4', size: 12_000_000, compressedSize: 11_900_000, date: new Date(0), isFolder: false },
  { path: 'empty/', size: 0, compressedSize: 0, date: new Date(0), isFolder: true },
];

test('buildZipTree creates sorted folders with implicit parents and rolled-up sizes', () => {
  const tree = buildZipTree(SAMPLE_ENTRIES);
  assert.deepEqual(
    tree.map((node) => `${node.type}:${node.name}`),
    ['folder:docs', 'folder:empty', 'folder:media', 'file:README.md']
  );

  const docs = tree[0];
  assert.equal(docs.path, 'docs/');
  assert.equal(docs.fileCount, 2);
  assert.equal(docs.size, 5_200_000);
  assert.deepEqual(docs.allFilePaths, ['docs/notes/old.log', 'docs/guide.pdf']);

  const folders = collectFolderPaths(tree);
  assert.deepEqual(folders, ['docs/', 'docs/notes/', 'empty/', 'media/']);
});

test('filterZipTree keeps ancestor folders for matched files and returns empty for misses', () => {
  const tree = buildZipTree(SAMPLE_ENTRIES);
  const filtered = filterZipTree(tree, 'OLD.LOG');
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].path, 'docs/');
  assert.equal(filtered[0].children[0].path, 'docs/notes/');
  assert.equal(filtered[0].children[0].children[0].path, 'docs/notes/old.log');

  assert.deepEqual(filterZipTree(tree, 'does-not-exist'), []);
});

test('quick-select helpers filter by threshold, glob pattern, and top N largest', () => {
  assert.deepEqual(selectLargerThanBytes(SAMPLE_ENTRIES, 1_000_000), [
    'docs/guide.pdf',
    'media/video.mp4',
  ]);

  const byGlob = selectByPattern(SAMPLE_ENTRIES, '**/*.log');
  assert.equal(byGlob.error, null);
  assert.deepEqual(byGlob.paths, ['docs/notes/old.log']);

  const byFolder = selectByPattern(SAMPLE_ENTRIES, 'docs/');
  assert.equal(byFolder.error, null);
  assert.deepEqual(byFolder.paths, ['docs/guide.pdf', 'docs/notes/old.log']);

  const badPattern = selectByPattern(SAMPLE_ENTRIES, '../secret');
  assert.equal(badPattern.paths.length, 0);
  assert.ok(badPattern.error);

  assert.deepEqual(selectTopNLargest(SAMPLE_ENTRIES, 2), [
    'media/video.mp4',
    'docs/guide.pdf',
  ]);
});

test('computeSelectedSavings and getFolderCheckState report accurate counts and bytes', () => {
  const tree = buildZipTree(SAMPLE_ENTRIES);
  const docs = tree[0];

  const partial = new Set(['docs/guide.pdf']);
  assert.equal(getFolderCheckState(docs, partial), 'indeterminate');
  assert.deepEqual(computeSelectedSavings(SAMPLE_ENTRIES, partial), {
    selectedCount: 1,
    selectedBytes: 5_000_000,
    selectedCompressedBytes: 4_800_000,
  });

  const full = new Set(['docs/guide.pdf', 'docs/notes/old.log']);
  assert.equal(getFolderCheckState(docs, full), 'checked');
  assert.deepEqual(computeSelectedSavings(SAMPLE_ENTRIES, full), {
    selectedCount: 2,
    selectedBytes: 5_200_000,
    selectedCompressedBytes: 4_840_000,
  });

  assert.equal(getFolderCheckState(docs, new Set()), 'unchecked');
});
