import type { Locale } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import { runSequentialBatch } from '../../../lib/batchRunner';
import { renderPdfFirstPageThumbnail } from '../../../services/pdfService';
import {
  convertPdfToWord,
  type PdfToWordResult,
} from '../../../services/pdfToWordService';
import { createZipBlob } from '../../../services/zipService';
import type { ConversionQueueItemStatus } from '../batchConversionHelpers';
import type { PdfToWordQueueItem } from './PdfToWordFileList';

export type PdfMetaCheckResult =
  | { ok: true; thumbnailUrl: string; pageCount: number }
  | { ok: false; locked: boolean; message: string };

export async function inspectPdfForQueue(
  pdfFile: File,
  locale: Locale,
  password?: string
): Promise<PdfMetaCheckResult> {
  try {
    const res = await renderPdfFirstPageThumbnail(pdfFile, 120, password);
    return { ok: true, thumbnailUrl: res.thumbnailUrl, pageCount: res.pageCount };
  } catch (err) {
    return {
      ok: false,
      locked: isPasswordRequiredError(err),
      message: getFriendlyErrorMessage(err, locale),
    };
  }
}

interface BatchOutcomeItem {
  ok: boolean;
  scanned?: boolean;
  result?: PdfToWordResult;
}

export interface PdfToWordBatchRunResult {
  aborted: boolean;
  succeeded: PdfToWordResult[];
  scannedCount: number;
  zipBlob: Blob | null;
}

export interface RunPdfToWordBatchOptions {
  items: readonly PdfToWordQueueItem[];
  outputNames: readonly string[];
  pageBreaks: boolean;
  includePageLabels: boolean;
  signal: AbortSignal;
  locale: Locale;
  noTextErrorMessage: string;
  onItemStatus: (
    id: string,
    patch: {
      itemStatus: ConversionQueueItemStatus;
      error: string | null;
      result: PdfToWordResult | null;
      needsPassword?: boolean;
      passwordError?: string | null;
      clearPassword?: boolean;
    }
  ) => void;
  onItemStart: (index: number, total: number) => void;
  onProgress: (pct: number, message?: string) => void;
}

export async function runPdfToWordBatch(
  options: RunPdfToWordBatchOptions
): Promise<PdfToWordBatchRunResult> {
  const {
    items,
    outputNames,
    pageBreaks,
    includePageLabels,
    signal,
    locale,
    noTextErrorMessage,
    onItemStatus,
    onItemStart,
    onProgress,
  } = options;

  const batchOutcome = await runSequentialBatch<PdfToWordQueueItem, BatchOutcomeItem>(
    items,
    async (item, index, itemSignal) => {
      onItemStatus(item.id, { itemStatus: 'processing', error: null, result: null });
      onItemStart(index, items.length);

      try {
        const output = await convertPdfToWord(
          item.file,
          {
            password: item.password,
            pageBreaks,
            includePageLabels,
            outputFilename: outputNames[index],
            signal: itemSignal,
          },
          items.length === 1
            ? (pct, msg) => {
                if (!itemSignal?.aborted) {
                  onProgress(pct, msg);
                }
              }
            : undefined
        );

        if (itemSignal?.aborted) {
          throw new DOMException('Aborted', 'AbortError');
        }

        if (!output.hasText || !output.blob) {
          onItemStatus(item.id, {
            itemStatus: 'error',
            error: noTextErrorMessage,
            result: output,
          });
          return { ok: false, scanned: true };
        }

        onItemStatus(item.id, { itemStatus: 'done', error: null, result: output });
        return { ok: true, result: output };
      } catch (err) {
        if (itemSignal?.aborted || (err instanceof Error && err.name === 'AbortError')) {
          throw err;
        }
        const friendly = getFriendlyErrorMessage(err, locale);
        const locked = isPasswordRequiredError(err);
        onItemStatus(item.id, {
          itemStatus: 'error',
          error: friendly,
          result: null,
          needsPassword: locked ? true : undefined,
          passwordError: locked ? friendly : undefined,
          clearPassword: locked,
        });
        return { ok: false, scanned: false };
      }
    },
    {
      signal,
      onProgress: ({ completed, total }) => {
        if (total > 1) {
          onProgress(Math.min(88, Math.round((completed / total) * 88)));
        }
      },
    }
  );

  if (batchOutcome.aborted || signal.aborted) {
    return { aborted: true, succeeded: [], scannedCount: 0, zipBlob: null };
  }

  const succeeded = batchOutcome.results
    .filter((entry): entry is { ok: true; result: PdfToWordResult } => entry.ok && Boolean(entry.result))
    .map((entry) => entry.result);
  const scannedCount = batchOutcome.results.filter((entry) => !entry.ok && entry.scanned).length;

  let zipBlob: Blob | null = null;
  if (succeeded.length > 1) {
    const zipInputs = succeeded
      .filter((res): res is PdfToWordResult & { blob: Blob } => Boolean(res.blob))
      .map((res) => ({ name: res.name, blob: res.blob }));
    zipBlob = await createZipBlob(zipInputs, (pct, msg) => {
      if (!signal.aborted) {
        onProgress(pct, msg);
      }
    });
    if (signal.aborted) {
      return { aborted: true, succeeded: [], scannedCount, zipBlob: null };
    }
  }

  return { aborted: false, succeeded, scannedCount, zipBlob };
}

export function buildExtractedPreviewText(
  result: PdfToWordResult | undefined,
  includePageLabels: boolean,
  pageLabelTemplate: string
): string {
  if (!result || !result.hasText) return '';
  return result.extracted.pages
    .map((p) =>
      includePageLabels && result.extracted.pages.length > 1
        ? `${pageLabelTemplate.replace('{page}', String(p.pageNumber))}\n${p.text}`
        : p.text
    )
    .filter(Boolean)
    .join('\n\n');
}

export function applyPdfToWordMeta(
  item: PdfToWordQueueItem,
  meta: PdfMetaCheckResult,
  password?: string
): PdfToWordQueueItem {
  if (meta.ok) {
    return {
      ...item,
      thumbnailUrl: meta.thumbnailUrl,
      pageCount: meta.pageCount,
      metaLoading: false,
      metaError: null,
      needsPassword: false,
      passwordError: null,
      password,
      itemStatus: 'pending',
      error: null,
    };
  }
  return {
    ...item,
    metaLoading: false,
    metaError: meta.locked ? null : meta.message,
    needsPassword: meta.locked,
    passwordError: meta.locked && password ? meta.message : null,
    password: meta.locked ? undefined : item.password,
  };
}

export function applyPdfToWordPatch(
  item: PdfToWordQueueItem,
  patch: {
    itemStatus: ConversionQueueItemStatus;
    error: string | null;
    result: PdfToWordResult | null;
    needsPassword?: boolean;
    passwordError?: string | null;
    clearPassword?: boolean;
  }
): PdfToWordQueueItem {
  return {
    ...item,
    itemStatus: patch.itemStatus,
    error: patch.error,
    result: patch.result,
    needsPassword: patch.needsPassword !== undefined ? patch.needsPassword : item.needsPassword,
    passwordError: patch.passwordError !== undefined ? patch.passwordError : item.passwordError,
    password: patch.clearPassword ? undefined : item.password,
  };
}
