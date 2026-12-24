import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MIN_TEXT_PBKDF2_ITERATIONS,
  TEXT_ENVELOPE_PREFIX,
  buildLockedFileName,
  decryptFileBytes,
  decryptTextWithPassphrase,
  encryptFileBytes,
  encryptTextWithPassphrase,
  generateStrongFilePassword,
  isLockedFileHeader,
  looksLikeLockedText,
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

test('encryptTextWithPassphrase and decryptTextWithPassphrase round-trip Unicode with >= 600k iterations and random salt/IV', async () => {
  const secret = 'गोपनीय संदेश 🔐\nLine 2: recovery-code-9876';
  const passphrase = 'correct horse battery staple!';

  const cipherA = await encryptTextWithPassphrase(secret, passphrase);
  const cipherB = await encryptTextWithPassphrase(secret, passphrase);

  assert.ok(cipherA.startsWith(TEXT_ENVELOPE_PREFIX));
  assert.equal(looksLikeLockedText(cipherA), true);
  assert.equal(looksLikeLockedText('just plain text'), false);
  assert.notEqual(cipherA, cipherB);

  const envelopeBytes = Buffer.from(cipherA.slice(TEXT_ENVELOPE_PREFIX.length), 'base64');
  const storedIterations = envelopeBytes.readUInt32BE(6);
  assert.ok(storedIterations >= 600_000);
  assert.equal(storedIterations, MIN_TEXT_PBKDF2_ITERATIONS);

  // Decrypt line-wrapped copy to simulate email/chat wrapping
  const wrapped = cipherA.replace(/(.{40})/g, '$1\n');
  assert.equal(await decryptTextWithPassphrase(wrapped, passphrase), secret);
});

test('decryptTextWithPassphrase rejects wrong passphrase, tampering, invalid prefix, and low iterations', async () => {
  const encrypted = await encryptTextWithPassphrase('Top secret note', 'MyStrongPass#1');

  await assert.rejects(
    () => decryptTextWithPassphrase(encrypted, 'WrongPass#1'),
    (err: unknown) =>
      typeof err === 'object' &&
      err !== null &&
      'code' in err &&
      (err as { code: string }).code === 'WRONG_PASSWORD'
  );

  // Flip last byte in decoded ciphertext/tag
  const raw = Buffer.from(encrypted.slice(TEXT_ENVELOPE_PREFIX.length), 'base64');
  raw[raw.length - 1] ^= 0xff;
  const tampered = `${TEXT_ENVELOPE_PREFIX}${raw.toString('base64')}`;
  await assert.rejects(
    () => decryptTextWithPassphrase(tampered, 'MyStrongPass#1'),
    (err: unknown) =>
      typeof err === 'object' &&
      err !== null &&
      'code' in err &&
      (err as { code: string }).code === 'WRONG_PASSWORD'
  );

  await assert.rejects(() => decryptTextWithPassphrase('not-encrypted', 'MyStrongPass#1'));
  await assert.rejects(() => encryptTextWithPassphrase('abc', 'pass', { iterations: 100_000 }));
});

