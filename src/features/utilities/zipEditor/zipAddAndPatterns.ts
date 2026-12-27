import {
  joinZipPath,
  matchZipGlob,
  normalizeZipGlob,
  sanitizeZipFolderPath,
  sanitizeZipPath,
} from '../../../lib/zipPaths';
import type { ZipEntryInfo } from '../../../services/zipEditService';

export const ZIP_PATTERNS_STORAGE_KEY = 'private-toolkit:zip-removal-patterns:v1';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface IncomingZipEntry {
  targetFolder: string;
  name: string;
  fullPath: string;
  file: File;
}

export interface ResolveIncomingResult {
  items: IncomingZipEntry[];
  error: string | null;
}

export interface ConflictPartition {
  conflicts: IncomingZipEntry[];
  fresh: IncomingZipEntry[];
}

export interface ZipChangeList {
  removed: string[];
  added: string[];
  replaced: string[];
}

function getBrowserStorage(): StorageLike | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

export function normalizePatternList(rawItems: readonly unknown[]): string[] {
  const seen = new Set<string>();
  const cleaned: string[] = [];

  for (const item of rawItems) {
    if (typeof item !== 'string') continue;
    try {
      const normalized = normalizeZipGlob(item);
      const key = normalized.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        cleaned.push(normalized);
      }
    } catch {
      // Ignore invalid entries from storage.
    }
  }

  return cleaned;
}

/**
 * Loads saved user-defined removal patterns from localStorage.
 * Only glob pattern strings are stored—never file names or ZIP contents.
 */
export function loadSavedRemovalPatterns(
  storage: StorageLike | null = getBrowserStorage()
): string[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(ZIP_PATTERNS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return normalizePatternList(parsed);
  } catch {
    return [];
  }
}

/**
 * Persists validated removal patterns in localStorage.
 */
export function saveRemovalPatterns(
  patterns: readonly string[],
  storage: StorageLike | null = getBrowserStorage()
): string[] {
  const cleaned = normalizePatternList(patterns);
  if (!storage) return cleaned;
  try {
    storage.setItem(ZIP_PATTERNS_STORAGE_KEY, JSON.stringify(cleaned));
  } catch {
    // Ignore quota or storage-blocked errors.
  }
  return cleaned;
}

export function validateNewRemovalPattern(rawPattern: string): {
  pattern: string | null;
  error: string | null;
} {
  const trimmed = rawPattern.trim();
  if (!trimmed) {
    return { pattern: null, error: 'Enter a pattern such as *.tmp or logs/.' };
  }
  try {
    return { pattern: normalizeZipGlob(trimmed), error: null };
  } catch (err) {
    return {
      pattern: null,
      error: err instanceof Error ? err.message : 'Pattern is not valid.',
    };
  }
}

export function matchEntriesByPattern(
  entries: readonly ZipEntryInfo[],
  pattern: string
): string[] {
  return entries
    .filter(
      (entry) =>
        !entry.isFolder &&
        matchZipGlob(entry.path, pattern, { caseInsensitive: true })
    )
    .map((entry) => entry.path);
}

/**
 * Resolves picked files or a dropped/picked folder (via webkitRelativePath) into
 * sanitised ZIP paths under targetFolder. Rejects unsafe folder paths and traversal.
 */
export function resolveIncomingZipFiles(
  files: readonly File[],
  rawTargetFolder?: string
): ResolveIncomingResult {
  let baseFolder = '';
  try {
    baseFolder = sanitizeZipFolderPath(rawTargetFolder);
  } catch (err) {
    return {
      items: [],
      error: err instanceof Error ? err.message : 'Target folder path is not valid.',
    };
  }

  const items: IncomingZipEntry[] = [];
  const seen = new Map<string, number>();

  for (const file of files) {
    const relRaw =
      (file as File & { webkitRelativePath?: string }).webkitRelativePath?.trim() || '';
    const candidatePath = relRaw ? relRaw : file.name;
    const checked = sanitizeZipPath(candidatePath);
    if (!checked.ok) {
      return {
        items: [],
        error: 'One selected item has an unsafe path and could not be added.',
      };
    }

    const parts = checked.path.split('/');
    const fileName = parts[parts.length - 1];
    const subFolder = parts.length > 1 ? `${parts.slice(0, -1).join('/')}/` : '';
    const targetFolder = `${baseFolder}${subFolder}`;

    let fullPath: string;
    try {
      fullPath = joinZipPath(targetFolder, fileName);
    } catch {
      return {
        items: [],
        error: 'One selected item has an unsafe path and could not be added.',
      };
    }

    const existingIdx = seen.get(fullPath);
    const entry: IncomingZipEntry = { targetFolder, name: fileName, fullPath, file };
    if (existingIdx !== undefined) {
      items[existingIdx] = entry;
    } else {
      seen.set(fullPath, items.length);
      items.push(entry);
    }
  }

  return { items, error: null };
}

export function partitionConflicts(
  incoming: readonly IncomingZipEntry[],
  existingPaths: ReadonlySet<string>
): ConflictPartition {
  const conflicts: IncomingZipEntry[] = [];
  const fresh: IncomingZipEntry[] = [];

  for (const item of incoming) {
    if (existingPaths.has(item.fullPath)) {
      conflicts.push(item);
    } else {
      fresh.push(item);
    }
  }

  return { conflicts, fresh };
}

export function computeZipChangeList(
  originalFilePaths: ReadonlySet<string>,
  currentFilePaths: ReadonlySet<string>,
  replacedFilePaths: ReadonlySet<string>
): ZipChangeList {
  const removed: string[] = [];
  const added: string[] = [];
  const replaced: string[] = [];

  for (const path of originalFilePaths) {
    if (!currentFilePaths.has(path)) {
      removed.push(path);
    } else if (replacedFilePaths.has(path)) {
      replaced.push(path);
    }
  }

  for (const path of currentFilePaths) {
    if (!originalFilePaths.has(path)) {
      added.push(path);
    }
  }

  removed.sort((a, b) => a.localeCompare(b));
  added.sort((a, b) => a.localeCompare(b));
  replaced.sort((a, b) => a.localeCompare(b));

  return { removed, added, replaced };
}
