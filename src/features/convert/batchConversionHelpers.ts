import { dedupeOutputFilenames } from '../../lib/batchNames';
import { getBaseName } from '../../lib/fileNames';

export type ConversionQueueItemStatus = 'pending' | 'processing' | 'done' | 'error';

export function appendUniqueFiles<T extends { file: File }>(
  current: readonly T[],
  incoming: readonly File[]
): File[] {
  const existing = new Set(current.map((item) => item.file));
  return incoming.filter((file) => !existing.has(file));
}

export function buildBatchPdfFilenames(
  inputFilenames: readonly string[],
  options: {
    stripExtension?: string;
    fallbackBase?: string;
    singleCustomFilename?: string;
  } = {}
): string[] {
  const {
    stripExtension,
    fallbackBase = 'document',
    singleCustomFilename,
  } = options;

  if (inputFilenames.length === 1 && singleCustomFilename !== undefined) {
    const cleaned = singleCustomFilename.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
    if (cleaned) {
      const base = getBaseName(cleaned, {
        extension: '.pdf',
        sanitize: true,
        fallback: fallbackBase,
      });
      return [`${base}.pdf`];
    }
  }

  return dedupeOutputFilenames(inputFilenames, (name) => {
    const base = getBaseName(name, {
      extension: stripExtension,
      sanitize: true,
      fallback: fallbackBase,
    });
    return `${base}.pdf`;
  });
}

export function summarizeBatchCounts(
  statuses: readonly ConversionQueueItemStatus[]
): {
  total: number;
  succeeded: number;
  failed: number;
  pending: number;
} {
  let succeeded = 0;
  let failed = 0;
  let pending = 0;

  for (const status of statuses) {
    if (status === 'done') succeeded += 1;
    else if (status === 'error') failed += 1;
    else pending += 1;
  }

  return {
    total: statuses.length,
    succeeded,
    failed,
    pending,
  };
}
