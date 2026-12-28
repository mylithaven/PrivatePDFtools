import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ToolkitError } from '../../../lib/errors';
import {
  expandParentFoldersInSet,
  mapExportProgressKey,
  mapOpenArchiveErrorKey,
  toggleFolderSelectionInSet,
  toggleKeyInSet,
} from './zipEditorHelpers';
import type { ZipTreeNode } from './zipTree';

test('mapOpenArchiveErrorKey and mapExportProgressKey map known errors and progress text', () => {
  assert.equal(
    mapOpenArchiveErrorKey(new ToolkitError('UNSUPPORTED_FORMAT', 'no')),
    'zipEditor.encryptedError'
  );
  assert.equal(mapOpenArchiveErrorKey(new Error('Password needed')), 'zipEditor.encryptedError');
  assert.equal(
    mapOpenArchiveErrorKey(new Error('Unsafe file path detected')),
    'zipEditor.unsafeArchivePathError'
  );
  assert.equal(mapOpenArchiveErrorKey(new Error('random')), 'zipEditor.openError');

  assert.equal(mapExportProgressKey('Creating archive'), 'zipEditor.progressCreating');
  assert.equal(mapExportProgressKey('Archive ready'), 'zipEditor.progressReady');
  assert.equal(mapExportProgressKey('Working'), 'zipEditor.progressPreparing');
});

test('set helpers toggle keys, folder descendants, and expand parent folder paths', () => {
  const toggled = toggleKeyInSet(new Set(['a']), 'b');
  assert.deepEqual(Array.from(toggled), ['a', 'b']);
  assert.deepEqual(Array.from(toggleKeyInSet(toggled, 'a')), ['b']);

  const expanded = expandParentFoldersInSet(new Set(), ['a/b/c.txt', 'root.txt']);
  assert.deepEqual(Array.from(expanded), ['a/', 'a/b/']);

  const folderNode: ZipTreeNode = {
    type: 'folder',
    name: 'docs',
    path: 'docs/',
    size: 0,
    compressedSize: 0,
    fileCount: 2,
    children: [],
    allFilePaths: ['docs/a.txt', 'docs/b.txt'],
  };
  const sel1 = toggleFolderSelectionInSet(new Set(['docs/a.txt']), folderNode);
  assert.deepEqual(Array.from(sel1).sort(), ['docs/a.txt', 'docs/b.txt']);
  const sel2 = toggleFolderSelectionInSet(sel1, folderNode);
  assert.equal(sel2.size, 0);
});
