import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildFilesFromQuickActionResults,
  buildQuickActionZipName,
  buildSingleOutputFilename,
  dedupeOutputNames,
  getDefaultSuffixForAction,
  normalizeSuffix,
  resolveQuickActionOutputNames,
  type QuickActionOutputItemMeta,
} from './quickActionNaming';

function assertAllUniqueCaseInsensitive(names: readonly string[]) {
  const lower = names.map((n) => n.toLowerCase());
  assert.equal(new Set(lower).size, names.length, `Expected unique names, got: ${names.join(', ')}`);
}

test('normalizeSuffix sanitizes unsafe characters and ensures clean separators', () => {
  assert.equal(normalizeSuffix(''), '');
  assert.equal(normalizeSuffix('   '), '');
  assert.equal(normalizeSuffix('compressed'), '-compressed');
  assert.equal(normalizeSuffix('-compressed'), '-compressed');
  assert.equal(normalizeSuffix('_small'), '_small');
  assert.equal(normalizeSuffix('  web/v2?*  '), '-webv2');
});

test('dedupeOutputNames produces zero duplicates across matching stems and cases', () => {
  const result = dedupeOutputNames([
    'photo.jpg',
    'photo.jpg',
    'PHOTO.JPG',
    'photo-2.jpg',
    'photo.jpg',
  ]);

  assertAllUniqueCaseInsensitive(result);
  assert.deepEqual(result, [
    'photo.jpg',
    'photo-2.jpg',
    'PHOTO-3.JPG',
    'photo-2-2.jpg',
    'photo-4.jpg',
  ]);
});

test('resolveQuickActionOutputNames prevents duplicates when converting mixed extensions to same format', () => {
  const items: QuickActionOutputItemMeta[] = [
    { stem: 'avatar', ext: 'webp', sourceName: 'avatar.png' },
    { stem: 'avatar', ext: 'webp', sourceName: 'avatar.jpg' },
    { stem: 'Avatar', ext: 'webp', sourceName: 'Avatar.bmp' },
  ];

  const converted = resolveQuickActionOutputNames(items, '');
  assertAllUniqueCaseInsensitive(converted);
  assert.deepEqual(converted, ['avatar.webp', 'avatar-2.webp', 'Avatar-3.webp']);

  const withCustomSuffix = resolveQuickActionOutputNames(items, 'small');
  assertAllUniqueCaseInsensitive(withCustomSuffix);
  assert.deepEqual(withCustomSuffix, [
    'avatar-small.webp',
    'avatar-small-2.webp',
    'Avatar-small-3.webp',
  ]);
});

test('resolveQuickActionOutputNames numbers split PDF pages cleanly and prevents collisions across PDFs', () => {
  const items: QuickActionOutputItemMeta[] = [
    { stem: 'report', ext: 'pdf', sourceName: 'report.pdf', pageNumber: 1, totalPages: 2 },
    { stem: 'report', ext: 'pdf', sourceName: 'report.pdf', pageNumber: 2, totalPages: 2 },
    { stem: 'report', ext: 'pdf', sourceName: 'report.pdf', pageNumber: 1, totalPages: 12 },
    { stem: 'Report', ext: 'pdf', sourceName: 'Report.pdf', pageNumber: 2, totalPages: 2 },
  ];

  const withDefaultSuffix = resolveQuickActionOutputNames(
    items,
    getDefaultSuffixForAction('pdf-split')
  );
  assertAllUniqueCaseInsensitive(withDefaultSuffix);
  assert.deepEqual(withDefaultSuffix, [
    'report-page-01.pdf',
    'report-page-02.pdf',
    'report-page-01-2.pdf',
    'Report-page-02-2.pdf',
  ]);

  const withEmptySuffix = resolveQuickActionOutputNames(items, '');
  assertAllUniqueCaseInsensitive(withEmptySuffix);
  assert.deepEqual(withEmptySuffix, [
    'report-01.pdf',
    'report-02.pdf',
    'report-01-2.pdf',
    'Report-02-2.pdf',
  ]);
});

test('buildSingleOutputFilename and buildQuickActionZipName produce clean, safe names', () => {
  assert.equal(buildSingleOutputFilename('invoice.pdf', 'merged', '-merged', 'pdf'), 'invoice-merged.pdf');
  assert.equal(buildSingleOutputFilename(undefined, 'images', 'pack', '.pdf'), 'images-pack.pdf');
  assert.equal(buildQuickActionZipName('compress-target', '-compressed'), 'quick-images-compressed.zip');
  assert.equal(buildQuickActionZipName('convert', ''), 'quick-images-converted.zip');
  assert.equal(buildQuickActionZipName('pdf-split', 'split'), 'quick-pdfs-split.zip');
});

test('buildFilesFromQuickActionResults builds deduplicated File objects for handoff', () => {
  const files = buildFilesFromQuickActionResults(
    [
      {
        stem: 'doc',
        ext: 'pdf',
        sourceName: 'doc.pdf',
        blob: new Blob(['a'], { type: 'application/pdf' }),
      },
      {
        stem: 'doc',
        ext: 'pdf',
        sourceName: 'doc.pdf',
        blob: new Blob(['b']),
      },
    ],
    '-compressed'
  );

  assert.equal(files.length, 2);
  assert.equal(files[0].name, 'doc-compressed.pdf');
  assert.equal(files[1].name, 'doc-compressed-2.pdf');
  assert.equal(files[0].type, 'application/pdf');
  assert.equal(files[1].type, 'application/pdf');
});
