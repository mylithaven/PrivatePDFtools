import { t } from '../../i18n/runtime';
import { ToolkitError, normalizeError } from '../../lib/errors';
import {
  buildLockedFileName,
  DEFAULT_PBKDF2_ITERATIONS,
  deriveAesKey,
  formatMsg,
  getSubtleCrypto,
  HEADER_LENGTH,
  isLockedFileHeader,
  isMemoryError,
  IV_LENGTH,
  MAGIC_BYTES,
  MAX_META_BYTES,
  MAX_PBKDF2_ITERATIONS,
  META_LENGTH_BYTES,
  MIN_PBKDF2_ITERATIONS,
  SALT_LENGTH,
  sanitizeRestoredFileName,
  toExactArrayBuffer,
  type LockedFileMetadata,
  type LockFileResult,
  type UnlockFileResult,
} from './lockFileHelpers';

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

export async function encryptFileBytes(
  fileBytes: Uint8Array,
  meta: LockedFileMetadata,
  password: string,
  options?: { iterations?: number }
): Promise<Uint8Array> {
  if (!password) {
    throw new ToolkitError('UNKNOWN', t('lockFile.error.missingLockPassword'));
  }

  const subtle = getSubtleCrypto();
  const iterations = options?.iterations ?? DEFAULT_PBKDF2_ITERATIONS;
  if (
    !Number.isInteger(iterations) ||
    iterations < DEFAULT_PBKDF2_ITERATIONS ||
    iterations > MAX_PBKDF2_ITERATIONS
  ) {
    throw new ToolkitError(
      'UNKNOWN',
      formatMsg('lockFile.service.invalidIterations', {
        min: DEFAULT_PBKDF2_ITERATIONS.toLocaleString('en-US'),
        max: MAX_PBKDF2_ITERATIONS.toLocaleString('en-US'),
      })
    );
  }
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
    throw new ToolkitError('UNKNOWN', t('lockFile.service.metaTooLarge'));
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
    throw new ToolkitError('UNKNOWN', t('lockFile.error.missingUnlockPassword'));
  }
  if (!isLockedFileHeader(lockedBytes) || lockedBytes.byteLength < HEADER_LENGTH + META_LENGTH_BYTES + 16) {
    throw new ToolkitError('INVALID_FILE', t('lockFile.service.notValidLocked'));
  }

  const header = lockedBytes.subarray(0, HEADER_LENGTH);
  const headerView = new DataView(header.buffer, header.byteOffset, header.byteLength);
  const iterations = headerView.getUint32(8, false);
  if (iterations < MIN_PBKDF2_ITERATIONS || iterations > MAX_PBKDF2_ITERATIONS) {
    throw new ToolkitError('INVALID_FILE', t('lockFile.service.damagedHeader'));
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
      throw new ToolkitError('FILE_TOO_LARGE', t('lockFile.service.unlockMemory'));
    }
    throw new ToolkitError('WRONG_PASSWORD', t('lockFile.service.wrongFilePassword'));
  }

  const plain = new Uint8Array(plainBuf);
  if (plain.byteLength < META_LENGTH_BYTES) {
    throw new ToolkitError('INVALID_FILE', t('lockFile.service.damagedPayload'));
  }

  const metaLen = new DataView(plain.buffer, plain.byteOffset, plain.byteLength).getUint32(0, false);
  if (metaLen === 0 || metaLen > MAX_META_BYTES || META_LENGTH_BYTES + metaLen > plain.byteLength) {
    throw new ToolkitError('INVALID_FILE', t('lockFile.service.damagedMeta'));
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
    throw new ToolkitError('INVALID_FILE', t('lockFile.service.unreadableMeta'));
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
    throw new ToolkitError('INVALID_FILE', t('lockFile.service.emptyFile'));
  }

  try {
    onProgress?.(15, t('lockFile.service.readingFile'));
    const rawBuffer = await file.arrayBuffer();
    const inputBytes = new Uint8Array(rawBuffer);

    onProgress?.(50, t('lockFile.service.derivingEncryptFile'));
    const lockedBytes = await encryptFileBytes(
      inputBytes,
      {
        name: file.name,
        type: file.type || 'application/octet-stream',
      },
      password
    );

    onProgress?.(92, t('lockFile.service.preparingLockedFile'));
    const outName = buildLockedFileName(file.name, outputFilename);
    const blob = new Blob([toExactArrayBuffer(lockedBytes)], {
      type: 'application/octet-stream',
    });

    onProgress?.(100, formatMsg('lockFile.service.lockedDone', { name: outName }));
    return {
      blob,
      name: outName,
      originalSize: file.size,
    };
  } catch (err) {
    if (isMemoryError(err)) {
      throw new ToolkitError('FILE_TOO_LARGE', t('lockFile.service.lockMemory'));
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
    throw new ToolkitError('INVALID_FILE', t('lockFile.service.emptyFile'));
  }

  try {
    onProgress?.(15, t('lockFile.service.readingLockedFile'));
    const rawBuffer = await file.arrayBuffer();
    const lockedBytes = new Uint8Array(rawBuffer);

    onProgress?.(50, t('lockFile.service.verifyingDecryptFile'));
    const restored = await decryptFileBytes(lockedBytes, password);

    onProgress?.(92, t('lockFile.service.restoringOriginal'));
    const fallbackName = file.name.replace(/\.locked$/i, '').trim() || 'unlocked-file';
    const finalName = restored.name || sanitizeRestoredFileName(fallbackName, 'unlocked-file');
    const blob = new Blob([toExactArrayBuffer(restored.bytes)], {
      type: restored.type || 'application/octet-stream',
    });

    onProgress?.(100, formatMsg('lockFile.service.unlockedDone', { name: finalName }));
    return {
      blob,
      name: finalName,
      mimeType: restored.type,
      size: restored.bytes.byteLength,
    };
  } catch (err) {
    if (isMemoryError(err)) {
      throw new ToolkitError('FILE_TOO_LARGE', t('lockFile.service.unlockMemory'));
    }
    throw normalizeError(err);
  }
}
