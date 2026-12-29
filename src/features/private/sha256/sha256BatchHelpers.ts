export const CHECKSUM_FILE_NAME = 'checksums.sha256';

const CHECKSUM_LINE_REGEX = /^([0-9a-fA-F]{64})(?:[ \t]+\*?|[ \t]+)(.+)$/;

export interface ParsedChecksumEntry {
  hash: string;
  rawName: string;
  normalizedPath: string;
  basename: string;
}

export interface ParsedChecksumList {
  entries: ParsedChecksumEntry[];
  byPath: Map<string, string>;
  byBasename: Map<string, string>;
  invalidLines: number;
}

export type BatchChecksumMatchStatus = 'none' | 'match' | 'different' | 'missing';

export interface ChecksumExportRow {
  hash: string;
  name: string;
}

export function normalizeChecksumPath(value: string): string {
  let cleaned = value.trim().replace(/\\/g, '/');
  while (cleaned.startsWith('./')) {
    cleaned = cleaned.slice(2);
  }
  return cleaned.toLowerCase();
}

export function getChecksumBasename(normalizedPath: string): string {
  const idx = normalizedPath.lastIndexOf('/');
  return idx >= 0 ? normalizedPath.slice(idx + 1) : normalizedPath;
}

/**
 * Parses standard sha256sum / .sha256 text lines:
 *   `<64-hex>  <filename>`
 *   `<64-hex> *<filename>`
 *   `<64-hex>\t<filename>`
 * Ignores blank lines, UTF-8 BOM, and `#` comment lines.
 */
export function parseChecksumList(raw: string): ParsedChecksumList {
  const entries: ParsedChecksumEntry[] = [];
  const byPath = new Map<string, string>();
  const byBasename = new Map<string, string>();
  let invalidLines = 0;

  if (!raw) {
    return { entries, byPath, byBasename, invalidLines };
  }

  const cleaned = raw.charCodeAt(0) === 0xfeff ? raw.slice(1) : raw;
  const lines = cleaned.split(/\r?\n/);

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    const match = CHECKSUM_LINE_REGEX.exec(trimmed);
    if (!match) {
      invalidLines += 1;
      continue;
    }

    const hash = match[1].toLowerCase();
    const rawName = match[2].trim();
    if (!rawName) {
      invalidLines += 1;
      continue;
    }

    const normalizedPath = normalizeChecksumPath(rawName);
    const basename = getChecksumBasename(normalizedPath);

    entries.push({ hash, rawName, normalizedPath, basename });
    if (!byPath.has(normalizedPath)) {
      byPath.set(normalizedPath, hash);
    }
    if (!byBasename.has(basename)) {
      byBasename.set(basename, hash);
    }
  }

  return { entries, byPath, byBasename, invalidLines };
}

/**
 * Formats rows as standard `sha256sum` lines: `<hash>  <filename>`.
 */
export function formatChecksumList(
  rows: readonly ChecksumExportRow[],
  uppercase = false
): string {
  return rows
    .filter((row) => Boolean(row.hash && row.name))
    .map((row) => {
      const digest = uppercase ? row.hash.toUpperCase() : row.hash.toLowerCase();
      return `${digest}  ${row.name}`;
    })
    .join('\n');
}

/**
 * Matches a single file's computed hash against a parsed checksum list.
 * Checks normalized relative path first, then falls back to filename basename.
 */
export function matchFileChecksum(
  fileName: string,
  fileHash: string,
  parsed: ParsedChecksumList
): BatchChecksumMatchStatus {
  if (parsed.entries.length === 0 || !fileHash) {
    return 'none';
  }

  const normalized = normalizeChecksumPath(fileName);
  const basename = getChecksumBasename(normalized);
  const expected = parsed.byPath.get(normalized) ?? parsed.byBasename.get(basename);

  if (!expected) {
    return 'missing';
  }

  return expected === fileHash.toLowerCase() ? 'match' : 'different';
}

export function summarizeChecksumMatches(
  items: readonly { matchStatus: BatchChecksumMatchStatus }[]
): { match: number; different: number; missing: number } {
  let match = 0;
  let different = 0;
  let missing = 0;
  for (const item of items) {
    if (item.matchStatus === 'match') match += 1;
    else if (item.matchStatus === 'different') different += 1;
    else if (item.matchStatus === 'missing') missing += 1;
  }
  return { match, different, missing };
}
