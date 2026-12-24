import { ToolkitError, normalizeError } from '../lib/errors';

const MAGIC_BYTES = new Uint8Array([0x50, 0x54, 0x4c, 0x4f, 0x43, 0x4b, 0x30, 0x31]); // "PTLOCK01"
const HEADER_LENGTH = 40; // 8 magic + 4 iterations + 16 salt + 12 iv
const SALT_LENGTH = 16;
const IV_LENGTH = 12;
const META_LENGTH_BYTES = 4;
const DEFAULT_PBKDF2_ITERATIONS = 600_000;
const MIN_PBKDF2_ITERATIONS = 100_000;
const MAX_PBKDF2_ITERATIONS = 5_000_000;
const MAX_META_BYTES = 16 * 1024;

export const TEXT_ENVELOPE_PREFIX = 'PTLOCKTXT1:';
const TEXT_MAGIC_BYTES = new Uint8Array([0x50, 0x54, 0x58, 0x54, 0x30, 0x31]); // "PTXT01"
const TEXT_HEADER_LENGTH = 38; // 6 magic + 4 iterations + 16 salt + 12 iv
export const MIN_TEXT_PBKDF2_ITERATIONS = 600_000;

const PASSWORD_CHARSET = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*-_=+?';

export interface LockedFileMetadata {
  name: string;
  type: string;
}

export interface LockFileResult {
  blob: Blob;
  name: string;
  originalSize: number;
}

export interface UnlockFileResult {
  blob: Blob;
  name: string;
  mimeType: string;
  size: number;
}

function getSubtleCrypto(): SubtleCrypto {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj?.subtle || typeof cryptoObj.getRandomValues !== 'function') {
    throw new ToolkitError(
      'UNKNOWN',
      'Web Crypto (crypto.subtle) is unavailable in this browser context.'
    );
  }
  return cryptoObj.subtle;
}

function isMemoryError(err: unknown): boolean {
  if (err instanceof RangeError) return true;
  if (err && typeof err === 'object') {
    const name = 'name' in err ? String(err.name) : '';
    const message = 'message' in err ? String(err.message) : '';
    return /rangeerror|quotaexceeded|memory|alloc|array\s*buffer|out of memory|oom/i.test(
      `${name} ${message}`
    );
  }
  return false;
}

function toExactArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return copy.buffer;
}

export function sanitizeRestoredFileName(rawName: string, fallback = 'unlocked-file'): string {
  const baseOnly = rawName.split(/[/\\]/).pop() ?? '';
  const cleaned = baseOnly.replace(/[<>:"/\\|?*\x00-\x1f]/g, '').trim();
  if (!cleaned || cleaned === '.' || cleaned === '..') {
    return fallback;
  }
  return cleaned;
}

export function buildLockedFileName(originalName: string, customOutputName?: string): string {
  const cleanedCustom = (customOutputName ?? '')
    .trim()
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '');

  if (cleanedCustom) {
    return cleanedCustom.toLowerCase().endsWith('.locked')
      ? cleanedCustom
      : `${cleanedCustom}.locked`;
  }

  const safeOriginal = sanitizeRestoredFileName(originalName, 'document');
  return `${safeOriginal}.locked`;
}

export function isLockedFileHeader(bytes: Uint8Array): boolean {
  if (bytes.byteLength < MAGIC_BYTES.byteLength) return false;
  for (let i = 0; i < MAGIC_BYTES.byteLength; i += 1) {
    if (bytes[i] !== MAGIC_BYTES[i]) return false;
  }
  return true;
}

export async function peekIsLockedFile(file: File): Promise<boolean> {
  if (!file || file.size < HEADER_LENGTH + META_LENGTH_BYTES + 16) {
    return false;
  }
  try {
    const slice = await file.slice(0, MAGIC_BYTES.byteLength).arrayBuffer();
    return isLockedFileHeader(new Uint8Array(slice));
  } catch {
    return false;
  }
}

export function generateStrongFilePassword(length = 20): string {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || typeof cryptoObj.getRandomValues !== 'function') {
    throw new ToolkitError('UNKNOWN', 'Secure randomness (crypto.getRandomValues) is unavailable.');
  }
  const poolLen = PASSWORD_CHARSET.length;
  const maxUint32 = 0x1_0000_0000;
  const limit = maxUint32 - (maxUint32 % poolLen);
  const buf = new Uint32Array(1);
  let out = '';

  while (out.length < length) {
    cryptoObj.getRandomValues(buf);
    if (buf[0] < limit) {
      out += PASSWORD_CHARSET[buf[0] % poolLen];
    }
  }
  return out;
}

async function deriveAesKey(
  password: string,
  salt: Uint8Array,
  iterations: number,
  usage: KeyUsage[]
): Promise<CryptoKey> {
  const subtle = getSubtleCrypto();
  const passwordBytes = new TextEncoder().encode(password);
  try {
    const baseKey = await subtle.importKey('raw', passwordBytes, 'PBKDF2', false, ['deriveKey']);
    return await subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: toExactArrayBuffer(salt),
        iterations,
        hash: 'SHA-256',
      },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      usage
    );
  } finally {
    passwordBytes.fill(0);
  }
}

export async function encryptFileBytes(
  fileBytes: Uint8Array,
  meta: LockedFileMetadata,
  password: string,
  options?: { iterations?: number }
): Promise<Uint8Array> {
  if (!password) {
    throw new ToolkitError('UNKNOWN', 'Enter a password to lock this file.');
  }

  const subtle = getSubtleCrypto();
  const iterations = options?.iterations ?? DEFAULT_PBKDF2_ITERATIONS;
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(IV_LENGTH));

  const header = new Uint8Array(HEADER_LENGTH);
  header.set(MAGIC_BYTES, 0);
  const headerView = new DataView(header.buffer);
  headerView.setUint32(8, iterations, false);
  header.set(salt, 12);
  header.set(iv, 28);

  const safeMeta: LockedFileMetadata = {
    name: sanitizeRestoredFileName(meta.name, 'file'),
    type: typeof meta.type === 'string' ? meta.type : 'application/octet-stream',
  };
  const metaBytes = new TextEncoder().encode(JSON.stringify(safeMeta));
  if (metaBytes.byteLength > MAX_META_BYTES) {
    throw new ToolkitError('UNKNOWN', 'Filename metadata is too large to encrypt.');
  }

  const payload = new Uint8Array(META_LENGTH_BYTES + metaBytes.byteLength + fileBytes.byteLength);
  new DataView(payload.buffer).setUint32(0, metaBytes.byteLength, false);
  payload.set(metaBytes, META_LENGTH_BYTES);
  payload.set(fileBytes, META_LENGTH_BYTES + metaBytes.byteLength);

  const key = await deriveAesKey(password, salt, iterations, ['encrypt']);
  const encryptedBuf = await subtle.encrypt(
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

export async function decryptFileBytes(
  lockedBytes: Uint8Array,
  password: string
): Promise<{ bytes: Uint8Array; name: string; type: string }> {
  if (!password) {
    throw new ToolkitError('UNKNOWN', 'Enter the password to unlock this file.');
  }
  if (!isLockedFileHeader(lockedBytes) || lockedBytes.byteLength < HEADER_LENGTH + META_LENGTH_BYTES + 16) {
    throw new ToolkitError(
      'INVALID_FILE',
      'This file is not a valid Private Toolkit locked (.locked) file.'
    );
  }

  const header = lockedBytes.subarray(0, HEADER_LENGTH);
  const headerView = new DataView(header.buffer, header.byteOffset, header.byteLength);
  const iterations = headerView.getUint32(8, false);
  if (iterations < MIN_PBKDF2_ITERATIONS || iterations > MAX_PBKDF2_ITERATIONS) {
    throw new ToolkitError(
      'INVALID_FILE',
      'This locked file has an unsupported or damaged encryption header.'
    );
  }

  const salt = lockedBytes.subarray(12, 28);
  const iv = lockedBytes.subarray(28, 40);
  const ciphertext = lockedBytes.subarray(HEADER_LENGTH);

  const subtle = getSubtleCrypto();
  const key = await deriveAesKey(password, salt, iterations, ['decrypt']);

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
      throw new ToolkitError(
        'FILE_TOO_LARGE',
        'Your device ran out of memory while unlocking this file. Try again on a computer.'
      );
    }
    throw new ToolkitError(
      'WRONG_PASSWORD',
      'Incorrect password, or this locked file has been modified or damaged.'
    );
  }

  const plain = new Uint8Array(plainBuf);
  if (plain.byteLength < META_LENGTH_BYTES) {
    throw new ToolkitError('INVALID_FILE', 'Unlocked payload is damaged.');
  }

  const metaLen = new DataView(plain.buffer, plain.byteOffset, plain.byteLength).getUint32(0, false);
  if (metaLen === 0 || metaLen > MAX_META_BYTES || META_LENGTH_BYTES + metaLen > plain.byteLength) {
    throw new ToolkitError('INVALID_FILE', 'Unlocked file header metadata is damaged.');
  }

  let parsedName = 'unlocked-file';
  let parsedType = 'application/octet-stream';
  try {
    const metaJson = new TextDecoder().decode(plain.subarray(META_LENGTH_BYTES, META_LENGTH_BYTES + metaLen));
    const parsed = JSON.parse(metaJson) as Partial<LockedFileMetadata>;
    if (typeof parsed.name === 'string') {
      parsedName = sanitizeRestoredFileName(parsed.name, 'unlocked-file');
    }
    if (typeof parsed.type === 'string' && parsed.type.trim()) {
      parsedType = parsed.type;
    }
  } catch {
    throw new ToolkitError('INVALID_FILE', 'Unlocked file metadata could not be read.');
  }

  const contentStart = META_LENGTH_BYTES + metaLen;
  const restoredBytes = new Uint8Array(plain.byteLength - contentStart);
  restoredBytes.set(plain.subarray(contentStart));

  return {
    bytes: restoredBytes,
    name: parsedName,
    type: parsedType,
  };
}

export async function lockAnyFile(
  file: File,
  password: string,
  outputFilename?: string,
  onProgress?: (progress: number, message: string) => void
): Promise<LockFileResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This file appears to be empty.');
  }

  try {
    onProgress?.(15, 'Reading file into browser memory…');
    const rawBuffer = await file.arrayBuffer();
    const inputBytes = new Uint8Array(rawBuffer);

    onProgress?.(50, 'Deriving 256-bit key & encrypting…');
    const lockedBytes = await encryptFileBytes(
      inputBytes,
      {
        name: file.name,
        type: file.type || 'application/octet-stream',
      },
      password
    );

    onProgress?.(92, 'Preparing locked file…');
    const outName = buildLockedFileName(file.name, outputFilename);
    const blob = new Blob([toExactArrayBuffer(lockedBytes)], {
      type: 'application/octet-stream',
    });

    onProgress?.(100, `Locked ${outName}`);
    return {
      blob,
      name: outName,
      originalSize: file.size,
    };
  } catch (err) {
    if (isMemoryError(err)) {
      throw new ToolkitError(
        'FILE_TOO_LARGE',
        'Your device ran out of memory while locking this file. Try again on a computer or use a smaller file.'
      );
    }
    throw normalizeError(err);
  }
}

export async function unlockAnyFile(
  file: File,
  password: string,
  onProgress?: (progress: number, message: string) => void
): Promise<UnlockFileResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This file appears to be empty.');
  }

  try {
    onProgress?.(15, 'Reading locked file into browser memory…');
    const rawBuffer = await file.arrayBuffer();
    const lockedBytes = new Uint8Array(rawBuffer);

    onProgress?.(50, 'Verifying password & decrypting…');
    const restored = await decryptFileBytes(lockedBytes, password);

    onProgress?.(92, 'Restoring original file…');
    const fallbackName = file.name.replace(/\.locked$/i, '').trim() || 'unlocked-file';
    const finalName = restored.name || sanitizeRestoredFileName(fallbackName, 'unlocked-file');
    const blob = new Blob([toExactArrayBuffer(restored.bytes)], {
      type: restored.type || 'application/octet-stream',
    });

    onProgress?.(100, `Unlocked ${finalName}`);
    return {
      blob,
      name: finalName,
      mimeType: restored.type,
      size: restored.bytes.byteLength,
    };
  } catch (err) {
    if (isMemoryError(err)) {
      throw new ToolkitError(
        'FILE_TOO_LARGE',
        'Your device ran out of memory while unlocking this file. Try again on a computer.'
      );
    }
    throw normalizeError(err);
  }
}

function bytesToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i += chunkSize) {
    const slice = bytes.subarray(i, Math.min(i + chunkSize, bytes.byteLength));
    binary += String.fromCharCode(...slice);
  }
  return globalThis.btoa(binary);
}

function base64ToBytes(base64: string): Uint8Array {
  let binary: string;
  try {
    binary = globalThis.atob(base64);
  } catch {
    throw new ToolkitError(
      'INVALID_FILE',
      'This text is not valid encrypted text (Base64 decoding failed).'
    );
  }
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

function isTextHeader(bytes: Uint8Array): boolean {
  if (bytes.byteLength < TEXT_MAGIC_BYTES.byteLength) return false;
  for (let i = 0; i < TEXT_MAGIC_BYTES.byteLength; i += 1) {
    if (bytes[i] !== TEXT_MAGIC_BYTES[i]) return false;
  }
  return true;
}

export function looksLikeLockedText(input: string): boolean {
  const trimmed = input.trim();
  return trimmed.startsWith(TEXT_ENVELOPE_PREFIX) && trimmed.length > TEXT_ENVELOPE_PREFIX.length;
}

export async function encryptTextWithPassphrase(
  plainText: string,
  passphrase: string,
  options?: { iterations?: number }
): Promise<string> {
  if (!plainText) {
    throw new ToolkitError('UNKNOWN', 'Enter or paste text to encrypt.');
  }
  if (!passphrase) {
    throw new ToolkitError('UNKNOWN', 'Enter a passphrase to encrypt this text.');
  }

  const iterations = options?.iterations ?? DEFAULT_PBKDF2_ITERATIONS;
  if (!Number.isInteger(iterations) || iterations < MIN_TEXT_PBKDF2_ITERATIONS || iterations > MAX_PBKDF2_ITERATIONS) {
    throw new ToolkitError(
      'UNKNOWN',
      `PBKDF2 iterations must be between ${MIN_TEXT_PBKDF2_ITERATIONS.toLocaleString('en-US')} and ${MAX_PBKDF2_ITERATIONS.toLocaleString('en-US')}.`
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
    throw new ToolkitError('UNKNOWN', 'Enter the passphrase to decrypt this text.');
  }

  const trimmed = encoded.trim();
  if (!trimmed.startsWith(TEXT_ENVELOPE_PREFIX)) {
    throw new ToolkitError(
      'INVALID_FILE',
      `Paste encrypted text starting with ${TEXT_ENVELOPE_PREFIX}`
    );
  }

  const compactBase64 = trimmed.slice(TEXT_ENVELOPE_PREFIX.length).replace(/\s+/g, '');
  if (!compactBase64) {
    throw new ToolkitError('INVALID_FILE', 'Encrypted text payload is empty.');
  }

  const envelope = base64ToBytes(compactBase64);
  if (!isTextHeader(envelope) || envelope.byteLength < TEXT_HEADER_LENGTH + 16) {
    throw new ToolkitError(
      'INVALID_FILE',
      'This text is not a valid Private Toolkit encrypted message.'
    );
  }

  const header = envelope.subarray(0, TEXT_HEADER_LENGTH);
  const iterations = new DataView(header.buffer, header.byteOffset, header.byteLength).getUint32(
    6,
    false
  );
  if (iterations < MIN_TEXT_PBKDF2_ITERATIONS || iterations > MAX_PBKDF2_ITERATIONS) {
    throw new ToolkitError(
      'INVALID_FILE',
      'This encrypted text has an unsupported or damaged encryption header.'
    );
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
      throw new ToolkitError(
        'FILE_TOO_LARGE',
        'Your device ran out of memory while decrypting this text.'
      );
    }
    throw new ToolkitError(
      'WRONG_PASSWORD',
      'Incorrect passphrase, or this encrypted text has been modified or truncated.'
    );
  }

  return new TextDecoder().decode(plainBuf);
}

