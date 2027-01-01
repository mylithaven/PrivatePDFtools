import { applyFileCountCap, MAX_SMART_DROP_FILES } from '../features/smartdrop/smartDropUtils';

/**
 * In-memory session store for the dedicated /smartdrop workspace.
 * Keeps files, cap-skip counts, and a 1-step undo snapshot strictly in browser memory —
 * never uses localStorage, sessionStorage, or IndexedDB (PRIV-2, PRIV-4).
 */
export interface SmartDropSessionSnapshot {
  files: File[];
  skippedCount: number;
}

export type SmartDropUndoReason = 'clear' | 'remove';

let sessionFiles: File[] = [];
let sessionSkippedCount = 0;
let undoSnapshot: SmartDropSessionSnapshot | null = null;
let undoReason: SmartDropUndoReason | null = null;
let filenameCuesEnabled = false;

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

export function getSmartDropUndoState(): { canUndo: boolean; reason: SmartDropUndoReason | null } {
  return {
    canUndo: undoSnapshot !== null,
    reason: undoSnapshot ? undoReason : null,
  };
}

export function getSmartDropFilenameCuesEnabled(): boolean {
  return filenameCuesEnabled;
}

export function setSmartDropFilenameCuesEnabled(enabled: boolean): boolean {
  filenameCuesEnabled = Boolean(enabled);
  return filenameCuesEnabled;
}

export function setSmartDropSession(
  files: readonly File[],
  maxFiles: number = MAX_SMART_DROP_FILES
): SmartDropSessionSnapshot {
  const valid = toValidFiles(files);
  const { nextFiles, skippedCount } = applyFileCountCap([], valid, maxFiles);
  sessionFiles = nextFiles;
  sessionSkippedCount = skippedCount;
  undoSnapshot = null;
  undoReason = null;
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
  undoSnapshot = null;
  undoReason = null;
  return snapshot();
}

export function removeSmartDropFile(index: number): SmartDropSessionSnapshot {
  if (index < 0 || index >= sessionFiles.length) {
    return snapshot();
  }
  undoSnapshot = snapshot();
  undoReason = 'remove';
  sessionFiles = sessionFiles.filter((_, idx) => idx !== index);
  sessionSkippedCount = 0;
  return snapshot();
}

export function removeSmartDropIndices(indices: Iterable<number>): SmartDropSessionSnapshot {
  const removeSet = new Set(indices);
  if (removeSet.size === 0 || !sessionFiles.some((_, idx) => removeSet.has(idx))) {
    return snapshot();
  }
  undoSnapshot = snapshot();
  undoReason = 'remove';
  sessionFiles = sessionFiles.filter((_, idx) => !removeSet.has(idx));
  sessionSkippedCount = 0;
  return snapshot();
}

export function clearSmartDropSession(): void {
  if (sessionFiles.length > 0) {
    undoSnapshot = snapshot();
    undoReason = 'clear';
  }
  sessionFiles = [];
  sessionSkippedCount = 0;
}

export function undoSmartDropSession(): SmartDropSessionSnapshot {
  if (!undoSnapshot) {
    return snapshot();
  }
  sessionFiles = [...undoSnapshot.files];
  sessionSkippedCount = undoSnapshot.skippedCount;
  undoSnapshot = null;
  undoReason = null;
  return snapshot();
}

export function resetSmartDropSessionForTests(): void {
  sessionFiles = [];
  sessionSkippedCount = 0;
  undoSnapshot = null;
  undoReason = null;
  filenameCuesEnabled = false;
}
