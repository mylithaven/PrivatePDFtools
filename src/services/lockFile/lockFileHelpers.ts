import type { TranslationKey } from '../../i18n/en';
import { t } from '../../i18n/runtime';
import { ToolkitError } from '../../lib/errors';

export const MAGIC_BYTES = new Uint8Array([0x50, 0x54, 0x4c, 0x4f, 0x43, 0x4b, 0x30, 0x31]); // "PTLOCK01"
export const HEADER_LENGTH = 40; // 8 magic + 4 iterations + 16 salt + 12 iv
export const SALT_LENGTH = 16;
export const IV_LENGTH = 12;
export const META_LENGTH_BYTES = 4;
export const DEFAULT_PBKDF2_ITERATIONS = 600_000;
export const MIN_PBKDF2_ITERATIONS = 100_000;
export const MAX_PBKDF2_ITERATIONS = 5_000_000;
export const MAX_META_BYTES = 16 * 1024;

export const TEXT_ENVELOPE_PREFIX = 'PTLOCKTXT1:';
export const TEXT_MAGIC_BYTES = new Uint8Array([0x50, 0x54, 0x58, 0x54, 0x30, 0x31]); // "PTXT01"
export const TEXT_HEADER_LENGTH = 38; // 6 magic + 4 iterations + 16 salt + 12 iv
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

export function formatMsg(key: TranslationKey, params?: Record<string, string | number>): string {
  let msg = t(key);
  if (!params) return msg;
  for (const [k, v] of Object.entries(params)) {
    msg = msg.replace(`{${k}}`, String(v));
  }
  return msg;
}

export function getSubtleCrypto(): SubtleCrypto {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj?.subtle || typeof cryptoObj.getRandomValues !== 'function') {
    throw new ToolkitError('UNKNOWN', t('lockFile.service.webCryptoUnavailable'));
  }
  return cryptoObj.subtle;
}

export function isMemoryError(err: unknown): boolean {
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

export function toExactArrayBuffer(bytes: Uint8Array): ArrayBuffer {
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

export function isTextHeader(bytes: Uint8Array): boolean {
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

export function generateStrongFilePassword(length = 20): string {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || typeof cryptoObj.getRandomValues !== 'function') {
    throw new ToolkitError('UNKNOWN', t('lockFile.service.randomUnavailable'));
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

export async function deriveAesKey(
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

export function bytesToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i += chunkSize) {
    const slice = bytes.subarray(i, Math.min(i + chunkSize, bytes.byteLength));
    binary += String.fromCharCode(...slice);
  }
  return globalThis.btoa(binary);
}

export function base64ToBytes(base64: string): Uint8Array {
  let binary: string;
  try {
    binary = globalThis.atob(base64);
  } catch {
    throw new ToolkitError('INVALID_FILE', t('lockFile.service.invalidBase64Text'));
  }
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}
