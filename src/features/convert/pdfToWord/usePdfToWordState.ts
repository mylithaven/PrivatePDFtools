import { useEffect, useMemo, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import {
  buildDocxFromExtractedText,
  type PdfToWordResult,
} from '../../../services/pdfToWordService';
import { appendUniqueFiles, buildBatchDocxFilenames } from '../batchConversionHelpers';
import type { PdfToWordQueueItem } from './PdfToWordFileList';
import {
  applyPdfToWordMeta,
  applyPdfToWordPatch,
  buildExtractedPreviewText,
  inspectPdfForQueue,
  runPdfToWordBatch,
} from './runPdfToWordBatch';

export function usePdfToWordState() {
  const { locale, t } = useI18n();
  const [items, setItems] = useState<PdfToWordQueueItem[]>([]);
  const [pageBreaks, setPageBreaks] = useState(true);
  const [includePageLabels, setIncludePageLabels] = useState(false);
  const [filename, setFilename] = useState('');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [results, setResults] = useState<PdfToWordResult[]>([]);
  const [scannedCount, setScannedCount] = useState(0);
  const [totalQueuedInRun, setTotalQueuedInRun] = useState(0);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);

  const idCounter = useRef(0);
  const metaSessionRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const session = metaSessionRef;
    return () => {
      session.current += 1;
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
    setScannedCount(0);
    setTotalQueuedInRun(0);
    setZipBlob(null);
    setItems((prev) =>
      prev.map((item) =>
        item.itemStatus === 'pending' && !item.error && !item.result
          ? item
          : { ...item, itemStatus: 'pending', error: null, result: null }
      )
    );
  };

  const syncSingleFilename = (nextList: readonly PdfToWordQueueItem[]) => {
    if (nextList.length === 1) {
      setFilename(
        getBaseName(nextList[0].file.name, {
          extension: '.pdf',
          sanitize: true,
          fallback: 'document',
        })
      );
    } else {
      setFilename('');
    }
  };

  const loadItemMetaAsync = async (
    id: string,
    pdfFile: File,
    password?: string,
    sessionAtStart?: number
  ) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, metaLoading: true, metaError: null, passwordError: null } : item
      )
    );
    const meta = await inspectPdfForQueue(pdfFile, locale, password);
    if (sessionAtStart !== undefined && metaSessionRef.current !== sessionAtStart) return;
    setItems((prev) =>
      prev.map((item) => (item.id === id ? applyPdfToWordMeta(item, meta, password) : item))
    );
  };

  const loadItemMeta = (id: string, pdfFile: File, password?: string) => {
    void loadItemMetaAsync(id, pdfFile, password, metaSessionRef.current);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const added = appendUniqueFiles(items, nextFiles);
    if (added.length === 0) return;

    abortRef.current?.abort();
    clearResult();

    const newItems: PdfToWordQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `pdf-word-${idCounter.current}`,
        file,
        pageCount: null,
        thumbnailUrl: null,
        metaLoading: true,
        metaError: null,
        needsPassword: false,
        passwordError: null,
        itemStatus: 'pending',
        error: null,
        result: null,
      };
    });

    const nextList = [...items, ...newItems];
    syncSingleFilename(nextList);
    setItems(nextList);

    const session = metaSessionRef.current;
    void (async () => {
      for (const item of newItems) {
        if (metaSessionRef.current !== session) break;
        await loadItemMetaAsync(item.id, item.file, undefined, session);
      }
    })();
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

  const allItemsReady =
    items.length > 0 &&
    items.every(
      (item) =>
        item.pageCount !== null && !item.metaLoading && !item.metaError && !item.needsPassword
    );
  const isProcessing = status === 'processing';
  const canConvert = allItemsReady && !isProcessing;

  const rebuildSingleDocx = async (overrides: {
    pageBreaks?: boolean;
    includePageLabels?: boolean;
    outputFilename?: string;
  }) => {
    if (items.length !== 1 || results.length !== 1 || !results[0].hasText || isProcessing) return;
    const singleItem = items[0];
    const singleRes = results[0];
    setStatus('processing');
    setProgress(78);
    setStatusMessage(t('pdfToWord.statusUpdating'));
    try {
      const rebuilt = await buildDocxFromExtractedText(
        singleRes.extracted,
        singleItem.file.name,
        {
          pageBreaks: overrides.pageBreaks ?? pageBreaks,
          includePageLabels: overrides.includePageLabels ?? includePageLabels,
          outputFilename: overrides.outputFilename ?? filename,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );
      setItems((prev) =>
        prev.map((curr) =>
          curr.id === singleItem.id ? { ...curr, result: rebuilt, itemStatus: 'done' } : curr
        )
      );
      setResults([rebuilt]);
      setProgress(100);
      setStatusMessage(t('pdfToWord.statusSingleReady'));
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const toggleSetting = (key: 'pageBreaks' | 'includePageLabels') => {
    const next = key === 'pageBreaks' ? !pageBreaks : !includePageLabels;
    if (key === 'pageBreaks') setPageBreaks(next);
    else setIncludePageLabels(next);

    if (items.length === 1 && results.length === 1 && results[0].hasText) {
      void rebuildSingleDocx(key === 'pageBreaks' ? { pageBreaks: next } : { includePageLabels: next });
    } else if (results.length > 0 || status !== 'idle') {
      clearResult();
    }
  };

  const handleConvert = async () => {
    if (!canConvert) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const snapshot = items;
    clearResult();
    setTotalQueuedInRun(snapshot.length);
    setStatus('processing');
    setProgress(4);
    setStatusMessage(t('pdfToWord.statusPreparing'));

    try {
      const outputNames = buildBatchDocxFilenames(
        snapshot.map((item) => item.file.name),
        {
          fallbackBase: 'document',
          singleCustomFilename: snapshot.length === 1 ? filename : undefined,
        }
      );

      const batchOutcome = await runPdfToWordBatch({
        items: snapshot,
        outputNames,
        pageBreaks,
        includePageLabels,
        signal: controller.signal,
        locale,
        noTextErrorMessage: t('pdfToWord.itemNoTextError'),
        onItemStatus: (id, patch) => {
          setItems((prev) =>
            prev.map((curr) => (curr.id === id ? applyPdfToWordPatch(curr, patch) : curr))
          );
        },
        onItemStart: (index, total) => {
          if (total > 1) {
            setStatusMessage(
              t('pdfToWord.statusConvertingItem')
                .replace('{done}', String(index + 1))
                .replace('{total}', String(total))
            );
          }
        },
        onProgress: (pct, msg) => {
          setProgress(pct);
          if (msg) setStatusMessage(msg);
        },
      });

      if (batchOutcome.aborted || controller.signal.aborted) {
        clearResult();
        return;
      }

      const { succeeded, scannedCount: scanned, zipBlob: archive } = batchOutcome;
      setScannedCount(scanned);

      if (succeeded.length === 0) {
        setResults([]);
        setZipBlob(null);
        setProgress(0);
        setStatus('error');
        setStatusMessage(
          scanned === snapshot.length
            ? snapshot.length === 1
              ? t('pdfToWord.itemNoTextError')
              : t('pdfToWord.errorNoTextAll')
            : t('pdfToWord.errorAllFailed')
        );
        return;
      }

      setResults(succeeded);
      setZipBlob(archive);
      setProgress(100);
      setStatusMessage(
        succeeded.length === 1 && snapshot.length === 1
          ? t('pdfToWord.statusSingleReady')
          : succeeded.length < snapshot.length
            ? t('pdfToWord.statusPartialReady')
                .replace('{succeeded}', String(succeeded.length))
                .replace('{total}', String(snapshot.length))
            : t('pdfToWord.statusBatchReady').replace('{count}', String(succeeded.length))
      );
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

  const previewText = useMemo(
    () =>
      items.length === 1
        ? buildExtractedPreviewText(results[0], includePageLabels, t('pdfToWord.previewPageLabel'))
        : '',
    [items.length, results, includePageLabels, t]
  );

  const handleDownloadAllSeparately = () => {
    const downloadable = results.filter((item): item is PdfToWordResult & { blob: Blob } =>
      Boolean(item.hasText && item.blob)
    );
    if (downloadable.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(
      downloadable.map((res) => ({ name: res.name, blob: res.blob })),
      180
    );
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleReset = () => {
    metaSessionRef.current += 1;
    abortRef.current?.abort();
    setItems([]);
    setPageBreaks(true);
    setIncludePageLabels(false);
    setFilename('');
    setDownloadMode('zip');
    clearResult();
  };

  return {
    items,
    pageBreaks,
    includePageLabels,
    filename,
    setFilename,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    results,
    scannedCount,
    totalQueuedInRun,
    previewText,
    zipBlob,
    isProcessing,
    canConvert,
    loadItemMeta,
    handleFilesChange,
    handleRemoveItem,
    handlePageBreaksToggle: () => toggleSetting('pageBreaks'),
    handleIncludePageLabelsToggle: () => toggleSetting('includePageLabels'),
    rebuildSingleDocx,
    handleConvert,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
