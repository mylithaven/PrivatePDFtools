import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  buildEditableDownloadFilename,
  clampFilenameBase,
  getBaseName,
  MAX_OUTPUT_FILENAME_BASE_LENGTH,
  splitFilenameParts,
} from './fileNames';

test('splitFilenameParts separates base name and fixed extension', () => {
  assert.deepEqual(splitFilenameParts('report.pdf'), {
    base: 'report',
    extension: '.pdf',
  });
  assert.deepEqual(splitFilenameParts('archive.tar.gz'), {
    base: 'archive.tar',
    extension: '.gz',
  });
  assert.deepEqual(splitFilenameParts('secret.docx.locked'), {
    base: 'secret.docx',
    extension: '.locked',
  });
  assert.deepEqual(splitFilenameParts('README'), {
    base: 'README',
    extension: '',
  });
  assert.deepEqual(splitFilenameParts('.gitignore'), {
    base: '.gitignore',
    extension: '',
  });
  assert.deepEqual(splitFilenameParts('trailing.'), {
    base: 'trailing.',
    extension: '',
  });
  assert.deepEqual(splitFilenameParts('  spaced.png  '), {
    base: 'spaced',
    extension: '.png',
  });
});

test('buildEditableDownloadFilename keeps extension fixed and sanitises invalid chars', () => {
  assert.equal(
    buildEditableDownloadFilename('final-report', 'report.pdf'),
    'final-report.pdf'
  );
  assert.equal(
    buildEditableDownloadFilename('my<bad>:file*name?"here\\/', 'report.pdf'),
    'mybadfilenamehere.pdf'
  );
  assert.equal(
    buildEditableDownloadFilename('notes\x00\x1f-v2', 'report.pdf'),
    'notes-v2.pdf'
  );
  assert.equal(
    buildEditableDownloadFilename('notes.v2', 'report.pdf'),
    'notes.v2.pdf'
  );
  assert.equal(
    buildEditableDownloadFilename('summary.pdf', 'report.pdf'),
    'summary.pdf'
  );
  assert.equal(
    buildEditableDownloadFilename('summary.PDF', 'report.pdf'),
    'summary.pdf'
  );
  assert.equal(
    buildEditableDownloadFilename('summary.pdf:', 'report.pdf'),
    'summary.pdf'
  );
  assert.equal(
    buildEditableDownloadFilename('doc.docx', 'old.docx.locked'),
    'doc.docx.locked'
  );
  assert.equal(
    buildEditableDownloadFilename('doc.docx.locked', 'old.docx.locked'),
    'doc.docx.locked'
  );
  assert.equal(
    buildEditableDownloadFilename('my*notes.v1', 'README'),
    'mynotes.v1'
  );
});

test('buildEditableDownloadFilename falls back to automatic name when empty or invalid', () => {
  assert.equal(buildEditableDownloadFilename('', 'report.pdf'), 'report.pdf');
  assert.equal(buildEditableDownloadFilename('   ', 'report.pdf'), 'report.pdf');
  assert.equal(
    buildEditableDownloadFilename('<>:"/\\|?*\x00\x1f', 'report.pdf'),
    'report.pdf'
  );
  assert.equal(buildEditableDownloadFilename('.', 'report.pdf'), 'report.pdf');
  assert.equal(buildEditableDownloadFilename('..', 'report.pdf'), 'report.pdf');
  assert.equal(buildEditableDownloadFilename('.pdf', 'report.pdf'), 'report.pdf');
  assert.equal(buildEditableDownloadFilename('   ', 'README'), 'README');
});

test('getBaseName sanitises and respects explicit extension and fallback', () => {
  assert.equal(
    getBaseName('bad:name?.pdf', { extension: '.pdf', sanitize: true }),
    'badname'
  );
  assert.equal(
    getBaseName(':::.pdf', { extension: '.pdf', sanitize: true, fallback: 'doc' }),
    'doc'
  );
});

test('clampFilenameBase enforces 60-char limit, strips invalid chars/trailing dots, and preserves surrogate pairs', () => {
  assert.equal(MAX_OUTPUT_FILENAME_BASE_LENGTH, 60);
  assert.equal(clampFilenameBase('short-name'), 'short-name');
  assert.equal(clampFilenameBase('a'.repeat(80)).length, 60);
  assert.equal(clampFilenameBase(`bad:name*${'x'.repeat(70)}`).length, 60);
  assert.equal(clampFilenameBase(`${'a'.repeat(58)}.  `), 'a'.repeat(58));
  assert.equal(clampFilenameBase('report...   '), 'report');
  assert.equal(clampFilenameBase('a'.repeat(59) + '📄extra'), 'a'.repeat(59) + '📄');
  assert.equal(clampFilenameBase('anything', 0), '');
});

test('buildEditableDownloadFilename clamps base to 60 chars while keeping fixed extension intact', () => {
  const longBase = 'b'.repeat(75);
  assert.equal(
    buildEditableDownloadFilename(longBase, 'report.pdf'),
    `${'b'.repeat(60)}.pdf`
  );
  assert.equal(
    buildEditableDownloadFilename(`${'c'.repeat(59)} .ignored`, 'report.pdf'),
    `${'c'.repeat(59)}.pdf`
  );
  assert.equal(
    buildEditableDownloadFilename(longBase, 'secret.docx.locked'),
    `${'b'.repeat(60)}.locked`
  );
  assert.equal(
    buildEditableDownloadFilename(longBase, 'README'),
    'b'.repeat(60)
  );
});
