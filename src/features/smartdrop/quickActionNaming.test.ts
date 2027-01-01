import assert from 'node:assert/strict';
import test from 'node:test';
import { MAX_OUTPUT_FILENAME_BASE_LENGTH, splitFilenameParts } from '../../lib/fileNames';
import {
  buildFilesFromQuickActionResults,
  buildQuickActionZipName,
  buildSingleOutputFilename,
  getDefaultSuffixForAction,
  mimeForOutputExtension,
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
  assert.equal(normalizeSuffix('x'.repeat(80)).length, MAX_OUTPUT_FILENAME_BASE_LENGTH);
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
  assert.equal(buildSingleOutputFilename('images.pdf', 'merged', getDefaultSuffixForAction('pdf-merge'), 'pdf'), 'images-merged.pdf');
  assert.equal(buildSingleOutputFilename('invoice.pdf', 'merged', '-merged', 'pdf'), 'invoice-merged.pdf');
  assert.equal(buildSingleOutputFilename(undefined, 'images', 'pack', '.pdf'), 'images-pack.pdf');
  assert.equal(buildQuickActionZipName('compress-target', '-compressed'), 'quick-images-compressed.zip');
  assert.equal(buildQuickActionZipName('convert', ''), 'quick-images-converted.zip');
  assert.equal(buildQuickActionZipName('pdf-split', 'split'), 'quick-pdfs-split.zip');

  const clamped = buildSingleOutputFilename(`${'a'.repeat(80)}.pdf`, 'merged', '-merged', 'pdf');
  const { base, extension } = splitFilenameParts(clamped);
  assert.equal(extension, '.pdf');
  assert.equal(base.length, MAX_OUTPUT_FILENAME_BASE_LENGTH);
  assert.ok(base.endsWith('-merged'));
});

test('resolveQuickActionOutputNames clamps long stems to 60 chars while keeping suffixes and page numbers', () => {
  const longStem = 'b'.repeat(80);
  const [singleName] = resolveQuickActionOutputNames(
    [{ stem: longStem, ext: 'pdf', sourceName: `${longStem}.pdf` }],
    '-compressed'
  );
  const singleParts = splitFilenameParts(singleName);
  assert.equal(singleParts.extension, '.pdf');
  assert.equal(singleParts.base.length, MAX_OUTPUT_FILENAME_BASE_LENGTH);
  assert.ok(singleParts.base.endsWith('-compressed'));

  const [splitName] = resolveQuickActionOutputNames(
    [{ stem: longStem, ext: 'pdf', sourceName: `${longStem}.pdf`, pageNumber: 3, totalPages: 12 }],
    '-page'
  );
  const splitParts = splitFilenameParts(splitName);
  assert.equal(splitParts.extension, '.pdf');
  assert.equal(splitParts.base.length, MAX_OUTPUT_FILENAME_BASE_LENGTH);
  assert.ok(splitParts.base.endsWith('-page-03'));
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

test('pdf-to-images and create-zip produce clean output filenames, ZIP names, and ZIP MIME type', () => {
  const pageNames = resolveQuickActionOutputNames(
    [
      { stem: 'slides', ext: 'jpg', sourceName: 'slides.pdf', pageNumber: 1, totalPages: 3 },
      { stem: 'slides', ext: 'jpg', sourceName: 'slides.pdf', pageNumber: 2, totalPages: 3 },
    ],
    getDefaultSuffixForAction('pdf-to-images')
  );
  assert.deepEqual(pageNames, ['slides-page-01.jpg', 'slides-page-02.jpg']);

  assert.equal(getDefaultSuffixForAction('create-zip'), '');
  assert.deepEqual(
    resolveQuickActionOutputNames(
      [{ stem: 'files-archive', ext: 'zip', sourceName: 'doc.pdf' }],
      getDefaultSuffixForAction('create-zip')
    ),
    ['files-archive.zip']
  );

  assert.equal(buildQuickActionZipName('pdf-to-images', '-page'), 'quick-pdf-images-page.zip');
  assert.equal(buildQuickActionZipName('create-zip', ''), 'quick-bundle.zip');
  assert.equal(mimeForOutputExtension('zip'), 'application/zip');
});

