import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeZipChangeList,
  loadSavedRemovalPatterns,
  partitionConflicts,
  resolveIncomingZipFiles,
  saveRemovalPatterns,
  validateNewRemovalPattern,
  type StorageLike,
} from './zipAddAndPatterns';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
  };
}

function makeFakeFile(name: string, relativePath?: string): File {
  const file = new File(['hello'], name, { type: 'text/plain' });
  if (relativePath) {
    Object.defineProperty(file, 'webkitRelativePath', {
      value: relativePath,
      configurable: true,
    });
  }
  return file;
}

test('resolveIncomingZipFiles supports target folders, nested folder uploads, and rejects unsafe paths', () => {
  const files = [
    makeFakeFile('notes.txt'),
    makeFakeFile('a.log', 'logs/2026/a.log'),
  ];

  const resolved = resolveIncomingZipFiles(files, 'docs/extra');
  assert.equal(resolved.error, null);
  assert.deepEqual(
    resolved.items.map((i) => ({ targetFolder: i.targetFolder, name: i.name, fullPath: i.fullPath })),
    [
      { targetFolder: 'docs/extra/', name: 'notes.txt', fullPath: 'docs/extra/notes.txt' },
      { targetFolder: 'docs/extra/logs/2026/', name: 'a.log', fullPath: 'docs/extra/logs/2026/a.log' },
    ]
  );

  const badFolder = resolveIncomingZipFiles([makeFakeFile('x.txt')], '../outside');
  assert.equal(badFolder.items.length, 0);
  assert.ok(badFolder.error);

  const badRelative = resolveIncomingZipFiles([makeFakeFile('x.txt', '/etc/passwd')], '');
  assert.equal(badRelative.items.length, 0);
  assert.ok(badRelative.error);
});

test('partitionConflicts separates existing archive paths from new paths', () => {
  const resolved = resolveIncomingZipFiles(
    [makeFakeFile('existing.txt'), makeFakeFile('brand-new.txt')],
    'docs'
  );
  const existing = new Set(['docs/existing.txt']);
  const { conflicts, fresh } = partitionConflicts(resolved.items, existing);

  assert.deepEqual(conflicts.map((i) => i.fullPath), ['docs/existing.txt']);
  assert.deepEqual(fresh.map((i) => i.fullPath), ['docs/brand-new.txt']);
});

test('saved removal patterns validate, deduplicate, and persist only pattern strings', () => {
  const storage = createMemoryStorage();
  assert.deepEqual(loadSavedRemovalPatterns(storage), []);

  const saved = saveRemovalPatterns(['*.log', '*.LOG', 'temp/', '../bad', '  **/*.tmp  '], storage);
  assert.deepEqual(saved, ['*.log', 'temp/', '**/*.tmp']);
  assert.deepEqual(loadSavedRemovalPatterns(storage), ['*.log', 'temp/', '**/*.tmp']);

  assert.ok(validateNewRemovalPattern('').error);
  assert.ok(validateNewRemovalPattern('C:\\secret\\*').error);
  assert.equal(validateNewRemovalPattern('build/').pattern, 'build/');
});

test('computeZipChangeList reports removed, added, and replaced paths cleanly', () => {
  const original = new Set(['a.txt', 'b.txt', 'c.txt']);
  const current = new Set(['a.txt', 'c.txt', 'd.txt']);
  const replaced = new Set(['c.txt', 'd.txt']);

  assert.deepEqual(computeZipChangeList(original, current, replaced), {
    removed: ['b.txt'],
    added: ['d.txt'],
    replaced: ['c.txt'],
  });
});
