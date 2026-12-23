import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildLockedFileName,
  decryptFileBytes,
  encryptFileBytes,
  generateStrongFilePassword,
  isLockedFileHeader,
  peekIsLockedFile,
  sanitizeRestoredFileName,
} from '../services/lockFileService';

test('encryptFileBytes and decryptFileBytes round-trip arbitrary binary data and Unicode metadata', async () => {
  const sampleBytes = new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0x00, 0x11, 0xff, 0x42, 0x99]);
  const meta = {
    name: 'दस्तावेज-report (1).docx',
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  };

  const encrypted = await encryptFileBytes(sampleBytes, meta, 'StrongPass!987', {
    iterations: 100_000,
  });

  assert.equal(isLockedFileHeader(encrypted), true);
  assert.ok(encrypted.byteLength > sampleBytes.byteLength + 40);

  const decrypted = await decryptFileBytes(encrypted, 'StrongPass!987');
  assert.deepEqual(decrypted.bytes, sampleBytes);
  assert.equal(decrypted.name, meta.name);
  assert.equal(decrypted.type, meta.type);
});

test('decryptFileBytes rejects wrong password and detects header or ciphertext tampering', async () => {
  const sampleBytes = new TextEncoder().encode('Confidential PDF or Word contents');
  const encrypted = await encryptFileBytes(
    sampleBytes,
    { name: 'contract.pdf', type: 'application/pdf' },
    'CorrectHorseBattery',
    { iterations: 100_000 }
  );

  await assert.rejects(
    () => decryptFileBytes(encrypted, 'WrongPassword'),
    (err: unknown) =>
      typeof err === 'object' &&
      err !== null &&
      'code' in err &&
      (err as { code: string }).code === 'WRONG_PASSWORD'
  );

  // Flip a byte in the ciphertext (authenticated AES-GCM tag should fail)
  const tamperedCiphertext = new Uint8Array(encrypted);
  tamperedCiphertext[tamperedCiphertext.byteLength - 1] ^= 0xff;
  await assert.rejects(
    () => decryptFileBytes(tamperedCiphertext, 'CorrectHorseBattery'),
    (err: unknown) =>
      typeof err === 'object' &&
      err !== null &&
      'code' in err &&
      (err as { code: string }).code === 'WRONG_PASSWORD'
  );

  // Flip a byte in the IV header (AAD binds header, so authentication must fail)
  const tamperedHeader = new Uint8Array(encrypted);
  tamperedHeader[30] ^= 0x01;
  await assert.rejects(
    () => decryptFileBytes(tamperedHeader, 'CorrectHorseBattery'),
    (err: unknown) =>
      typeof err === 'object' &&
      err !== null &&
      'code' in err &&
      (err as { code: string }).code === 'WRONG_PASSWORD'
  );
});

test('decryptFileBytes rejects plain non-locked files and sanitizes restored paths', async () => {
  const notLocked = new TextEncoder().encode('%PDF-1.4\nplain unencrypted pdf');
  assert.equal(isLockedFileHeader(notLocked), false);

  await assert.rejects(
    () => decryptFileBytes(notLocked, 'AnyPass'),
    (err: unknown) =>
      typeof err === 'object' &&
      err !== null &&
      'code' in err &&
      (err as { code: string }).code === 'INVALID_FILE'
  );

  assert.equal(sanitizeRestoredFileName('../../folder/secret?.docx'), 'secret.docx');
  assert.equal(buildLockedFileName('tax-2026.pdf'), 'tax-2026.pdf.locked');
  assert.equal(buildLockedFileName('tax-2026.pdf', 'my-backup'), 'my-backup.locked');

  const pw = generateStrongFilePassword(24);
  assert.equal(pw.length, 24);
});

test('peekIsLockedFile detects PTLOCK01 header on File objects', async () => {
  const encrypted = await encryptFileBytes(
    new Uint8Array([1, 2, 3, 4]),
    { name: 'notes.txt', type: 'text/plain' },
    'pass1234',
    { iterations: 100_000 }
  );
  const lockedFile = new File([encrypted.buffer as ArrayBuffer], 'notes.txt.locked', {
    type: 'application/octet-stream',
  });
  const plainFile = new File(['hello world'], 'notes.txt', { type: 'text/plain' });

  assert.equal(await peekIsLockedFile(lockedFile), true);
  assert.equal(await peekIsLockedFile(plainFile), false);
});
