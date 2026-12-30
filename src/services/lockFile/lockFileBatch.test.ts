import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildBatchLockedFileNames,
  dedupeRestoredFileNames,
  detectQueueMode,
} from '../../features/private/lockFile/lockFileBatchHelpers';
import { ToolkitError } from '../../lib/errors';
import { decryptFileBytes, encryptFileBytes } from './lockFileCrypto';
import { DEFAULT_PBKDF2_ITERATIONS } from './lockFileHelpers';

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

test('batch lock/unlock round trip for 3 files uses fresh distinct salt and IV per file', async () => {
  const passphrase = 'correct-horse-battery-staple-42';
  const fixtures = [
    {
      name: 'notes.txt',
      type: 'text/plain',
      bytes: new TextEncoder().encode('First confidential note with UTF-8: नमस्ते'),
    },
    {
      name: 'report.pdf',
      type: 'application/pdf',
      bytes: new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x37, 0x00, 0xff]),
    },
    {
      name: 'photo.bin',
      type: 'application/octet-stream',
      bytes: Uint8Array.from({ length: 256 }, (_, i) => i),
    },
  ];

  const encryptedList: Uint8Array[] = [];
  for (const item of fixtures) {
    const encrypted = await encryptFileBytes(
      item.bytes,
      { name: item.name, type: item.type },
      passphrase
    );
    const headerIterations = new DataView(
      encrypted.buffer,
      encrypted.byteOffset,
      encrypted.byteLength
    ).getUint32(8, false);
    assert.ok(headerIterations >= DEFAULT_PBKDF2_ITERATIONS);
    encryptedList.push(encrypted);
  }

  // Header layout: 8-byte magic + 4-byte iterations + 16-byte salt [12..28] + 12-byte IV [28..40]
  const salts = encryptedList.map((buf) => toHex(buf.subarray(12, 28)));
  const ivs = encryptedList.map((buf) => toHex(buf.subarray(28, 40)));
  assert.equal(new Set(salts).size, 3, 'Each encrypted file must have a fresh distinct salt');
  assert.equal(new Set(ivs).size, 3, 'Each encrypted file must have a fresh distinct IV');

  for (let i = 0; i < fixtures.length; i += 1) {
    const restored = await decryptFileBytes(encryptedList[i], passphrase);
    assert.equal(restored.name, fixtures[i].name);
    assert.equal(restored.type, fixtures[i].type);
    assert.deepEqual(restored.bytes, fixtures[i].bytes);
  }
});

test('wrong passphrase throws WRONG_PASSWORD without leaking either passphrase', async () => {
  const rightPassphrase = 'ultra-secret-correct-pass-99';
  const wrongPassphrase = 'wrong-guess-passphrase-77';
  const encrypted = await encryptFileBytes(
    new TextEncoder().encode('sensitive payload'),
    { name: 'secret.txt', type: 'text/plain' },
    rightPassphrase
  );

  await assert.rejects(
    () => decryptFileBytes(encrypted, wrongPassphrase),
    (err: unknown) => {
      assert.ok(err instanceof ToolkitError);
      assert.equal(err.code, 'WRONG_PASSWORD');
      assert.equal(err.message.includes(rightPassphrase), false);
      assert.equal(err.message.includes(wrongPassphrase), false);
      return true;
    }
  );
});

test('batch helpers deduplicate locked and restored names and detect queue mode', () => {
  assert.deepEqual(
    buildBatchLockedFileNames(['doc.pdf', 'doc.pdf', 'archive.locked']),
    ['doc.pdf.locked', 'doc.pdf-2.locked', 'archive.locked']
  );

  assert.deepEqual(
    dedupeRestoredFileNames(['report.pdf', 'report.pdf', 'REPORT.PDF', '']),
    ['report.pdf', 'report-2.pdf', 'REPORT-3.PDF', 'unlocked-file']
  );

  assert.equal(detectQueueMode([false, false, false]), 'lock');
  assert.equal(detectQueueMode([true, true]), 'unlock');
  assert.equal(detectQueueMode([true, false]), null);
  assert.equal(detectQueueMode([true, null]), null);
  assert.equal(detectQueueMode([]), null);
});
