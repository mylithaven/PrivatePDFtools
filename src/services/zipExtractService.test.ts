import assert from 'node:assert/strict';
import test from 'node:test';
import { ToolkitError } from '../lib/errors';
import {
  MAX_ZIP_ENTRIES,
  MAX_ZIP_UNPACKED_BYTES,
  WARN_ZIP_UNPACKED_BYTES,
  deduplicateExtractedFileName,
  detectEntryKindByPath,
  evaluateZipSafety,
  extractEntries,
  listZip,
  sanitizeExtractedFileName,
  saveSelectionAsZip,
} from './zipExtractService';
import { loadJSZip } from './zipService';

async function buildZipBytes(
  entries: ReadonlyArray<{ path: string; content?: string | Uint8Array; folder?: boolean }>
): Promise<Uint8Array> {
  const JSZip = await loadJSZip();
  const zip = new JSZip();
  for (const entry of entries) {
    if (entry.folder) {
      zip.folder(entry.path);
    } else {
      zip.file(entry.path, entry.content ?? '');
    }
  }
  return zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
}

function makeEncryptedHeaderBytes(): Uint8Array {
  // Minimal local file header with general-purpose encryption bit (bit 0) set.
  const bytes = new Uint8Array(34);
  const view = new DataView(bytes.buffer);
  view.setUint32(0, 0x04034b50, true); // Local file header signature
  view.setUint16(6, 0x0001, true); // Bit 0 = traditional ZipCrypto encrypted
  return bytes;
}

test('sanitizeExtractedFileName flattens safe paths, strips invalid chars, and rejects unsafe paths', () => {
  assert.equal(sanitizeExtractedFileName('docs/2026/report.pdf'), 'report.pdf');
  assert.equal(sanitizeExtractedFileName('folder/bad:name*?.txt'), 'badname.txt');
  assert.equal(sanitizeExtractedFileName('folder/:::.pdf'), 'file.pdf');
  assert.equal(sanitizeExtractedFileName('notes/README'), 'README');

  for (const unsafe of [
    '',
    '../secret.txt',
    'a/../../secret.txt',
    '/etc/passwd',
    'C:secret.txt',
    'folder\\file.txt',
    'bad\0name.txt',
  ]) {
    assert.throws(
      () => sanitizeExtractedFileName(unsafe),
      (err: unknown) => err instanceof ToolkitError && err.code === 'INVALID_FILE',
      `Expected INVALID_FILE for "${unsafe}"`
    );
  }
});

test('deduplicateExtractedFileName renames duplicate names case-insensitively', () => {
  const used = new Set<string>();
  assert.equal(deduplicateExtractedFileName('note.txt', used), 'note.txt');
  assert.equal(deduplicateExtractedFileName('note.txt', used), 'note (2).txt');
  assert.equal(deduplicateExtractedFileName('NOTE.TXT', used), 'NOTE (3).TXT');
  assert.equal(deduplicateExtractedFileName('README', used), 'README');
  assert.equal(deduplicateExtractedFileName('README', used), 'README (2)');
});

test('evaluateZipSafety enforces 2,000 entries, 300 MB warning, and 1 GB hard stop with fake sizes', () => {
  const okEntries = Array.from({ length: MAX_ZIP_ENTRIES }, () => ({ isFolder: false, size: 10 }));
  assert.equal(evaluateZipSafety(okEntries).warning, null);

  assert.throws(
    () =>
      evaluateZipSafety(
        Array.from({ length: MAX_ZIP_ENTRIES + 1 }, () => ({ isFolder: false, size: 1 }))
      ),
    (err: unknown) =>
      err instanceof ToolkitError &&
      err.code === 'FILE_TOO_LARGE' &&
      err.message.includes('2,000')
  );

  // Exactly 300 MB does not warn; 300 MB + 1 B warns.
  assert.equal(
    evaluateZipSafety([{ isFolder: false, size: WARN_ZIP_UNPACKED_BYTES }]).warning,
    null
  );
  const warned = evaluateZipSafety([{ isFolder: false, size: WARN_ZIP_UNPACKED_BYTES + 1 }]);
  assert.ok(warned.warning && warned.warning.includes('300 MB'));

  // Folders do not count toward unpacked bytes.
  assert.equal(
    evaluateZipSafety([
      { isFolder: true, size: MAX_ZIP_UNPACKED_BYTES + 100 },
      { isFolder: false, size: 100 },
    ]).totalUnpackedBytes,
    100
  );

  // Exactly 1 GB warns but does not throw; 1 GB + 1 B stops with a clear error.
  assert.ok(
    evaluateZipSafety([{ isFolder: false, size: MAX_ZIP_UNPACKED_BYTES }]).warning
  );
  assert.throws(
    () => evaluateZipSafety([{ isFolder: false, size: MAX_ZIP_UNPACKED_BYTES + 1 }]),
    (err: unknown) =>
      err instanceof ToolkitError &&
      err.code === 'FILE_TOO_LARGE' &&
      err.message.includes('1 GB')
  );
});

test('listZip rejects encrypted ZIPs with a clear error and no file names', async () => {
  const encrypted = makeEncryptedHeaderBytes();
  await assert.rejects(
    () => listZip(encrypted),
    (err: unknown) =>
      err instanceof ToolkitError &&
      err.code === 'UNSUPPORTED_FORMAT' &&
      err.message.toLowerCase().includes('encrypted')
  );
});

test('listZip lists nested ZIPs without opening them and reports counts per kind', async () => {
  const nestedZipBytes = await buildZipBytes([
    { path: 'inside-nested/secret.txt', content: 'hidden inside nested zip' },
  ]);
  const outerZipBytes = await buildZipBytes([
    { path: 'docs/', folder: true },
    { path: 'docs/a.pdf', content: '%PDF-1.4 sample' },
    { path: 'photos/pic.png', content: new Uint8Array([1, 2, 3, 4]) },
    { path: 'nested/inner.zip', content: nestedZipBytes },
  ]);

  const listed = await listZip(outerZipBytes);
  assert.equal(listed.folderCount, 3); // docs/, photos/, nested/ (JSZip creates parent folder entries)
  assert.equal(listed.fileCount, 3);
  assert.equal(listed.countsByKind.pdf, 1);
  assert.equal(listed.countsByKind.image, 1);
  assert.equal(listed.countsByKind.zip, 1);
  assert.equal(listed.countsByKind.text, 0);
  assert.equal(listed.entries.some((e) => e.path.includes('secret.txt')), false);
  assert.equal(detectEntryKindByPath('nested/inner.zip'), 'zip');

  // Extracting a nested ZIP returns raw untouched bytes, not unpacked contents.
  const extracted = await extractEntries(outerZipBytes, ['nested/inner.zip']);
  assert.equal(extracted.length, 1);
  assert.equal(extracted[0].name, 'inner.zip');
  assert.deepEqual(new Uint8Array(await extracted[0].arrayBuffer()), nestedZipBytes);
});

test('round trip: listZip, extractEntries with duplicate renaming, and saveSelectionAsZip', async () => {
  const sourceZip = await buildZipBytes([
    { path: 'a/note.txt', content: 'first note' },
    { path: 'b/note.txt', content: 'second note' },
    { path: 'docs/guide.pdf', content: '%PDF-1.4 guide' },
    { path: 'misc/ignore.bin', content: new Uint8Array([9, 8, 7]) },
  ]);

  const listed = await listZip(sourceZip);
  assert.equal(listed.fileCount, 4);
  assert.equal(listed.warning, null);

  const progressValues: number[] = [];
  const extracted = await extractEntries(
    sourceZip,
    ['a/note.txt', 'b/note.txt', 'docs/guide.pdf'],
    (pct) => progressValues.push(pct)
  );

  assert.deepEqual(
    extracted.map((f) => f.name),
    ['note.txt', 'note (2).txt', 'guide.pdf']
  );
  assert.equal(await extracted[0].text(), 'first note');
  assert.equal(await extracted[1].text(), 'second note');
  assert.equal(await extracted[2].text(), '%PDF-1.4 guide');
  assert.equal(progressValues[progressValues.length - 1], 100);

  const selectedBlob = await saveSelectionAsZip(sourceZip, ['b/note.txt', 'docs/guide.pdf']);
  assert.equal(selectedBlob.type, 'application/zip');

  const reListed = await listZip(selectedBlob);
  assert.deepEqual(
    reListed.entries.filter((e) => !e.isFolder).map((e) => e.path),
    ['b/note.txt', 'docs/guide.pdf']
  );

  const reExtracted = await extractEntries(selectedBlob, ['b/note.txt', 'docs/guide.pdf']);
  assert.equal(await reExtracted[0].text(), 'second note');
  assert.equal(await reExtracted[1].text(), '%PDF-1.4 guide');

  await assert.rejects(
    () => saveSelectionAsZip(sourceZip, ['missing/nope.txt']),
    (err: unknown) => err instanceof ToolkitError && err.code === 'INVALID_FILE'
  );
});
