import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getSafeEntryDownloadName,
  getUncompressedSizeFromEntry,
  getUniqueEntryName,
  isEncryptedZipError,
  sanitizeZipFilename,
} from './zipHelpers';

test('sanitizeZipFilename strips invalid characters, ensures .zip extension, and falls back when empty', () => {
  assert.equal(sanitizeZipFilename(''), 'archive.zip');
  assert.equal(sanitizeZipFilename('   '), 'archive.zip');
  assert.equal(sanitizeZipFilename('photos'), 'photos.zip');
  assert.equal(sanitizeZipFilename('backup.ZIP'), 'backup.zip');
  assert.equal(sanitizeZipFilename('my<bad>:name?.zip'), 'mybadname.zip');
});

test('getSafeEntryDownloadName keeps only the leaf filename and sanitizes illegal characters', () => {
  assert.equal(getSafeEntryDownloadName('folder/sub/report.pdf'), 'report.pdf');
  assert.equal(getSafeEntryDownloadName('dir/bad:file*.txt'), 'bad_file_.txt');
  assert.equal(getSafeEntryDownloadName('///'), 'file');
});

test('getUniqueEntryName appends numeric suffixes case-insensitively before the extension', () => {
  const used = new Set<string>();
  assert.equal(getUniqueEntryName('doc.pdf', used), 'doc.pdf');
  assert.equal(getUniqueEntryName('DOC.pdf', used), 'DOC (2).pdf');
  assert.equal(getUniqueEntryName('doc.pdf', used), 'doc (3).pdf');
  assert.equal(getUniqueEntryName('README', used), 'README');
  assert.equal(getUniqueEntryName('readme', used), 'readme (2)');
  assert.equal(getUniqueEntryName('   ', used), 'file');
});

test('isEncryptedZipError detects encrypted/password/unsupported compression errors', () => {
  assert.equal(isEncryptedZipError(new Error('Encrypted zip are not supported')), true);
  assert.equal(isEncryptedZipError(new Error('Password required')), true);
  assert.equal(isEncryptedZipError(new Error('Unsupported compression method')), true);
  assert.equal(isEncryptedZipError(new Error('Network timeout')), false);
  assert.equal(isEncryptedZipError('password'), false);
});

test('getUncompressedSizeFromEntry validates internal JSZip size metadata', () => {
  assert.equal(getUncompressedSizeFromEntry({ _data: { uncompressedSize: 1024 } }), 1024);
  assert.equal(getUncompressedSizeFromEntry({ _data: { uncompressedSize: 0 } }), 0);
  assert.equal(getUncompressedSizeFromEntry({ _data: { uncompressedSize: -1 } }), null);
  assert.equal(getUncompressedSizeFromEntry({ _data: { uncompressedSize: NaN } }), null);
  assert.equal(getUncompressedSizeFromEntry(null), null);
});
