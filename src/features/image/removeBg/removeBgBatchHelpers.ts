import { dedupeOutputFilenames } from '../../../lib/batchNames';
import { getBaseName } from '../../../lib/fileNames';

export const REMOVE_BG_BATCH_LIMIT = 20;
export const REMOVE_BG_ZIP_NAME = 'transparent-portraits.zip';

export type RemoveBgItemStatus = 'pending' | 'processing' | 'done' | 'error';

export interface RemoveBgQueueItem {
  id: string;
  file: File;
  inputPreviewUrl: string;
  status: RemoveBgItemStatus;
  progress: number;
  error: string | null;
  outputName: string | null;
  outputBlob: Blob | null;
  outputPreviewUrl: string | null;
  width: number | null;
  height: number | null;
  originalWidth: number | null;
  originalHeight: number | null;
}

export interface AppendRemoveBgResult {
  added: File[];
  skippedOverLimit: number;
}

function fileSignature(file: File): string {
  return `${file.name}::${file.size}::${file.lastModified}`;
}

/**
 * Appends unique incoming image files up to `maxCount` (default 20), returning
 * the accepted slice plus how many extra files were skipped for memory safety.
 */
export function appendRemoveBgFiles(
  existing: readonly { file: File }[],
  incoming: readonly File[],
  maxCount: number = REMOVE_BG_BATCH_LIMIT
): AppendRemoveBgResult {
  const seen = new Set(existing.map((item) => fileSignature(item.file)));
  const uniqueIncoming: File[] = [];

  for (const file of incoming) {
    const key = fileSignature(file);
    if (seen.has(key)) continue;
    seen.add(key);
    uniqueIncoming.push(file);
  }

  const remainingSlots = Math.max(0, maxCount - existing.length);
  const added = uniqueIncoming.slice(0, remainingSlots);
  const skippedOverLimit = Math.max(0, uniqueIncoming.length - added.length);

  return { added, skippedOverLimit };
}

/**
 * Generates collision-free `<base>-transparent.png` filenames for a batch.
 */
export function buildBatchRemoveBgFilenames(inputNames: readonly string[]): string[] {
  return dedupeOutputFilenames(inputNames, (name) => {
    const base = getBaseName(name, { sanitize: true, fallback: 'portrait' });
    return `${base}-transparent.png`;
  });
}

export function revokeQueueItemUrls(item: {
  inputPreviewUrl?: string | null;
  outputPreviewUrl?: string | null;
}): void {
  if (item.inputPreviewUrl) {
    URL.revokeObjectURL(item.inputPreviewUrl);
  }
  if (item.outputPreviewUrl) {
    URL.revokeObjectURL(item.outputPreviewUrl);
  }
}
