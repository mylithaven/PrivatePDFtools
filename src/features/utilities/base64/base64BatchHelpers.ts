import { dedupeOutputFilenames } from '../../../lib/batchNames.ts';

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
  return dedupeOutputFilenames(names, (name) => {
    const cleaned = name.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
    return `${cleaned || 'encoded'}.b64.txt`;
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
