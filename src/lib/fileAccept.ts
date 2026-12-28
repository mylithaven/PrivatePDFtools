export function matchesAcceptToken(file: File, token: string): boolean {
  const normalized = token.trim().toLowerCase();
  if (!normalized) return true;

  const fileName = file.name.toLowerCase();
  const mimeType = file.type.toLowerCase();

  if (normalized.startsWith('.')) {
    return fileName.endsWith(normalized);
  }
  if (normalized.endsWith('/*')) {
    const prefix = normalized.slice(0, -1);
    return mimeType.startsWith(prefix);
  }
  return mimeType === normalized;
}

export function isFileAccepted(file: File, accept?: string): boolean {
  if (!accept || !accept.trim()) return true;
  const tokens = accept
    .split(',')
    .map((token) => token.trim())
    .filter(Boolean);
  if (tokens.length === 0) return true;
  return tokens.some((token) => matchesAcceptToken(file, token));
}
