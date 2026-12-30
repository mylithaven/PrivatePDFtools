import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_PBKDF2_ITERATIONS,
  MIN_PBKDF2_ITERATIONS,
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
import {
  HEADER_LENGTH,
  IV_LENGTH,
  MAGIC_BYTES,
  META_LENGTH_BYTES,
  SALT_LENGTH,
  deriveAesKey,
  toExactArrayBuffer,
} from '../services/lockFile/lockFileHelpers';
import { ToolkitError } from './errors';

function readFileIterations(encrypted: Uint8Array): number {
  return new DataView(encrypted.buffer, encrypted.byteOffset, encrypted.byteLength).getUint32(
    8,
    false
  );
}

async function createLegacyLockedFile(
  fileBytes: Uint8Array,
  meta: { name: string; type: string },
  password: string,
  iterations: number
): Promise<Uint8Array> {
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(IV_LENGTH));
  const header = new Uint8Array(HEADER_LENGTH);
  header.set(MAGIC_BYTES, 0);
  new DataView(header.buffer).setUint32(8, iterations, false);
  header.set(salt, 12);
  header.set(iv, 28);

  const metaBytes = new TextEncoder().encode(JSON.stringify(meta));
  const payload = new Uint8Array(META_LENGTH_BYTES + metaBytes.byteLength + fileBytes.byteLength);
  new DataView(payload.buffer).setUint32(0, metaBytes.byteLength, false);
  payload.set(metaBytes, META_LENGTH_BYTES);
  payload.set(fileBytes, META_LENGTH_BYTES + metaBytes.byteLength);

  const key = await deriveAesKey(password, salt, iterations, ['encrypt']);
  const encryptedBuf = await globalThis.crypto.subtle.encrypt(
    {
      name: 'AES-GCM',
      iv: toExactArrayBuffer(iv),
      additionalData: toExactArrayBuffer(header),
    },
    key,
    toExactArrayBuffer(payload)
  );
  const ciphertext = new Uint8Array(encryptedBuf);
  const output = new Uint8Array(HEADER_LENGTH + ciphertext.byteLength);
  output.set(header, 0);
  output.set(ciphertext, HEADER_LENGTH);
  return output;
}

function assertNoPassphraseLeak(err: unknown, secrets: string[]): void {
  assert.ok(err instanceof ToolkitError);
  for (const secret of secrets) {
    assert.equal(err.message.includes(secret), false, 'Error message leaked passphrase');
    assert.equal(err.friendlyMessage.includes(secret), false, 'Friendly message leaked passphrase');
  }
}

test('encryptFileBytes enforces at least DEFAULT_PBKDF2_ITERATIONS (600,000) and rejects lower values without leaking passphrase', async () => {
  const sampleBytes = new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0x00, 0x11, 0xff, 0x42, 0x99]);
  const meta = {
    name: 'दस्तावेज-report (1).docx',
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  };
  const passphrase = 'StrongPass!987-unique-secret';

  assert.equal(DEFAULT_PBKDF2_ITERATIONS, 600_000);
  assert.equal(MIN_PBKDF2_ITERATIONS, 100_000);

  for (const badIterations of [0, -100, MIN_PBKDF2_ITERATIONS, 599_999, 600_000.5, 5_000_001]) {
    await assert.rejects(
      () => encryptFileBytes(sampleBytes, meta, passphrase, { iterations: badIterations }),
      (err: unknown) => {
        assertNoPassphraseLeak(err, [passphrase]);
        return true;
      }
    );
  }

  const encrypted = await encryptFileBytes(sampleBytes, meta, passphrase);
  assert.equal(isLockedFileHeader(encrypted), true);
  assert.ok(readFileIterations(encrypted) >= DEFAULT_PBKDF2_ITERATIONS);
  assert.equal(readFileIterations(encrypted), DEFAULT_PBKDF2_ITERATIONS);
  assert.ok(encrypted.byteLength > sampleBytes.byteLength + 40);

  const decrypted = await decryptFileBytes(encrypted, passphrase);
  assert.deepEqual(decrypted.bytes, sampleBytes);
  assert.equal(decrypted.name, meta.name);
  assert.equal(decrypted.type, meta.type);
});

test('decryptFileBytes still reads legacy 100,000-round files and separates header tampering from wrong passphrase', async () => {
  const sampleBytes = new TextEncoder().encode('Confidential PDF or Word contents');
  const rightPass = 'CorrectHorseBattery-legacy-check';
  const wrongPass = 'WrongPassword-probe-999';

  const legacyEncrypted = await createLegacyLockedFile(
    sampleBytes,
    { name: 'contract.pdf', type: 'application/pdf' },
    rightPass,
    MIN_PBKDF2_ITERATIONS
  );

  // Older 100,000-round file remains readable
  const restored = await decryptFileBytes(legacyEncrypted, rightPass);
  assert.deepEqual(restored.bytes, sampleBytes);
  assert.equal(restored.name, 'contract.pdf');

  // Wrong passphrase -> WRONG_PASSWORD
  let wrongPassMessage = '';
  await assert.rejects(
    () => decryptFileBytes(legacyEncrypted, wrongPass),
    (err: unknown) => {
      assertNoPassphraseLeak(err, [rightPass, wrongPass]);
      assert.equal((err as ToolkitError).code, 'WRONG_PASSWORD');
      wrongPassMessage = (err as ToolkitError).message;
      return true;
    }
  );

  // Header/format tampering: tampered magic bytes -> INVALID_FILE with a distinct error message
  const tamperedMagic = new Uint8Array(legacyEncrypted);
  tamperedMagic[0] ^= 0xff;
  await assert.rejects(
    () => decryptFileBytes(tamperedMagic, rightPass),
    (err: unknown) => {
      assertNoPassphraseLeak(err, [rightPass, wrongPass]);
      assert.equal((err as ToolkitError).code, 'INVALID_FILE');
      assert.notEqual((err as ToolkitError).message, wrongPassMessage);
      return true;
    }
  );

  // Header/format tampering: iterations lowered below MIN_PBKDF2_ITERATIONS -> INVALID_FILE
  const tamperedIterations = new Uint8Array(legacyEncrypted);
  new DataView(tamperedIterations.buffer).setUint32(8, MIN_PBKDF2_ITERATIONS - 1, false);
  await assert.rejects(
    () => decryptFileBytes(tamperedIterations, rightPass),
    (err: unknown) => {
      assertNoPassphraseLeak(err, [rightPass, wrongPass]);
      assert.equal((err as ToolkitError).code, 'INVALID_FILE');
      assert.notEqual((err as ToolkitError).message, wrongPassMessage);
      return true;
    }
  );

  // Header/format tampering: truncated file -> INVALID_FILE
  const truncated = legacyEncrypted.subarray(0, HEADER_LENGTH + 4);
  await assert.rejects(
    () => decryptFileBytes(truncated, rightPass),
    (err: unknown) => {
      assertNoPassphraseLeak(err, [rightPass, wrongPass]);
      assert.equal((err as ToolkitError).code, 'INVALID_FILE');
      assert.notEqual((err as ToolkitError).message, wrongPassMessage);
      return true;
    }
  );

  // Authenticated ciphertext/IV tampering -> rejected by AES-GCM tag without leaking passphrase
  const tamperedCiphertext = new Uint8Array(legacyEncrypted);
  tamperedCiphertext[tamperedCiphertext.byteLength - 1] ^= 0xff;
  await assert.rejects(
    () => decryptFileBytes(tamperedCiphertext, rightPass),
    (err: unknown) => {
      assertNoPassphraseLeak(err, [rightPass, wrongPass]);
      assert.equal((err as ToolkitError).code, 'WRONG_PASSWORD');
      return true;
    }
  );

  const tamperedHeaderIv = new Uint8Array(legacyEncrypted);
  tamperedHeaderIv[30] ^= 0x01;
  await assert.rejects(
    () => decryptFileBytes(tamperedHeaderIv, rightPass),
    (err: unknown) => {
      assertNoPassphraseLeak(err, [rightPass, wrongPass]);
      assert.equal((err as ToolkitError).code, 'WRONG_PASSWORD');
      return true;
    }
  );
});

test('decryptFileBytes rejects plain non-locked files and sanitizes restored paths', async () => {
  const notLocked = new TextEncoder().encode('%PDF-1.4\nplain unencrypted pdf');
  assert.equal(isLockedFileHeader(notLocked), false);

  await assert.rejects(
    () => decryptFileBytes(notLocked, 'AnyPass-secret-1'),
    (err: unknown) => {
      assertNoPassphraseLeak(err, ['AnyPass-secret-1']);
      assert.equal((err as ToolkitError).code, 'INVALID_FILE');
      return true;
    }
  );

  assert.equal(sanitizeRestoredFileName('../../folder/secret?.docx'), 'secret.docx');
  assert.equal(buildLockedFileName('tax-2026.pdf'), 'tax-2026.pdf.locked');
  assert.equal(buildLockedFileName('tax-2026.pdf', 'my-backup'), 'my-backup.locked');

  const pw = generateStrongFilePassword(24);
  assert.equal(pw.length, 24);
});

test('peekIsLockedFile detects PTLOCK01 header on File objects', async () => {
  const encrypted = await createLegacyLockedFile(
    new Uint8Array([1, 2, 3, 4]),
    { name: 'notes.txt', type: 'text/plain' },
    'pass1234',
    MIN_PBKDF2_ITERATIONS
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

test('decryptTextWithPassphrase rejects wrong passphrase, tampering, invalid prefix, and low iterations without leaking passphrase', async () => {
  const rightPass = 'MyStrongPass#1';
  const wrongPass = 'WrongPass#1';
  const encrypted = await encryptTextWithPassphrase('Top secret note', rightPass);

  let wrongMsg = '';
  await assert.rejects(
    () => decryptTextWithPassphrase(encrypted, wrongPass),
    (err: unknown) => {
      assertNoPassphraseLeak(err, [rightPass, wrongPass]);
      assert.equal((err as ToolkitError).code, 'WRONG_PASSWORD');
      wrongMsg = (err as ToolkitError).message;
      return true;
    }
  );

  // Flip last byte in decoded ciphertext/tag
  const raw = Buffer.from(encrypted.slice(TEXT_ENVELOPE_PREFIX.length), 'base64');
  raw[raw.length - 1] ^= 0xff;
  const tampered = `${TEXT_ENVELOPE_PREFIX}${raw.toString('base64')}`;
  await assert.rejects(
    () => decryptTextWithPassphrase(tampered, rightPass),
    (err: unknown) => {
      assertNoPassphraseLeak(err, [rightPass, wrongPass]);
      assert.equal((err as ToolkitError).code, 'WRONG_PASSWORD');
      return true;
    }
  );

  // Tampered header iterations below minimum -> INVALID_FILE with distinct message
  const badIterRaw = Buffer.from(encrypted.slice(TEXT_ENVELOPE_PREFIX.length), 'base64');
  badIterRaw.writeUInt32BE(100_000, 6);
  const badIterEnvelope = `${TEXT_ENVELOPE_PREFIX}${badIterRaw.toString('base64')}`;
  await assert.rejects(
    () => decryptTextWithPassphrase(badIterEnvelope, rightPass),
    (err: unknown) => {
      assertNoPassphraseLeak(err, [rightPass, wrongPass]);
      assert.equal((err as ToolkitError).code, 'INVALID_FILE');
      assert.notEqual((err as ToolkitError).message, wrongMsg);
      return true;
    }
  );

  await assert.rejects(
    () => decryptTextWithPassphrase('not-encrypted', rightPass),
    (err: unknown) => {
      assertNoPassphraseLeak(err, [rightPass]);
      assert.equal((err as ToolkitError).code, 'INVALID_FILE');
      return true;
    }
  );
  await assert.rejects(
    () => encryptTextWithPassphrase('abc', rightPass, { iterations: 100_000 }),
    (err: unknown) => {
      assertNoPassphraseLeak(err, [rightPass]);
      return true;
    }
  );
});

