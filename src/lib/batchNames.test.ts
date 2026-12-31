import assert from 'node:assert/strict';
import test from 'node:test';
import { buildSuffixedFilename, dedupeOutputFilenames } from './batchNames';
import { MAX_OUTPUT_FILENAME_BASE_LENGTH } from './fileNames';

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

test('buildSuffixedFilename clamps long bases to 60 chars while keeping action suffixes intact', () => {
  const longName = `${'a'.repeat(80)}.pdf`;
  const merged = buildSuffixedFilename(longName, '-merged', '.pdf');
  assert.equal(merged, `${'a'.repeat(53)}-merged.pdf`);
  assert.equal(merged.slice(0, -'.pdf'.length).length, MAX_OUTPUT_FILENAME_BASE_LENGTH);

  const compressed = buildSuffixedFilename(`${'x'.repeat(90)}.jpg`, '-compressed', '.jpg');
  assert.equal(compressed, `${'x'.repeat(49)}-compressed.jpg`);
  assert.equal(compressed.slice(0, -'.jpg'.length).length, MAX_OUTPUT_FILENAME_BASE_LENGTH);

  const boundaryDot = buildSuffixedFilename(`${'a'.repeat(52)}. extra.pdf`, '-merged', '.pdf');
  assert.equal(boundaryDot, `${'a'.repeat(52)}-merged.pdf`);

  const longFallback = buildSuffixedFilename('   ', '-merged', '.pdf', 'f'.repeat(80));
  assert.equal(longFallback, `${'f'.repeat(53)}-merged.pdf`);

  const longSuffix = buildSuffixedFilename('doc.pdf', `-${'s'.repeat(70)}`, '.pdf');
  assert.equal(longSuffix, `-${'s'.repeat(59)}.pdf`);
  assert.equal(longSuffix.slice(0, -'.pdf'.length).length, MAX_OUTPUT_FILENAME_BASE_LENGTH);
});

test('dedupeOutputFilenames keeps colliding clamped suffixed names unique', () => {
  const base = 'a'.repeat(80);
  const results = dedupeOutputFilenames(
    [`${base}.pdf`, `${base}.pdf`],
    (name) => buildSuffixedFilename(name, '-merged', '.pdf')
  );
  assert.deepEqual(results, [
    `${'a'.repeat(53)}-merged.pdf`,
    `${'a'.repeat(53)}-merged-2.pdf`,
  ]);
});
