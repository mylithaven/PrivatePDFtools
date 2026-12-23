export const MIME_TO_EXT: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg+xml': 'svg',
  'image/bmp': 'bmp',
  'image/x-icon': 'ico',
  'application/pdf': 'pdf',
  'application/json': 'json',
  'application/zip': 'zip',
  'text/plain': 'txt',
  'text/html': 'html',
  'text/csv': 'csv',
  'text/markdown': 'md',
};

export function bytesToBase64(bytes: Uint8Array, urlSafe: boolean): string {
  const chunkSize = 0x2000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
    binary += String.fromCharCode(...chunk);
  }
  let encoded = btoa(binary);
  if (urlSafe) {
    encoded = encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  return encoded;
}

export function base64ToBytes(rawInput: string): Uint8Array {
  const compact = rawInput.replace(/\s+/g, '');
  if (!compact) return new Uint8Array(0);

  let normalized = compact.replace(/-/g, '+').replace(/_/g, '/');
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(normalized)) {
    throw new Error('Input contains characters that are not valid Base64.');
  }

  const remainder = normalized.length % 4;
  if (remainder === 1) {
    throw new Error('Invalid Base64 length.');
  }
  if (remainder > 0) {
    normalized += '='.repeat(4 - remainder);
  }

  const binary = atob(normalized);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function parseDataUri(input: string): { mime: string | null; base64: string } {
  const trimmed = input.trim();
  const match = /^data:([^;,]+)?(?:;charset=[^;,]+)?;base64,([\s\S]*)$/i.exec(trimmed);
  if (match) {
    return {
      mime: match[1] ? match[1].trim().toLowerCase() : null,
      base64: match[2],
    };
  }
  return { mime: null, base64: trimmed };
}
