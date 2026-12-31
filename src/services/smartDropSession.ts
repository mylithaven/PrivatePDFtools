import { applyFileCountCap, MAX_SMART_DROP_FILES } from '../features/smartdrop/smartDropUtils';

/**
 * In-memory session store for the dedicated /smartdrop workspace.
 * Keeps files and cap-skip counts strictly in browser memory — never uses
 * localStorage, sessionStorage, or IndexedDB (PRIV-2, PRIV-4).
 */
export interface SmartDropSessionSnapshot {
  files: File[];
  skippedCount: number;
}

let sessionFiles: File[] = [];
let sessionSkippedCount = 0;

function snapshot(): SmartDropSessionSnapshot {
  return {
    files: [...sessionFiles],
    skippedCount: sessionSkippedCount,
  };
}

function toValidFiles(files: readonly File[]): File[] {
  return files.filter((file): file is File => Boolean(file));
}

export function getSmartDropSession(): SmartDropSessionSnapshot {
  return snapshot();
}

export function setSmartDropSession(
  files: readonly File[],
  maxFiles: number = MAX_SMART_DROP_FILES
): SmartDropSessionSnapshot {
  const valid = toValidFiles(files);
  const { nextFiles, skippedCount } = applyFileCountCap([], valid, maxFiles);
  sessionFiles = nextFiles;
  sessionSkippedCount = skippedCount;
  return snapshot();
}

export function addSmartDropFiles(
  incoming: readonly File[],
  maxFiles: number = MAX_SMART_DROP_FILES
): SmartDropSessionSnapshot {
  const valid = toValidFiles(incoming);
  if (valid.length === 0) {
    return snapshot();
  }
  const { nextFiles, skippedCount } = applyFileCountCap(sessionFiles, valid, maxFiles);
  sessionFiles = nextFiles;
  sessionSkippedCount = skippedCount;
  return snapshot();
}

export function removeSmartDropFile(index: number): SmartDropSessionSnapshot {
  if (index < 0 || index >= sessionFiles.length) {
    return snapshot();
  }
  sessionFiles = sessionFiles.filter((_, idx) => idx !== index);
  sessionSkippedCount = 0;
  return snapshot();
}

export function removeSmartDropIndices(indices: Iterable<number>): SmartDropSessionSnapshot {
  const removeSet = new Set(indices);
  if (removeSet.size === 0) {
    return snapshot();
  }
  sessionFiles = sessionFiles.filter((_, idx) => !removeSet.has(idx));
  sessionSkippedCount = 0;
  return snapshot();
}

export function clearSmartDropSession(): void {
  sessionFiles = [];
  sessionSkippedCount = 0;
}
