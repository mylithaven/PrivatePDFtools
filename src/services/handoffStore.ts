import { isFileAccepted } from '../lib/fileAccept';

/**
 * In-memory handoff store for passing user-selected File objects between views
 * (e.g. from Smart Drop to a chosen tool) without touching localStorage,
 * sessionStorage, or IndexedDB (PRIV-2, PRIV-4).
 */
let incomingFiles: File[] = [];

export function setIncoming(files: readonly File[]): void {
  incomingFiles = files.filter((file): file is File => Boolean(file));
}

export function hasIncoming(accept?: string): boolean {
  return incomingFiles.some((file) => isFileAccepted(file, accept));
}

export function getIncomingCount(accept?: string): number {
  return incomingFiles.filter((file) => isFileAccepted(file, accept)).length;
}

export function takeIncoming(accept?: string, multiple = true): File[] {
  if (incomingFiles.length === 0) {
    return [];
  }

  const matchedIndices: number[] = [];
  for (let i = 0; i < incomingFiles.length; i += 1) {
    if (isFileAccepted(incomingFiles[i], accept)) {
      matchedIndices.push(i);
    }
  }

  if (matchedIndices.length === 0) {
    return [];
  }

  const takenIndices = multiple ? matchedIndices : matchedIndices.slice(0, 1);
  const takenSet = new Set(takenIndices);
  const taken = takenIndices.map((index) => incomingFiles[index]);
  incomingFiles = incomingFiles.filter((_, index) => !takenSet.has(index));

  return taken;
}

export function clear(): void {
  incomingFiles = [];
}
