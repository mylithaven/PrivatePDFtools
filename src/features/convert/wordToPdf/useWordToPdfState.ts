import { useEffect, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { runSequentialBatch } from '../../../lib/batchRunner';
import { downloadFilesSequentially } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import {
  convertWordToPdf,
  type WordToPdfPageSize,
  type WordToPdfResult,
} from '../../../services/wordToPdfService';
import { createZipBlob } from '../../../services/zipService';
import {
  appendUniqueFiles,
  buildBatchPdfFilenames,
} from '../batchConversionHelpers';
import type { WordToPdfQueueItem } from './WordToPdfFileList';

type BatchOutcomeItem =
  | { ok: true; id: string; result: WordToPdfResult }
  | { ok: false; id: string; error: string };

export function useWordToPdfState() {
  const { locale, t } = useI18n();
  const [items, setItems] = useState<WordToPdfQueueItem[]>([]);
  const [pageSize, setPageSize] = useState<WordToPdfPageSize>('a4');
  const [marginPt, setMarginPt] = useState(48);
  const [baseFontSize, setBaseFontSize] = useState(11);
  const [filename, setFilename] = useState('');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [results, setResults] = useState<WordToPdfResult[]>([]);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);

  const idCounter = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      cancelDownloadsRef.current?.();
      cancelDownloadsRef.current = null;
    };
  }, []);

  const clearResult = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResults([]);
    setZipBlob(null);
    setItems((prev) =>
      prev.map((item) =>
        item.itemStatus === 'pending' && !item.error && !item.result
          ? item
          : { ...item, itemStatus: 'pending', error: null, result: null }
      )
    );
  };

  const syncSingleFilename = (nextList: readonly WordToPdfQueueItem[]) => {
    if (nextList.length === 1) {
      setFilename(
        getBaseName(nextList[0].file.name, {
          extension: '.docx',
          sanitize: true,
          fallback: 'document',
        })
      );
    } else {
      setFilename('');
    }
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const added = appendUniqueFiles(items, nextFiles);
    if (added.length === 0) return;

    abortRef.current?.abort();
    clearResult();

    const newItems: WordToPdfQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `word-pdf-${idCounter.current}`,
        file,
        itemStatus: 'pending',
        error: null,
        result: null,
      };
    });

    const nextList = [...items, ...newItems];
    syncSingleFilename(nextList);
    setItems(nextList);
  };

  const handleRemoveItem = (id: string) => {
    if (status === 'processing') return;
    clearResult();
    setItems((prev) => {
      const remaining = prev.filter((item) => item.id !== id);
      syncSingleFilename(remaining);
      return remaining;
    });
  };

  const isProcessing = status === 'processing';
  const canConvert = items.length > 0 && !isProcessing;

  const handleConvert = async () => {
    if (!canConvert) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const snapshot = items;
    clearResult();
    setStatus('processing');
    setProgress(4);
    setStatusMessage(t('wordToPdf.statusPreparing'));

    try {
      const outputNames = buildBatchPdfFilenames(
        snapshot.map((item) => item.file.name),
        {
          stripExtension: '.docx',
          fallbackBase: 'document',
          singleCustomFilename: snapshot.length === 1 ? filename : undefined,
        }
      );

      const batchOutcome = await runSequentialBatch<WordToPdfQueueItem, BatchOutcomeItem>(
        snapshot,
        async (item, index, signal) => {
          setItems((prev) =>
            prev.map((curr) =>
              curr.id === item.id
                ? { ...curr, itemStatus: 'processing', error: null, result: null }
                : curr
            )
          );

          if (snapshot.length > 1) {
            setStatusMessage(
              t('wordToPdf.statusConvertingItem')
                .replace('{done}', String(index + 1))
                .replace('{total}', String(snapshot.length))
            );
          }

          try {
            const output = await convertWordToPdf(
              item.file,
              {
                pageSize,
                marginPt,
                baseFontSize,
                outputFilename: outputNames[index],
              },
              snapshot.length === 1
                ? (pct, msg) => {
                    if (!signal?.aborted) {
                      setProgress(pct);
                      setStatusMessage(msg);
                    }
                  }
                : undefined
            );

            if (signal?.aborted) {
              throw new DOMException('Aborted', 'AbortError');
            }

            setItems((prev) =>
              prev.map((curr) =>
                curr.id === item.id
                  ? { ...curr, itemStatus: 'done', error: null, result: output }
                  : curr
              )
            );
            return { ok: true, id: item.id, result: output };
          } catch (err) {
            if (signal?.aborted || (err instanceof Error && err.name === 'AbortError')) {
              throw err;
            }
            const friendly = getFriendlyErrorMessage(err, locale);
            setItems((prev) =>
              prev.map((curr) =>
                curr.id === item.id
                  ? { ...curr, itemStatus: 'error', error: friendly, result: null }
                  : curr
              )
            );
            return { ok: false, id: item.id, error: friendly };
          }
        },
        {
          signal: controller.signal,
          onProgress: ({ completed, total }) => {
            if (total > 1) {
              setProgress(Math.min(88, Math.round((completed / total) * 88)));
            }
          },
        }
      );

      if (batchOutcome.aborted || controller.signal.aborted) {
        clearResult();
        return;
      }

      const succeeded = batchOutcome.results
        .filter((entry): entry is Extract<BatchOutcomeItem, { ok: true }> => entry.ok)
        .map((entry) => entry.result);

      if (succeeded.length === 0) {
        const firstError = batchOutcome.results.find(
          (entry): entry is Extract<BatchOutcomeItem, { ok: false }> => !entry.ok
        )?.error;
        setResults([]);
        setZipBlob(null);
        setProgress(0);
        setStatus('error');
        setStatusMessage(
          snapshot.length === 1 && firstError ? firstError : t('wordToPdf.errorAllFailed')
        );
        return;
      }

      setResults(succeeded);

      if (succeeded.length > 1) {
        const archive = await createZipBlob(
          succeeded.map((res) => ({ name: res.name, blob: res.blob })),
          (pct, msg) => {
            if (!controller.signal.aborted) {
              setProgress(pct);
              setStatusMessage(msg);
            }
          }
        );
        if (controller.signal.aborted) {
          clearResult();
          return;
        }
        setZipBlob(archive);
      } else {
        setZipBlob(null);
      }

      setProgress(100);
      if (succeeded.length === 1 && snapshot.length === 1) {
        setStatusMessage(t('wordToPdf.statusSingleReady'));
      } else if (succeeded.length < snapshot.length) {
        setStatusMessage(
          t('wordToPdf.statusPartialReady')
            .replace('{succeeded}', String(succeeded.length))
            .replace('{total}', String(snapshot.length))
        );
      } else {
        setStatusMessage(
          t('wordToPdf.statusBatchReady').replace('{count}', String(succeeded.length))
        );
      }
      setStatus('success');
    } catch (err) {
      if (controller.signal.aborted) {
        clearResult();
        return;
      }
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  };

  const handleDownloadAllSeparately = () => {
    if (results.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(
      results.map((res) => ({ name: res.name, blob: res.blob })),
      180
    );
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setItems([]);
    setPageSize('a4');
    setMarginPt(48);
    setBaseFontSize(11);
    setFilename('');
    setDownloadMode('zip');
    clearResult();
  };

  return {
    items,
    pageSize,
    setPageSize,
    marginPt,
    setMarginPt,
    baseFontSize,
    setBaseFontSize,
    filename,
    setFilename,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    results,
    zipBlob,
    isProcessing,
    canConvert,
    clearResult,
    handleFilesChange,
    handleRemoveItem,
    handleConvert,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
