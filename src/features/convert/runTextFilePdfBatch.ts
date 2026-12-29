import { getFriendlyErrorMessage } from '../../lib';
import { runSequentialBatch } from '../../lib/batchRunner';
import type { Locale } from '../../i18n';
import { createZipBlob } from '../../services/zipService';
import type { ConversionQueueItemStatus } from './batchConversionHelpers';

export interface TextFileQueueItem {
  id: string;
  file: File;
}

export interface TextFileBatchResult<TResult extends { name: string; blob: Blob }> {
  aborted: boolean;
  succeeded: TResult[];
  failedCount: number;
  zipBlob: Blob | null;
}

interface BatchOutcomeItem<TResult> {
  ok: boolean;
  result?: TResult;
}

export async function runTextFilePdfBatch<
  TItem extends TextFileQueueItem,
  TResult extends { name: string; blob: Blob },
>(options: {
  items: readonly TItem[];
  outputNames: readonly string[];
  signal: AbortSignal;
  locale: Locale;
  readErrorMessage: string;
  emptyFileErrorMessage?: string;
  onItemStatus: (
    id: string,
    itemStatus: ConversionQueueItemStatus,
    error: string | null,
    result: TResult | null
  ) => void;
  onItemStart: (index: number, total: number) => void;
  onProgress: (pct: number, message?: string) => void;
  convertContent: (content: string, outputFilename: string) => Promise<TResult>;
}): Promise<TextFileBatchResult<TResult>> {
  const {
    items,
    outputNames,
    signal,
    locale,
    readErrorMessage,
    emptyFileErrorMessage,
    onItemStatus,
    onItemStart,
    onProgress,
    convertContent,
  } = options;

  const batchOutcome = await runSequentialBatch<TItem, BatchOutcomeItem<TResult>>(
    items,
    async (item, index, itemSignal) => {
      onItemStatus(item.id, 'processing', null, null);
      onItemStart(index, items.length);

      try {
        let content: string;
        try {
          content = await item.file.text();
        } catch {
          onItemStatus(item.id, 'error', readErrorMessage, null);
          return { ok: false };
        }

        if (emptyFileErrorMessage && !content.trim()) {
          onItemStatus(item.id, 'error', emptyFileErrorMessage, null);
          return { ok: false };
        }

        if (itemSignal?.aborted) {
          throw new DOMException('Aborted', 'AbortError');
        }

        const output = await convertContent(content, outputNames[index]);

        if (itemSignal?.aborted) {
          throw new DOMException('Aborted', 'AbortError');
        }

        onItemStatus(item.id, 'done', null, output);
        return { ok: true, result: output };
      } catch (err) {
        if (itemSignal?.aborted || (err instanceof Error && err.name === 'AbortError')) {
          throw err;
        }
        const friendly = getFriendlyErrorMessage(err, locale);
        onItemStatus(item.id, 'error', friendly, null);
        return { ok: false };
      }
    },
    {
      signal,
      onProgress: ({ completed, total }) => {
        onProgress(Math.min(88, Math.round((completed / total) * 88)));
      },
    }
  );

  if (batchOutcome.aborted || signal.aborted) {
    return { aborted: true, succeeded: [], failedCount: 0, zipBlob: null };
  }

  const succeeded = batchOutcome.results
    .filter((entry): entry is { ok: true; result: TResult } => entry.ok && entry.result !== undefined)
    .map((entry) => entry.result);
  const failedCount = items.length - succeeded.length;

  let zipBlob: Blob | null = null;
  if (succeeded.length > 1) {
    zipBlob = await createZipBlob(
      succeeded.map((res) => ({ name: res.name, blob: res.blob })),
      (pct, msg) => {
        if (!signal.aborted) {
          onProgress(pct, msg);
        }
      }
    );
    if (signal.aborted) {
      return { aborted: true, succeeded: [], failedCount, zipBlob: null };
    }
  }

  return {
    aborted: false,
    succeeded,
    failedCount,
    zipBlob,
  };
}
