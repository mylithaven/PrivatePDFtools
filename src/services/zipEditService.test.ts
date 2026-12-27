import assert from 'node:assert/strict';
import test from 'node:test';
import JSZip from 'jszip';
import {
  addFilesToZip,
  computeZipTotals,
  exportEditedZip,
  listZipEntries,
  openZipForEdit,
  removeZipEntries,
} from './zipEditService';

async function buildSampleZipBytes(): Promise<Uint8Array> {
  const zip = new JSZip();
  zip.file('README.md', '# Sample archive\n');
  zip.file('docs/guide.txt', 'Guide content '.repeat(40));
  zip.file('docs/temp.log', 'Temporary log line');
  zip.file('cache/a.tmp', 'aaa');
  zip.file('cache/nested/b.tmp', 'bbb');
  zip.file('empty.txt', '');
  return zip.generateAsync({
    type: 'uint8array',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });
}

function buildEncryptedFlagZipBytes(method = 0): Uint8Array {
  const name = new TextEncoder().encode('secret.txt');
  const bytes = new Uint8Array(30 + name.length + 46 + name.length + 22);
  const view = new DataView(bytes.buffer);

  // Local file header
  view.setUint32(0, 0x04034b50, true);
  view.setUint16(4, 20, true);
  view.setUint16(6, 0x0001, true); // encrypted flag
  view.setUint16(8, method, true);
  view.setUint16(26, name.length, true);
  bytes.set(name, 30);

  const cdOffset = 30 + name.length;
  // Central directory header
  view.setUint32(cdOffset, 0x02014b50, true);
  view.setUint16(cdOffset + 4, 20, true);
  view.setUint16(cdOffset + 6, 20, true);
  view.setUint16(cdOffset + 8, 0x0001, true); // encrypted flag
  view.setUint16(cdOffset + 10, method, true);
  view.setUint16(cdOffset + 28, name.length, true);
  view.setUint32(cdOffset + 42, 0, true);
  bytes.set(name, cdOffset + 46);

  const eocdOffset = cdOffset + 46 + name.length;
  const cdSize = 46 + name.length;
  view.setUint32(eocdOffset, 0x06054b50, true);
  view.setUint16(eocdOffset + 8, 1, true);
  view.setUint16(eocdOffset + 10, 1, true);
  view.setUint32(eocdOffset + 12, cdSize, true);
  view.setUint32(eocdOffset + 16, cdOffset, true);
  return bytes;
}

test('openZipForEdit lists entries with sizes, dates, and folder flags and computes totals', async () => {
  const bytes = await buildSampleZipBytes();
  const session = await openZipForEdit(bytes);
  const entries = listZipEntries(session);

  const readme = entries.find((e) => e.path === 'README.md');
  assert.ok(readme);
  assert.equal(readme.isFolder, false);
  assert.equal(readme.size, '# Sample archive\n'.length);
  assert.ok(readme.date instanceof Date);

  const empty = entries.find((e) => e.path === 'empty.txt');
  assert.ok(empty);
  assert.equal(empty.size, 0);

  const totals = computeZipTotals(entries);
  assert.equal(totals.fileCount, 6);
  assert.ok(totals.totalSize > 500);
  assert.ok(totals.totalCompressedSize < totals.totalSize);
  assert.equal(session.originalArchiveBytes, bytes.byteLength);
});

test('openZipForEdit rejects ZipCrypto and WinZip AES encrypted ZIPs cleanly', async () => {
  await assert.rejects(
    () => openZipForEdit(buildEncryptedFlagZipBytes(0)),
    /encrypted or password-protected/i
  );
  await assert.rejects(
    () => openZipForEdit(buildEncryptedFlagZipBytes(99)),
    /encrypted or password-protected/i
  );
});

test('round trip: open, remove by path/folder/pattern, add to target folder, export, reopen and compare', async () => {
  const originalBytes = await buildSampleZipBytes();
  const session = await openZipForEdit(originalBytes);
  const beforeTotal = session.originalTotals.totalSize;

  const removal = removeZipEntries(session, {
    paths: ['empty.txt', 'missing.txt'],
    folders: ['cache/'],
    patterns: ['**/*.log'],
  });
  assert.deepEqual(
    removal.removedPaths,
    ['cache/', 'cache/a.tmp', 'cache/nested/', 'cache/nested/b.tmp', 'docs/temp.log', 'empty.txt']
  );
  assert.equal(removal.skippedCount, 1);

  const added = addFilesToZip(
    session,
    [{ name: 'summary.txt', data: 'Final summary text' }],
    'notes/final'
  );
  assert.deepEqual(added.addedPaths, ['notes/final/summary.txt']);

  const progressValues: number[] = [];
  const exported = await exportEditedZip(session, {
    compressionLevel: 9,
    onProgress: (pct) => progressValues.push(pct),
  });

  assert.equal(exported.totalSizeBefore, beforeTotal);
  assert.ok(exported.totalSizeAfter < exported.totalSizeBefore);
  assert.ok(exported.compressedSizeAfter > 0);
  assert.ok(exported.archiveBytesAfter > 0);
  assert.equal(progressValues[0], 0);
  assert.equal(progressValues[progressValues.length - 1], 100);

  // Reopen exported bytes and compare exact file set and contents.
  const reopened = await openZipForEdit(exported.bytes);
  const reopenedFiles = listZipEntries(reopened)
    .filter((e) => !e.isFolder)
    .map((e) => e.path);

  assert.deepEqual(reopenedFiles, ['docs/guide.txt', 'notes/final/summary.txt', 'README.md']);
  const summaryText = await reopened.zip.file('notes/final/summary.txt')?.async('string');
  assert.equal(summaryText, 'Final summary text');
  assert.equal(reopened.originalTotals.totalSize, exported.totalSizeAfter);
});
