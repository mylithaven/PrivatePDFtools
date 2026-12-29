import type { Locale } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import { runSequentialBatch } from '../../../lib/batchRunner';
import type { DownloadableFileItem } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import {
  extractTextFromPdf,
  renderPdfFirstPageThumbnail,
  type PdfToTextResult,
} from '../../../services/pdfService';
import type { ConversionQueueItemStatus } from '../../convert/batchConversionHelpers';
import {
  buildCombinedTxtFilename,
  formatCombinedPdfTexts,
  formatSinglePdfText,
  type PdfToTextExtractedEntry,
  type PdfToTextOutputMode,
} from './textFormatting';

export interface PdfToTextQueueItem {
  id: string;
  file: File;
  pageCount: number | null;
  thumbnailUrl: string | null;
  metaLoading: boolean;
  metaError: string | null;
  needsPassword: boolean;
  passwordError: string | null;
  /** Kept strictly in browser memory until removed or reset (PRIV-5). */
  password?: string;
  itemStatus: ConversionQueueItemStatus;
  error: string | null;
  extracted: PdfToTextResult | null;
  outputName: string | null;
  outputSize: number | null;
}

export type PdfMetaCheckResult =
  | { ok: true; thumbnailUrl: string; pageCount: number }
  | { ok: false; locked: boolean; message: string };

export async function inspectPdfForTextQueue(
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

export interface PdfToTextItemPatch {
  itemStatus: ConversionQueueItemStatus;
  error: string | null;
  extracted: PdfToTextResult | null;
  outputName?: string | null;
  outputSize?: number | null;
  needsPassword?: boolean;
  passwordError?: string | null;
  clearPassword?: boolean;
}

interface BatchOutcomeItem {
  ok: boolean;
  scanned?: boolean;
  entry?: PdfToTextExtractedEntry;
}

export interface PdfToTextBatchRunResult {
  aborted: boolean;
  succeeded: PdfToTextExtractedEntry[];
  scannedCount: number;
}

export interface RunPdfToTextBatchOptions {
  items: readonly PdfToTextQueueItem[];
  outputNames: readonly string[];
  signal: AbortSignal;
  locale: Locale;
  noTextErrorMessage: string;
  onItemStatus: (id: string, patch: PdfToTextItemPatch) => void;
  onProgress: (pct: number, message?: string) => void;
  formatItemStep: (done: number, total: number, pageStep: string) => string;
}

export async function runPdfToTextBatch(
  options: RunPdfToTextBatchOptions
): Promise<PdfToTextBatchRunResult> {
  const {
    items,
    outputNames,
    signal,
    locale,
    noTextErrorMessage,
    onItemStatus,
    onProgress,
    formatItemStep,
  } = options;

  const total = items.length;
  const batchOutcome = await runSequentialBatch<PdfToTextQueueItem, BatchOutcomeItem>(
    items,
    async (item, index, itemSignal) => {
      onItemStatus(item.id, {
        itemStatus: 'processing',
        error: null,
        extracted: null,
        outputName: null,
        outputSize: null,
      });

      try {
        const extracted = await extractTextFromPdf(
          item.file,
          { password: item.password, signal: itemSignal },
          (pct, msg) => {
            if (itemSignal?.aborted) return;
            if (total === 1) {
              onProgress(pct, msg);
            } else {
              const overall = Math.min(92, Math.round(((index + pct / 100) / total) * 92));
              onProgress(overall, formatItemStep(index + 1, total, msg));
            }
          }
        );

        if (itemSignal?.aborted) {
          throw new DOMException('Aborted', 'AbortError');
        }

        if (!extracted.hasText) {
          onItemStatus(item.id, {
            itemStatus: 'error',
            error: noTextErrorMessage,
            extracted,
            outputName: null,
            outputSize: null,
          });
          return { ok: false, scanned: true };
        }

        const entry: PdfToTextExtractedEntry = {
          id: item.id,
          sourceName: item.file.name,
          outputName: outputNames[index],
          extracted,
        };
        onItemStatus(item.id, {
          itemStatus: 'done',
          error: null,
          extracted,
          outputName: entry.outputName,
          outputSize: null,
        });
        return { ok: true, entry };
      } catch (err) {
        if (itemSignal?.aborted || (err instanceof Error && err.name === 'AbortError')) {
          throw err;
        }
        const friendly = getFriendlyErrorMessage(err, locale);
        const locked = isPasswordRequiredError(err);
        onItemStatus(item.id, {
          itemStatus: 'error',
          error: friendly,
          extracted: null,
          outputName: null,
          outputSize: null,
          needsPassword: locked ? true : undefined,
          passwordError: locked ? friendly : undefined,
          clearPassword: locked,
        });
        return { ok: false, scanned: false };
      }
    },
    { signal }
  );

  if (batchOutcome.aborted || signal.aborted) {
    return { aborted: true, succeeded: [], scannedCount: 0 };
  }

  const succeeded = batchOutcome.results
    .filter(
      (entry): entry is { ok: true; entry: PdfToTextExtractedEntry } =>
        entry.ok && Boolean(entry.entry)
    )
    .map((entry) => entry.entry);
  const scannedCount = batchOutcome.results.filter((entry) => !entry.ok && entry.scanned).length;

  return { aborted: false, succeeded, scannedCount };
}

export function applyPdfToTextMeta(
  item: PdfToTextQueueItem,
  meta: PdfMetaCheckResult,
  password?: string
): PdfToTextQueueItem {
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

export function applyPdfToTextPatch(
  item: PdfToTextQueueItem,
  patch: PdfToTextItemPatch
): PdfToTextQueueItem {
  return {
    ...item,
    itemStatus: patch.itemStatus,
    error: patch.error,
    extracted: patch.extracted,
    outputName: patch.outputName !== undefined ? patch.outputName : item.outputName,
    outputSize: patch.outputSize !== undefined ? patch.outputSize : item.outputSize,
    needsPassword: patch.needsPassword !== undefined ? patch.needsPassword : item.needsPassword,
    passwordError: patch.passwordError !== undefined ? patch.passwordError : item.passwordError,
    password: patch.clearPassword ? undefined : item.password,
  };
}

export function buildPdfToTextQueueItem(id: string, file: File): PdfToTextQueueItem {
  return {
    id,
    file,
    pageCount: null,
    thumbnailUrl: null,
    metaLoading: true,
    metaError: null,
    needsPassword: false,
    passwordError: null,
    itemStatus: 'pending',
    error: null,
    extracted: null,
    outputName: null,
    outputSize: null,
  };
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
      return document.execCommand('copy');
    } finally {
      document.body.removeChild(textarea);
    }
  }
}

export function sumExtractedTotals(entries: readonly PdfToTextExtractedEntry[]): {
  words: number;
  chars: number;
} {
  let words = 0;
  let chars = 0;
  for (const entry of entries) {
    words += entry.extracted.wordCount;
    chars += entry.extracted.characterCount;
  }
  return { words, chars };
}

export function buildPdfToTextOutputs(options: {
  entries: readonly PdfToTextExtractedEntry[];
  queueLength: number;
  outputMode: PdfToTextOutputMode;
  includePageHeaders: boolean;
  pageHeaderTemplate: string;
  fileHeadingTemplate: string;
  filename: string;
}): {
  perFileDownloads: Map<string, DownloadableFileItem>;
  previewText: string;
  downloadItems: DownloadableFileItem[];
} {
  const {
    entries,
    queueLength,
    outputMode,
    includePageHeaders,
    pageHeaderTemplate,
    fileHeadingTemplate,
    filename,
  } = options;

  const perFileDownloads = new Map<string, DownloadableFileItem>();
  for (const entry of entries) {
    const text = formatSinglePdfText(entry.extracted, {
      includePageHeaders,
      pageHeaderTemplate,
    });
    const outName =
      entries.length === 1 && queueLength === 1
        ? buildCombinedTxtFilename(
            filename,
            getBaseName(entry.sourceName, {
              extension: '.pdf',
              sanitize: true,
              fallback: 'extracted-text',
            })
          )
        : entry.outputName;
    perFileDownloads.set(entry.id, {
      name: outName,
      blob: new Blob([text], { type: 'text/plain;charset=utf-8' }),
    });
  }

  let previewText = '';
  if (entries.length === 1 && (outputMode === 'per-file' || queueLength === 1)) {
    previewText = formatSinglePdfText(entries[0].extracted, {
      includePageHeaders,
      pageHeaderTemplate,
    });
  } else if (entries.length > 0 && outputMode === 'combined') {
    previewText = formatCombinedPdfTexts(entries, {
      includePageHeaders,
      pageHeaderTemplate,
      fileHeadingTemplate,
    });
  }

  let downloadItems: DownloadableFileItem[] = [];
  if (entries.length > 0) {
    if (outputMode === 'combined' && entries.length > 1) {
      downloadItems = [
        {
          name: buildCombinedTxtFilename(filename, 'combined-text'),
          blob: new Blob([previewText], { type: 'text/plain;charset=utf-8' }),
        },
      ];
    } else {
      downloadItems = entries
        .map((entry) => perFileDownloads.get(entry.id))
        .filter((item): item is DownloadableFileItem => Boolean(item));
    }
  }

  return { perFileDownloads, previewText, downloadItems };
}
