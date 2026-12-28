import { t } from '../../i18n/runtime';
import { ToolkitError } from '../../lib/errors';
import {
  base64ToBytes,
  bytesToBase64,
  DEFAULT_PBKDF2_ITERATIONS,
  deriveAesKey,
  formatMsg,
  getSubtleCrypto,
  isMemoryError,
  isTextHeader,
  IV_LENGTH,
  MAX_PBKDF2_ITERATIONS,
  MIN_TEXT_PBKDF2_ITERATIONS,
  SALT_LENGTH,
  TEXT_ENVELOPE_PREFIX,
  TEXT_HEADER_LENGTH,
  TEXT_MAGIC_BYTES,
  toExactArrayBuffer,
} from './lockFileHelpers';

export async function encryptTextWithPassphrase(
  plainText: string,
  passphrase: string,
  options?: { iterations?: number }
): Promise<string> {
  if (!plainText) {
    throw new ToolkitError('UNKNOWN', t('lockFile.service.enterTextToEncrypt'));
  }
  if (!passphrase) {
    throw new ToolkitError('UNKNOWN', t('lockFile.service.enterTextPassphraseEncrypt'));
  }

  const iterations = options?.iterations ?? DEFAULT_PBKDF2_ITERATIONS;
  if (
    !Number.isInteger(iterations) ||
    iterations < MIN_TEXT_PBKDF2_ITERATIONS ||
    iterations > MAX_PBKDF2_ITERATIONS
  ) {
    throw new ToolkitError(
      'UNKNOWN',
      formatMsg('lockFile.service.invalidIterations', {
        min: MIN_TEXT_PBKDF2_ITERATIONS.toLocaleString('en-US'),
        max: MAX_PBKDF2_ITERATIONS.toLocaleString('en-US'),
      })
    );
  }

  const subtle = getSubtleCrypto();
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(IV_LENGTH));

  const header = new Uint8Array(TEXT_HEADER_LENGTH);
  header.set(TEXT_MAGIC_BYTES, 0);
  new DataView(header.buffer).setUint32(6, iterations, false);
  header.set(salt, 10);
  header.set(iv, 26);

  const plainBytes = new TextEncoder().encode(plainText);
  const key = await deriveAesKey(passphrase, salt, iterations, ['encrypt']);
  const encryptedBuf = await subtle.encrypt(
    {
      name: 'AES-GCM',
      iv: toExactArrayBuffer(iv),
      additionalData: toExactArrayBuffer(header),
    },
    key,
    toExactArrayBuffer(plainBytes)
  );
  plainBytes.fill(0);

  const ciphertext = new Uint8Array(encryptedBuf);
  const envelope = new Uint8Array(TEXT_HEADER_LENGTH + ciphertext.byteLength);
  envelope.set(header, 0);
  envelope.set(ciphertext, TEXT_HEADER_LENGTH);

  return `${TEXT_ENVELOPE_PREFIX}${bytesToBase64(envelope)}`;
}

export async function decryptTextWithPassphrase(
  encoded: string,
  passphrase: string
): Promise<string> {
  if (!passphrase) {
    throw new ToolkitError('UNKNOWN', t('lockFile.service.enterTextPassphraseDecrypt'));
  }

  const trimmed = encoded.trim();
  if (!trimmed.startsWith(TEXT_ENVELOPE_PREFIX)) {
    throw new ToolkitError(
      'INVALID_FILE',
      formatMsg('lockFile.service.missingPrefix', { prefix: TEXT_ENVELOPE_PREFIX })
    );
  }

  const compactBase64 = trimmed.slice(TEXT_ENVELOPE_PREFIX.length).replace(/\s+/g, '');
  if (!compactBase64) {
    throw new ToolkitError('INVALID_FILE', t('lockFile.service.emptyTextPayload'));
  }

  const envelope = base64ToBytes(compactBase64);
  if (!isTextHeader(envelope) || envelope.byteLength < TEXT_HEADER_LENGTH + 16) {
    throw new ToolkitError('INVALID_FILE', t('lockFile.service.notValidEncryptedText'));
  }

  const header = envelope.subarray(0, TEXT_HEADER_LENGTH);
  const iterations = new DataView(header.buffer, header.byteOffset, header.byteLength).getUint32(
    6,
    false
  );
  if (iterations < MIN_TEXT_PBKDF2_ITERATIONS || iterations > MAX_PBKDF2_ITERATIONS) {
    throw new ToolkitError('INVALID_FILE', t('lockFile.service.damagedTextHeader'));
  }

  const salt = envelope.subarray(10, 26);
  const iv = envelope.subarray(26, 38);
  const ciphertext = envelope.subarray(TEXT_HEADER_LENGTH);

  const subtle = getSubtleCrypto();
  const key = await deriveAesKey(passphrase, salt, iterations, ['decrypt']);

  let plainBuf: ArrayBuffer;
  try {
    plainBuf = await subtle.decrypt(
      {
        name: 'AES-GCM',
        iv: toExactArrayBuffer(iv),
        additionalData: toExactArrayBuffer(header),
      },
      key,
      toExactArrayBuffer(ciphertext)
    );
  } catch (err) {
    if (isMemoryError(err)) {
      throw new ToolkitError('FILE_TOO_LARGE', t('lockFile.service.decryptTextMemory'));
    }
    throw new ToolkitError('WRONG_PASSWORD', t('lockFile.service.wrongTextPassphrase'));
  }

  return new TextDecoder().decode(plainBuf);
}
