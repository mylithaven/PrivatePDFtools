export type IdType = 'uuid-v4' | 'ulid';

export interface GenerateIdBatchOptions {
  type: IdType;
  count: number;
  uppercase?: boolean;
  noHyphens?: boolean;
}

const CROCKFORD_BASE32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const HEX_DIGITS = '0123456789abcdef';

function defaultGetRandomBytes(target: Uint8Array<ArrayBuffer>): Uint8Array<ArrayBuffer> {
  if (typeof globalThis.crypto?.getRandomValues !== 'function') {
    throw new Error('Secure randomness (crypto.getRandomValues) is unavailable in this browser.');
  }
  return globalThis.crypto.getRandomValues(target);
}

/**
 * Generates a cryptographically random RFC 4122 version 4 UUID using crypto.getRandomValues.
 */
export function generateUuidV4(
  getRandomBytes: (buf: Uint8Array<ArrayBuffer>) => Uint8Array<ArrayBuffer> = defaultGetRandomBytes
): string {
  const bytes = new Uint8Array(16);
  getRandomBytes(bytes);

  // Set RFC 4122 version 4 and variant 10xx bits
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  let hex = '';
  for (let i = 0; i < 16; i += 1) {
    hex += HEX_DIGITS[bytes[i] >> 4] + HEX_DIGITS[bytes[i] & 0x0f];
  }

  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

function encodeUlidTime(timestampMs: number): string {
  let time = Math.max(0, Math.floor(timestampMs));
  const chars = new Array<string>(10);
  for (let i = 9; i >= 0; i -= 1) {
    chars[i] = CROCKFORD_BASE32[time % 32];
    time = Math.floor(time / 32);
  }
  return chars.join('');
}

function encodeUlidRandom(randomBytes: Uint8Array): string {
  // Convert 10 random bytes (80 bits) into 16 Crockford Base32 chars (16 * 5 = 80 bits)
  let bitBuffer = 0;
  let bitCount = 0;
  let out = '';

  for (let i = 0; i < 10; i += 1) {
    bitBuffer = (bitBuffer << 8) | randomBytes[i];
    bitCount += 8;
    while (bitCount >= 5) {
      bitCount -= 5;
      out += CROCKFORD_BASE32[(bitBuffer >> bitCount) & 0x1f];
    }
    bitBuffer &= (1 << bitCount) - 1;
  }

  return out;
}

function incrementBytesBigEndian(bytes: Uint8Array): boolean {
  for (let i = bytes.length - 1; i >= 0; i -= 1) {
    if (bytes[i] < 255) {
      bytes[i] += 1;
      return true;
    }
    bytes[i] = 0;
  }
  return false; // Overflow
}

/**
 * Generates a 26-character Crockford Base32 ULID using crypto.getRandomValues for the 80-bit random part.
 */
export function generateUlid(
  timestampMs: number = Date.now(),
  getRandomBytes: (buf: Uint8Array<ArrayBuffer>) => Uint8Array<ArrayBuffer> = defaultGetRandomBytes
): string {
  const randomBytes = new Uint8Array(10);
  getRandomBytes(randomBytes);
  return encodeUlidTime(timestampMs) + encodeUlidRandom(randomBytes);
}

/**
 * Generates a bulk batch of UUID v4 or monotonic ULIDs using crypto.getRandomValues.
 */
export function generateIdBatch(
  options: GenerateIdBatchOptions,
  nowMs: number = Date.now(),
  getRandomBytes: (buf: Uint8Array<ArrayBuffer>) => Uint8Array<ArrayBuffer> = defaultGetRandomBytes
): string[] {
  const count = Math.max(1, Math.min(500, Math.floor(options.count)));
  const out: string[] = [];

  if (options.type === 'uuid-v4') {
    for (let i = 0; i < count; i += 1) {
      let id = generateUuidV4(getRandomBytes);
      if (options.noHyphens) id = id.replace(/-/g, '');
      if (options.uppercase) id = id.toUpperCase();
      out.push(id);
    }
    return out;
  }

  // Monotonic ULIDs: increment the 80-bit random field for same-millisecond ordering
  let currentTime = Math.floor(nowMs);
  const randomBytes = new Uint8Array(10);
  getRandomBytes(randomBytes);

  for (let i = 0; i < count; i += 1) {
    if (i > 0) {
      const ok = incrementBytesBigEndian(randomBytes);
      if (!ok) {
        currentTime += 1;
        getRandomBytes(randomBytes);
      }
    }
    const raw = encodeUlidTime(currentTime) + encodeUlidRandom(randomBytes);
    out.push(options.uppercase === false ? raw.toLowerCase() : raw);
  }
  return out;
}
