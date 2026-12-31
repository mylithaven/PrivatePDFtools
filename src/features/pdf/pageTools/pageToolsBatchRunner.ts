import { getFriendlyErrorMessage } from '../../../lib';
import type { Locale } from '../../../i18n';
import { buildSuffixedFilename, dedupeOutputFilenames } from '../../../lib/batchNames';
import { runSequentialBatch } from '../../../lib/batchRunner';
import {
  applyPdfPageTools,
  type PdfOutputFile,
  type StandardPdfPageSize,
} from '../../../services/pdfService';
import { createZipBlob } from '../../../services/zipService';
import type { PageToolsQueueItem } from './PageToolsQueueList';

export interface RunPageToolsBatchOptions {
  items: readonly PageToolsQueueItem[];
  resizeTarget: StandardPdfPageSize;
  keepOrientation: boolean;
  locale: Locale;
  signal: AbortSignal;
  onItemUpdate: (id: string, patch: { result: PdfOutputFile | null; processError: string | null }) => void;
  onProgress: (percent: number, message: string) => void;
  formatFileProgressMessage: (done: number, total: number, name: string) => string;
}

export interface RunPageToolsBatchOutcome {
  aborted: boolean;
  succeeded: PdfOutputFile[];
  zipBlob: Blob | null;
}

/**
 * Resizes multiple PDFs sequentially to A4 or Letter and builds a ZIP when >1 succeeds.
 */
export async function runPageToolsBatchResize({
  items,
  resizeTarget,
  keepOrientation,
  locale,
  signal,
  onItemUpdate,
  onProgress,
  formatFileProgressMessage,
}: RunPageToolsBatchOptions): Promise<RunPageToolsBatchOutcome> {
  const suffix = resizeTarget === 'a4' ? '-a4' : '-letter';
  const outputNames = dedupeOutputFilenames(
    items.map((item) => item.file.name),
    (rawName) => buildSuffixedFilename(rawName, suffix, '.pdf', 'document')
  );

  const batchOutcome = await runSequentialBatch(
    items,
    async (item, index) => {
      onProgress(
        Math.round((index / items.length) * 90),
        formatFileProgressMessage(index + 1, items.length, item.file.name)
      );
      try {
        const output = await applyPdfPageTools(
          item.file,
          {
            insertBlank: {
              enabled: false,
              placement: 'end',
              pageNumber: 1,
              count: 1,
              pageSize: 'match',
            },
            resizePages: {
              enabled: true,
              targetSize: resizeTarget,
              keepOrientation,
            },
            password: item.password,
          },
          (pct) => {
            if (!signal.aborted) {
              const basePct = (index / items.length) * 90;
              onProgress(
                Math.round(basePct + (pct / 100) * (90 / items.length)),
                formatFileProgressMessage(index + 1, items.length, item.file.name)
              );
            }
          }
        );
        const renamed: PdfOutputFile = { ...output, name: outputNames[index] };
        onItemUpdate(item.id, { result: renamed, processError: null });
        return renamed;
      } catch (err) {
        const message = getFriendlyErrorMessage(err, locale);
        onItemUpdate(item.id, { result: null, processError: message });
        return null;
      }
    },
    {
      signal,
      onProgress: (p) => {
        if (!signal.aborted) {
          onProgress(
            Math.round(p.percent * 0.9),
            formatFileProgressMessage(
              Math.min(p.completed + 1, items.length),
              items.length,
              items[Math.min(p.completed, items.length - 1)]?.file.name ?? ''
            )
          );
        }
      },
    }
  );

  if (batchOutcome.aborted || signal.aborted) {
    return { aborted: true, succeeded: [], zipBlob: null };
  }

  const succeeded = batchOutcome.results.filter((res): res is PdfOutputFile => res !== null);
  let zipBlob: Blob | null = null;
  if (succeeded.length > 1) {
    const archive = await createZipBlob(
      succeeded.map((res) => ({ name: res.name, blob: res.blob })),
      (pct, msg) => {
        if (!signal.aborted) {
          onProgress(90 + Math.round(pct * 0.1), msg);
        }
      }
    );
    if (signal.aborted) {
      return { aborted: true, succeeded: [], zipBlob: null };
    }
    zipBlob = archive;
  }

  return { aborted: false, succeeded, zipBlob };
}
