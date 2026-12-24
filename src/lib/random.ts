const BASE36_CHARS = '0123456789abcdefghijklmnopqrstuvwxyz';
const UNBIASED_LIMIT = 252; // largest multiple of 36 <= 256 (36 * 7)

/**
 * Generates a short random base-36 suffix using crypto.getRandomValues.
 */
export function randomIdSuffix(length = 6): string {
  const target = Math.max(1, Math.floor(length));
  const buf = new Uint8Array(target * 2);
  let out = '';

  while (out.length < target) {
    crypto.getRandomValues(buf);
    for (let i = 0; i < buf.length && out.length < target; i += 1) {
      const value = buf[i];
      if (value < UNBIASED_LIMIT) {
        out += BASE36_CHARS[value % 36];
      }
    }
  }

  return out;
}
