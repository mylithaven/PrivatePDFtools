import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  buildEditableDownloadFilename,
  getBaseName,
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
