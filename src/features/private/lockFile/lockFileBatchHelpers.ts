import { dedupeOutputFilenames } from '../../../lib/batchNames';

export const LARGE_LOCK_FILE_BYTES = 250 * 1024 * 1024;
export const LOCKED_ZIP_NAME = 'locked-files.zip';
export const UNLOCKED_ZIP_NAME = 'unlocked-files.zip';

export type LockFileItemStatus = 'pending' | 'processing' | 'done' | 'error';

export interface LockFileQueueItem {
  id: string;
  file: File;
  detectedLocked: boolean | null;
  confirmedLarge: boolean;
  status: LockFileItemStatus;
  progress: number;
  error: string | null;
  outputName: string | null;
  outputBlob: Blob | null;
}

/**
 * Generates collision-free `<name>.locked` filenames for a batch of files.
 */
export function buildBatchLockedFileNames(originalNames: readonly string[]): string[] {
  return dedupeOutputFilenames(originalNames, (name) => {
    const cleaned = name.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '') || 'document';
    return cleaned.toLowerCase().endsWith('.locked') ? cleaned : `${cleaned}.locked`;
  });
}

/**
 * Ensures restored filenames after unlocking are unique (case-insensitively),
 * appending `-2`, `-3`, ... before the extension if two locked files held the
 * same original name.
 */
export function dedupeRestoredFileNames(restoredNames: readonly string[]): string[] {
  return dedupeOutputFilenames(restoredNames, (name) => name.trim() || 'unlocked-file');
}

/**
 * Decides the auto-selected mode for a newly populated queue:
 * - all locked -> 'unlock'
 * - all plain -> 'lock'
 * - mixed or unknown -> null (leave user choice unchanged)
 */
export function detectQueueMode(
  flags: readonly (boolean | null)[]
): 'lock' | 'unlock' | null {
  if (flags.length === 0 || flags.some((f) => f === null)) return null;
  if (flags.every((f) => f === true)) return 'unlock';
  if (flags.every((f) => f === false)) return 'lock';
  return null;
}
