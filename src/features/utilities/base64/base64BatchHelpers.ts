import { dedupeOutputFilenames } from '../../../lib/batchNames.ts';
import {
  clampFilenameBase,
  MAX_OUTPUT_FILENAME_BASE_LENGTH,
} from '../../../lib/fileNames.ts';

const BASE64_SUFFIX = '.b64';

export const BASE64_ZIP_NAME = 'base64-encoded.zip';

export type Base64QueueStatus = 'pending' | 'encoding' | 'done' | 'error';

export interface Base64QueueItem {
  id: string;
  file: File;
  outputName: string;
  status: Base64QueueStatus;
  output: string;
  blob: Blob | null;
  error: string | null;
}

export function buildBatchBase64FileNames(names: readonly string[]): string[] {
  const maxBaseLength = Math.max(0, MAX_OUTPUT_FILENAME_BASE_LENGTH - BASE64_SUFFIX.length);
  return dedupeOutputFilenames(names, (name) => {
    const base = clampFilenameBase(name, maxBaseLength) || 'encoded';
    return `${base}${BASE64_SUFFIX}.txt`;
  });
}

export function appendUniqueBase64Files(
  current: readonly File[],
  incoming: readonly File[]
): File[] {
  const existing = new Set(current);
  const next = [...current];
  for (const file of incoming) {
    if (!existing.has(file)) {
      existing.add(file);
      next.push(file);
    }
  }
  return next;
}
