import { useEffect, useMemo, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import type { OcrLanguage } from '../../../services/ocrService';
import { createZipBlob } from '../../../services/zipService';
import { appendUniqueFiles } from '../../convert/batchConversionHelpers';
import { copyOcrText } from '../../image/ocr/imageOcrDomHelpers';
import { useBatchOcr } from '../../ocr/useBatchOcr';
import { buildPdfOcrOutputs } from './pdfOcrDomHelpers';
import { inspectPdfOcrMeta, processPdfOcrItem, type PdfOcrItemOutcome } from './runPdfOcrBatch';
import {
  buildBatchPdfOcrFilenames,
  isLargePdfForOcr,
  PDF_OCR_TOOL_COPY,
  summarizePdfOcrStats,
  type PdfOcrExtractedEntry,
  type PdfOcrOutputMode,
  type PdfOcrQueueItem,
} from './scannedPdfOcrConfig';

export function useScannedPdfOcrState(language: OcrLanguage) {
  const { locale, t } = useI18n();
  const copy = PDF_OCR_TOOL_COPY[language];
  const localizedLangName = t(copy.langNameKey);
  const batchOcr = useBatchOcr(language);

  const [items, setItems] = useState<PdfOcrQueueItem[]>([]);
  const [dpi, setDpi] = useState<number>(200);
  const [includePageHeaders, setIncludePageHeaders] = useState(true);
  const [outputMode, setOutputMode] = useState<PdfOcrOutputMode>('per-file');
  const [outputFilename, setOutputFilename] = useState('');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [entries, setEntries] = useState<PdfOcrExtractedEntry[]>([]);
  const [noTextCount, setNoTextCount] = useState(0);
  const [singlePageCount, setSinglePageCount] = useState(0);
  const [totalQueuedInRun, setTotalQueuedInRun] = useState(0);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [copied, setCopied] = useState(false);

  const idCounter = useRef(0);
  const metaSessionRef = useRef(0);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      metaSessionRef.current += 1;
      cancelDownloadsRef.current?.();
      cancelDownloadsRef.current = null;
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const clearResult = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    batchOcr.resetStatus();
    setEntries([]);
    setNoTextCount(0);
    setSinglePageCount(0);
    setTotalQueuedInRun(0);
    setZipBlob(null);
    setCopied(false);
    setItems((prev) =>
      prev.map((item) =>
        item.status === 'pending' && !item.error && !item.result && item.phase === null
          ? item
          : {
              ...item,
              status: 'pending',
              error: null,
              pageNumber: null,
              totalPages: null,
              pageProgress: 0,
              phase: null,
              result: null,
            }
      )
    );
  };

  const syncFilenameForQueue = (
    nextList: readonly PdfOcrQueueItem[],
    mode: PdfOcrOutputMode
  ) => {
    if (nextList.length === 1) {
      setOutputFilename(
        getBaseName(nextList[0].file.name, { sanitize: true, fallback: 'ocr-pdf-text' })
      );
    } else if (nextList.length > 1 && mode === 'combined') {
      setOutputFilename((prev) => prev || 'combined-ocr-pdf');
    } else {
      setOutputFilename('');
    }
  };

  const inspectPdfMeta = (id: string, file: File, sessionId: number, password?: string) =>
    inspectPdfOcrMeta({
      id,
      file,
      sessionId,
      password,
      locale,
      isStale: (sid) => metaSessionRef.current !== sid,
      setItems,
    });

  const handleFilesChange = (nextFiles: File[]) => {
    const added = appendUniqueFiles(items, nextFiles);
    if (added.length === 0) return;

    batchOcr.cancel();
    clearResult();

    const newItems: PdfOcrQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `pdf-ocr-${idCounter.current}`,
        file,
        pageCount: null,
        thumbnailUrl: null,
        metaLoading: true,
        metaError: null,
        needsPassword: false,
        passwordError: null,
        status: 'pending',
        error: null,
        pageNumber: null,
        totalPages: null,
        pageProgress: 0,
        phase: null,
        result: null,
      };
    });

    const nextQueue = [...items, ...newItems];
    setItems(nextQueue);
    syncFilenameForQueue(nextQueue, outputMode);

    const sessionId = metaSessionRef.current;
    void (async () => {
      for (const entry of newItems) {
        if (metaSessionRef.current !== sessionId) break;
        await inspectPdfMeta(entry.id, entry.file, sessionId);
      }
    })();
  };

  const handleUnlock = (id: string, file: File, password: string) => {
    clearResult();
    void inspectPdfMeta(id, file, metaSessionRef.current, password);
  };

  const handleRemove = (id: string) => {
    if (batchOcr.isProcessing) return;
    clearResult();
    const nextQueue = items.filter((item) => item.id !== id);
    setItems(nextQueue);
    syncFilenameForQueue(nextQueue, outputMode);
  };

  const readyItems = useMemo(
    () => items.filter((item) => item.pageCount !== null && !item.metaError && !item.needsPassword),
    [items]
  );

  const hasMultiPagePdf = useMemo(
    () => items.some((item) => (item.pageCount ?? 0) > 1),
    [items]
  );

  const hasLargePdf = useMemo(
    () => items.some((item) => isLargePdfForOcr(item.pageCount)),
    [items]
  );

  const handleRunOcr = async () => {
    if (readyItems.length === 0 || batchOcr.isProcessing) return;

    clearResult();
    const snapshot = [...readyItems];
    const total = snapshot.length;
    setTotalQueuedInRun(total);

    const outputNames = buildBatchPdfOcrFilenames(
      snapshot.map((i) => i.file.name),
      copy.downloadSuffix
    );

    const batchOutcome = await batchOcr.runBatch<PdfOcrQueueItem, PdfOcrItemOutcome>({
      items: snapshot,
      startingMessage: t('pdfOcr.statusStarting'),
      onError: (err) => getFriendlyErrorMessage(err, locale),
      onItemProcess: (item, index, session, signal) =>
        processPdfOcrItem({
          item,
          index,
          total,
          outputName: outputNames[index],
          dpi,
          session,
          signal,
          locale,
          t,
          setItems,
          onOverallProgress: (pct, msg) => batchOcr.setResultStatus('processing', pct, msg),
        }),
    });

    if (batchOutcome.aborted) {
      clearResult();
      return;
    }

    if (batchOutcome.failed) {
      batchOcr.setResultStatus(
        'error',
        0,
        batchOutcome.errorMessage ?? t('pdfOcr.errorAllFailed')
      );
      return;
    }

    const succeeded = batchOutcome.results
      .map((r) => r.entry)
      .filter((e): e is PdfOcrExtractedEntry => Boolean(e));
    const emptyItems = batchOutcome.results.filter((r) => r.noText);

    setEntries(succeeded);
    setNoTextCount(emptyItems.length);
    setSinglePageCount(emptyItems[0]?.pageCount ?? 0);

    if (succeeded.length === 0) {
      batchOcr.setResultStatus(
        'error',
        0,
        emptyItems.length > 0
          ? t('pdfOcr.errorNoTextAll').replace('{lang}', localizedLangName)
          : t('pdfOcr.errorAllFailed')
      );
      return;
    }

    const readyMessage =
      total === 1
        ? t('pdfOcr.statusSingleReady')
        : succeeded.length < total
          ? t('pdfOcr.statusPartialReady')
              .replace('{succeeded}', String(succeeded.length))
              .replace('{total}', String(total))
          : outputMode === 'combined'
            ? t('pdfOcr.statusCombinedReady').replace('{count}', String(succeeded.length))
            : t('pdfOcr.statusBatchReady').replace('{count}', String(succeeded.length));

    batchOcr.setResultStatus('success', 100, readyMessage);
  };

  const outputs = useMemo(
    () =>
      buildPdfOcrOutputs({
        entries,
        queueLength: items.length,
        outputMode,
        includePageHeaders,
        headingTemplate: t('pdfOcr.fileHeadingLine'),
        filename: outputFilename,
        downloadSuffix: copy.downloadSuffix,
      }),
    [entries, items.length, outputMode, includePageHeaders, outputFilename, copy.downloadSuffix, t]
  );

  useEffect(() => {
    let cancelled = false;
    if (outputs.downloadItems.length <= 1) {
      setZipBlob(null);
      return;
    }
    void createZipBlob(
      outputs.downloadItems.map((item) => ({ name: item.name, blob: item.blob }))
    )
      .then((blob) => {
        if (!cancelled) setZipBlob(blob);
      })
      .catch(() => {
        if (!cancelled) setZipBlob(null);
      });
    return () => {
      cancelled = true;
    };
  }, [outputs.downloadItems]);

  const stats = useMemo(() => summarizePdfOcrStats(entries), [entries]);

  const handleCopy = async () => {
    if (!(await copyOcrText(outputs.previewText))) return;
    setCopied(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    metaSessionRef.current += 1;
    batchOcr.cancel();
    setItems([]);
    setDpi(200);
    setIncludePageHeaders(true);
    setOutputMode('per-file');
    setOutputFilename('');
    setDownloadMode('zip');
    clearResult();
  };

  const handleOutputModeChange = (mode: PdfOcrOutputMode) => {
    setOutputMode(mode);
    setCopied(false);
    syncFilenameForQueue(items, mode);
  };

  const handleDownloadAllSeparately = () => {
    if (outputs.downloadItems.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(outputs.downloadItems, 180);
  };

  return {
    copy,
    localizedLangName,
    items,
    files: useMemo(() => items.map((i) => i.file), [items]),
    readyCount: readyItems.length,
    hasMultiPagePdf,
    hasLargePdf,
    dpi,
    includePageHeaders,
    outputMode,
    outputFilename,
    downloadMode,
    status: batchOcr.status,
    progress: batchOcr.progress,
    statusMessage: batchOcr.statusMessage,
    isProcessing: batchOcr.isProcessing,
    succeededCount: entries.length,
    noTextCount,
    singlePageCount,
    totalQueuedInRun,
    zipBlob,
    copied,
    stats,
    ...outputs,
    canRun: readyItems.length > 0 && !batchOcr.isProcessing,
    handleFilesChange,
    handleUnlock,
    handleRemove,
    handleRunOcr,
    handleCancel: batchOcr.cancel,
    handleCopy,
    handleReset,
    handleDpiChange: (nextDpi: number) => {
      setDpi(nextDpi);
      clearResult();
    },
    handleTogglePageHeaders: () => {
      setIncludePageHeaders((v) => !v);
      setCopied(false);
    },
    handleOutputModeChange,
    handleOutputFilenameChange: setOutputFilename,
    handleDownloadModeChange: setDownloadMode,
    handleDownloadAllSeparately,
  };
}
