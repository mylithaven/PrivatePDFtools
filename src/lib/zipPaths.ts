import { ToolkitError } from './errors';
import { formatFileSize } from './format';

export type ZipPathErrorReason =
  | 'EMPTY'
  | 'NULL_BYTE'
  | 'BACKSLASH'
  | 'ABSOLUTE'
  | 'TRAVERSAL';

export type ZipPathResult =
  | { ok: true; path: string }
  | { ok: false; reason: ZipPathErrorReason };

export interface ZipGlobOptions {
  caseInsensitive?: boolean;
}

const WINDOWS_DRIVE_RE = /^[a-zA-Z]:/;

const PATH_ERROR_MESSAGES: Record<ZipPathErrorReason, string> = {
  EMPTY: 'ZIP entry path cannot be empty.',
  NULL_BYTE: 'ZIP entry path contains an invalid character.',
  BACKSLASH: 'ZIP entry path must not contain backslashes.',
  ABSOLUTE: 'ZIP entry path must be relative, not absolute.',
  TRAVERSAL: 'ZIP entry path must not contain ".." segments.',
};

function validateRawZipText(raw: string): ZipPathErrorReason | null {
  if (raw.includes('\0')) return 'NULL_BYTE';
  if (raw.includes('\\')) return 'BACKSLASH';
  if (raw.startsWith('/') || WINDOWS_DRIVE_RE.test(raw)) return 'ABSOLUTE';
  return null;
}

function normalizeSegments(raw: string): { segments: string[]; hasTraversal: boolean } {
  const parts = raw.split('/');
  const segments: string[] = [];

  for (const part of parts) {
    if (part === '' || part === '.') {
      continue;
    }
    if (part === '..') {
      return { segments: [], hasTraversal: true };
    }
    segments.push(part);
  }

  return { segments, hasTraversal: false };
}

/**
 * Normalises and sanitises a relative POSIX-style ZIP entry path.
 * Rejects empty paths, null bytes, backslashes, absolute paths, and ".." traversal.
 */
export function sanitizeZipPath(
  rawPath: string,
  options?: { allowTrailingSlash?: boolean }
): ZipPathResult {
  const trimmed = rawPath.trim();
  if (!trimmed) {
    return { ok: false, reason: 'EMPTY' };
  }

  const invalid = validateRawZipText(trimmed);
  if (invalid) {
    return { ok: false, reason: invalid };
  }

  const wantsFolderSlash = Boolean(options?.allowTrailingSlash) && trimmed.endsWith('/');
  const { segments, hasTraversal } = normalizeSegments(trimmed);
  if (hasTraversal) {
    return { ok: false, reason: 'TRAVERSAL' };
  }
  if (segments.length === 0) {
    return { ok: false, reason: 'EMPTY' };
  }

  const joined = segments.join('/');
  return { ok: true, path: wantsFolderSlash ? `${joined}/` : joined };
}

export function assertSafeZipPath(
  rawPath: string,
  options?: { allowTrailingSlash?: boolean }
): string {
  const result = sanitizeZipPath(rawPath, options);
  if (!result.ok) {
    throw new ToolkitError('INVALID_FILE', PATH_ERROR_MESSAGES[result.reason]);
  }
  return result.path;
}

/**
 * Normalises a target folder path inside a ZIP.
 * Empty input maps to '' (archive root); non-empty returns 'dir/sub/'.
 */
export function sanitizeZipFolderPath(rawFolder?: string): string {
  if (!rawFolder) {
    return '';
  }
  const trimmed = rawFolder.trim();
  if (!trimmed || trimmed === '.') {
    return '';
  }

  const invalid = validateRawZipText(trimmed);
  if (invalid) {
    throw new ToolkitError('INVALID_FILE', PATH_ERROR_MESSAGES[invalid]);
  }

  const { segments, hasTraversal } = normalizeSegments(trimmed);
  if (hasTraversal) {
    throw new ToolkitError('INVALID_FILE', PATH_ERROR_MESSAGES.TRAVERSAL);
  }
  if (segments.length === 0) {
    return '';
  }
  return `${segments.join('/')}/`;
}

/**
 * Safely joins a target folder and a single file name (no slashes allowed inside fileName).
 */
export function joinZipPath(targetFolder: string | undefined, fileName: string): string {
  const folder = sanitizeZipFolderPath(targetFolder);
  const safeName = assertSafeZipPath(fileName);
  if (safeName.includes('/')) {
    throw new ToolkitError('INVALID_FILE', 'Added file name must not contain path separators.');
  }
  return `${folder}${safeName}`;
}

export function normalizeZipGlob(rawPattern: string): string {
  const trimmed = rawPattern.trim();
  if (!trimmed) {
    throw new ToolkitError('INVALID_FILE', 'Pattern cannot be empty.');
  }

  const invalid = validateRawZipText(trimmed);
  if (invalid) {
    throw new ToolkitError('INVALID_FILE', PATH_ERROR_MESSAGES[invalid]);
  }

  const isFolderPrefix = trimmed.endsWith('/');
  const { segments, hasTraversal } = normalizeSegments(trimmed);
  if (hasTraversal) {
    throw new ToolkitError('INVALID_FILE', PATH_ERROR_MESSAGES.TRAVERSAL);
  }
  if (segments.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Pattern cannot be empty.');
  }

  return isFolderPrefix ? `${segments.join('/')}/` : segments.join('/');
}

/**
 * Linear-time wildcard matcher for a single path segment (supports '*').
 * Immune to ReDoS regardless of pattern shape.
 */
function matchSegmentWildcard(segment: string, pattern: string): boolean {
  if (pattern === '*') return true;
  if (!pattern.includes('*')) return segment === pattern;

  let sIdx = 0;
  let pIdx = 0;
  let starIdx = -1;
  let matchIdx = 0;

  while (sIdx < segment.length) {
    if (pIdx < pattern.length && pattern[pIdx] === segment[sIdx]) {
      sIdx += 1;
      pIdx += 1;
    } else if (pIdx < pattern.length && pattern[pIdx] === '*') {
      starIdx = pIdx;
      matchIdx = sIdx;
      pIdx += 1;
    } else if (starIdx !== -1) {
      pIdx = starIdx + 1;
      matchIdx += 1;
      sIdx = matchIdx;
    } else {
      return false;
    }
  }

  while (pIdx < pattern.length && pattern[pIdx] === '*') {
    pIdx += 1;
  }

  return pIdx === pattern.length;
}

/**
 * Matches a sanitised ZIP entry path against a glob pattern.
 * Supports:
 *  - "**" matching zero or more path segments (e.g. "**\/*.tmp", "src/**")
 *  - "*" matching any characters within a single segment (e.g. "*.log")
 *  - "folder/" prefix matching the folder itself and everything inside it
 */
export function matchZipGlob(
  rawEntryPath: string,
  rawPattern: string,
  options?: ZipGlobOptions
): boolean {
  const entryRes = sanitizeZipPath(rawEntryPath, { allowTrailingSlash: true });
  if (!entryRes.ok) {
    return false;
  }

  const normalizedPattern = normalizeZipGlob(rawPattern);
  const caseFold = (s: string) => (options?.caseInsensitive ? s.toLowerCase() : s);
  const entryPath = caseFold(entryRes.path);
  const pattern = caseFold(normalizedPattern);

  // Folder prefix rule: "logs/" matches "logs/" and "logs/a/b.txt" (not "logs2/a.txt").
  if (pattern.endsWith('/')) {
    const cleanEntry = entryPath.endsWith('/') ? entryPath : entryPath;
    return cleanEntry === pattern || cleanEntry.startsWith(pattern);
  }

  const entrySegments = entryPath.replace(/\/+$/, '').split('/');
  const patternSegments = pattern.split('/');

  // Iterative DP avoids exponential backtracking on multiple "**" segments.
  const rows = patternSegments.length + 1;
  const cols = entrySegments.length + 1;
  const dp: boolean[][] = Array.from({ length: rows }, () => Array<boolean>(cols).fill(false));
  dp[0][0] = true;

  for (let i = 1; i < rows; i += 1) {
    if (patternSegments[i - 1] === '**') {
      dp[i][0] = dp[i - 1][0];
    }
  }

  for (let i = 1; i < rows; i += 1) {
    const pSeg = patternSegments[i - 1];
    for (let j = 1; j < cols; j += 1) {
      if (pSeg === '**') {
        dp[i][j] = dp[i - 1][j] || dp[i][j - 1];
      } else if (dp[i - 1][j - 1] && matchSegmentWildcard(entrySegments[j - 1], pSeg)) {
        dp[i][j] = true;
      }
    }
  }

  return dp[rows - 1][cols - 1];
}

export function formatZipSize(bytes: number): string {
  return formatFileSize(bytes);
}

export function formatSizeDelta(beforeBytes: number, afterBytes: number): string {
  const diff = afterBytes - beforeBytes;
  if (!Number.isFinite(diff) || diff === 0) return '0 B';
  return diff < 0 ? `-${formatFileSize(Math.abs(diff))}` : `+${formatFileSize(diff)}`;
}
