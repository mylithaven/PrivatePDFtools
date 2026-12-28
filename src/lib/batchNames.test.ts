import assert from 'node:assert/strict';
import test from 'node:test';
import { buildSuffixedFilename, dedupeOutputFilenames } from './batchNames';

test('buildSuffixedFilename creates clean suffixed names with explicit or preserved extensions', () => {
  assert.equal(buildSuffixedFilename('photo.png', '-compressed', '.jpg'), 'photo-compressed.jpg');
  assert.equal(buildSuffixedFilename('report.pdf', '-reversed'), 'report-reversed.pdf');
  assert.equal(buildSuffixedFilename('a/b:c?.png', '-clean', 'webp'), 'abc-clean.webp');
  assert.equal(buildSuffixedFilename('   ', '-out', '.pdf', 'doc'), 'doc-out.pdf');
});

test('dedupeOutputFilenames prevents case-insensitive collisions while keeping first casing', () => {
  const results = dedupeOutputFilenames(
    ['photo.jpg', 'scan.jpg', 'photo.jpg', 'Photo.jpg'],
    (name) => buildSuffixedFilename(name, '-compressed', '.jpg')
  );

  assert.deepEqual(results, [
    'photo-compressed.jpg',
    'scan-compressed.jpg',
    'photo-compressed-2.jpg',
    'Photo-compressed-3.jpg',
  ]);
});

test('dedupeOutputFilenames skips already-occupied numbered names and handles extensionless files', () => {
  const numbered = dedupeOutputFilenames(
    ['doc', 'doc-2', 'doc'],
    (name) => name
  );
  assert.deepEqual(numbered, ['doc', 'doc-2', 'doc-3']);

  const withFallback = dedupeOutputFilenames(['   ', '   '], (name) => name);
  assert.deepEqual(withFallback, ['file-1', 'file-2']);
});
