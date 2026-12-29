import { useEffect, useMemo, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import { createZipBlob } from '../../../services/zipService';
import { appendUniqueFiles, buildBatchTxtFilenames } from '../../convert/batchConversionHelpers';
import {
  applyPdfToTextMeta,
  applyPdfToTextPatch,
  buildPdfToTextOutputs,
  buildPdfToTextQueueItem,
  copyTextToClipboard,
  inspectPdfForTextQueue,
  runPdfToTextBatch,
  sumExtractedTotals,
  type PdfToTextQueueItem,
} from './runPdfToTextBatch';
import type { PdfToTextExtractedEntry, PdfToTextOutputMode } from './textFormatting';

export function usePdfToTextState() {
  const { locale, t } = useI18n();
  const [items, setItems] = useState<PdfToTextQueueItem[]>([]);
  const [outputMode, setOutputMode] = useState<PdfToTextOutputMode>('per-file');
  const [includePageHeaders, setIncludePageHeaders] = useState(true);
  const [filename, setFilename] = useState('');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [entries, setEntries] = useState<PdfToTextExtractedEntry[]>([]);
  const [scannedCount, setScannedCount] = useState(0);
  const [totalQueuedInRun, setTotalQueuedInRun] = useState(0);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [copied, setCopied] = useState(false);

  const idCounter = useRef(0);
  const metaSessionRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const session = metaSessionRef;
    return () => {
      session.current += 1;
      abortRef.current?.abort();
      cancelDownloadsRef.current?.();
      cancelDownloadsRef.current = null;
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const clearResult = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setEntries([]);
    setScannedCount(0);
    setTotalQueuedInRun(0);
    setZipBlob(null);
    setCopied(false);
    setItems((prev) =>
      prev.map((item) =>
        item.itemStatus === 'pending' && !item.error && !item.extracted
          ? item
          : { ...item, itemStatus: 'pending', error: null, extracted: null, outputName: null, outputSize: null }
      )
    );
  };

  const syncFilenameForQueue = (
    nextList: readonly PdfToTextQueueItem[],
    mode: PdfToTextOutputMode
  ) => {
    if (nextList.length === 1) {
      setFilename(
        getBaseName(nextList[0].file.name, {
          extension: '.pdf',
          sanitize: true,
          fallback: 'extracted-text',
        })
      );
    } else if (nextList.length > 1 && mode === 'combined') {
      setFilename((prev) => prev || 'combined-text');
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
    const meta = await inspectPdfForTextQueue(pdfFile, locale, password);
    if (sessionAtStart !== undefined && metaSessionRef.current !== sessionAtStart) return;
    setItems((prev) =>
      prev.map((item) => (item.id === id ? applyPdfToTextMeta(item, meta, password) : item))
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

    const newItems: PdfToTextQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return buildPdfToTextQueueItem(`pdf-txt-${idCounter.current}`, file);
    });

    const nextList = [...items, ...newItems];
    syncFilenameForQueue(nextList, outputMode);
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
      syncFilenameForQueue(remaining, outputMode);
      return remaining;
    });
  };

  const handleOutputModeChange = (mode: PdfToTextOutputMode) => {
    setOutputMode(mode);
    setCopied(false);
    if (items.length > 1 && mode === 'combined' && !filename) {
      setFilename('combined-text');
    }
  };

  const allItemsReady =
    items.length > 0 &&
    items.every(
      (item) =>
        item.pageCount !== null && !item.metaLoading && !item.metaError && !item.needsPassword
    );
  const isProcessing = status === 'processing';
  const canExtract = allItemsReady && !isProcessing;

  const pageHeaderTemplate = t('pdfToText.pageHeaderLine');
  const fileHeadingTemplate = t('pdfToText.fileHeadingLine');

  const { perFileDownloads, previewText: singleOrCombinedText, downloadItems } = useMemo(
    () =>
      buildPdfToTextOutputs({
        entries,
        queueLength: items.length,
        outputMode,
        includePageHeaders,
        pageHeaderTemplate,
        fileHeadingTemplate,
        filename,
      }),
    [entries, items.length, outputMode, includePageHeaders, pageHeaderTemplate, fileHeadingTemplate, filename]
  );

  useEffect(() => {
    if (status !== 'success' || outputMode !== 'per-file' || downloadItems.length <= 1) {
      setZipBlob(null);
      return;
    }

    let cancelled = false;
    void createZipBlob(downloadItems).then((archive) => {
      if (!cancelled) {
        setZipBlob(archive);
      }
    }).catch(() => {
      if (!cancelled) {
        setZipBlob(null);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [status, outputMode, downloadItems]);

  const totals = useMemo(() => sumExtractedTotals(entries), [entries]);

  const handleExtract = async () => {
    if (!canExtract) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const snapshot = items;
    clearResult();
    setTotalQueuedInRun(snapshot.length);
    setStatus('processing');
    setProgress(4);
    setStatusMessage(t('pdfToText.statusPreparing'));

    try {
      const outputNames = buildBatchTxtFilenames(
        snapshot.map((item) => item.file.name),
        {
          fallbackBase: 'extracted-text',
          singleCustomFilename: snapshot.length === 1 ? filename : undefined,
        }
      );

      const batchOutcome = await runPdfToTextBatch({
        items: snapshot,
        outputNames,
        signal: controller.signal,
        locale,
        noTextErrorMessage: t('pdfToText.itemNoTextError'),
        onItemStatus: (id, patch) => {
          setItems((prev) =>
            prev.map((curr) => (curr.id === id ? applyPdfToTextPatch(curr, patch) : curr))
          );
        },
        onProgress: (pct, msg) => {
          setProgress(pct);
          if (msg) setStatusMessage(msg);
        },
        formatItemStep: (done, total, step) =>
          t('pdfToText.statusExtractingItemPage')
            .replace('{done}', String(done))
            .replace('{total}', String(total))
            .replace('{step}', step),
      });

      if (batchOutcome.aborted || controller.signal.aborted) {
        clearResult();
        return;
      }

      const { succeeded, scannedCount: scanned } = batchOutcome;
      setScannedCount(scanned);

      if (succeeded.length === 0) {
        setEntries([]);
        setZipBlob(null);
        setProgress(0);
        setStatus('error');
        setStatusMessage(
          scanned === snapshot.length
            ? snapshot.length === 1
              ? t('pdfToText.itemNoTextError')
              : t('pdfToText.errorNoTextAll')
            : t('pdfToText.errorAllFailed')
        );
        return;
      }

      setEntries(succeeded);
      setProgress(100);
      setStatusMessage(
        succeeded.length === 1 && snapshot.length === 1
          ? t('pdfToText.statusSingleReady')
          : succeeded.length < snapshot.length
            ? t('pdfToText.statusPartialReady')
                .replace('{succeeded}', String(succeeded.length))
                .replace('{total}', String(snapshot.length))
            : outputMode === 'combined'
              ? t('pdfToText.statusCombinedReady').replace('{count}', String(succeeded.length))
              : t('pdfToText.statusBatchReady').replace('{count}', String(succeeded.length))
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

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(singleOrCombinedText);
    if (!ok) return;
    setCopied(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadAllSeparately = () => {
    if (downloadItems.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(downloadItems, 180);
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleReset = () => {
    metaSessionRef.current += 1;
    abortRef.current?.abort();
    setItems([]);
    setOutputMode('per-file');
    setIncludePageHeaders(true);
    setFilename('');
    setDownloadMode('zip');
    clearResult();
  };

  return {
    items,
    outputMode,
    includePageHeaders,
    filename,
    setFilename,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    entries,
    scannedCount,
    totalQueuedInRun,
    perFileDownloads,
    downloadItems,
    zipBlob,
    totals,
    previewText: singleOrCombinedText,
    copied,
    isProcessing,
    canExtract,
    loadItemMeta,
    handleFilesChange,
    handleRemoveItem,
    handleOutputModeChange,
    handleIncludePageHeadersToggle: () => {
      setIncludePageHeaders((prev) => !prev);
      setCopied(false);
    },
    handleExtract,
    handleCopy,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
