import { useEffect, useMemo, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import { getImageDimensions } from '../../../services/imageService';
import type { OcrLanguage, OcrResult } from '../../../services/ocrService';
import { createZipBlob } from '../../../services/zipService';
import { appendUniqueFiles } from '../../convert/batchConversionHelpers';
import { useBatchOcr } from '../../ocr/useBatchOcr';
import type { ImageOcrQueueItem } from './ImageOcrFileList';
import { buildImageOcrOutputs, copyOcrText } from './imageOcrDomHelpers';
import {
  buildBatchOcrFilenames,
  summarizeOcrStats,
  type ImageOcrExtractedEntry,
  type ImageOcrOutputMode,
} from './ocrOutputHelpers';

interface ImageOcrItemOutcome {
  ok: boolean;
  noText?: boolean;
  entry?: ImageOcrExtractedEntry;
}

export function useImageOcrState(
  language: OcrLanguage,
  downloadSuffix: string,
  localizedLangName: string
) {
  const { locale, t } = useI18n();
  const batchOcr = useBatchOcr(language);

  const [items, setItems] = useState<ImageOcrQueueItem[]>([]);
  const [outputMode, setOutputMode] = useState<ImageOcrOutputMode>('per-file');
  const [filename, setFilename] = useState('');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [entries, setEntries] = useState<ImageOcrExtractedEntry[]>([]);
  const [noTextCount, setNoTextCount] = useState(0);
  const [totalQueuedInRun, setTotalQueuedInRun] = useState(0);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [copied, setCopied] = useState(false);

  const idCounter = useRef(0);
  const itemsRef = useRef<ImageOcrQueueItem[]>([]);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    return () => {
      cancelDownloadsRef.current?.();
      cancelDownloadsRef.current = null;
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      for (const item of itemsRef.current) {
        if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, []);

  const clearResult = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    batchOcr.resetStatus();
    setEntries([]);
    setNoTextCount(0);
    setTotalQueuedInRun(0);
    setZipBlob(null);
    setCopied(false);
    setItems((prev) =>
      prev.map((item) =>
        item.itemStatus === 'pending' && item.itemProgress === 0 && !item.error && !item.result
          ? item
          : { ...item, itemStatus: 'pending', itemProgress: 0, error: null, result: null }
      )
    );
  };

  const syncFilenameForQueue = (
    nextList: readonly ImageOcrQueueItem[],
    mode: ImageOcrOutputMode
  ) => {
    if (nextList.length === 1) {
      setFilename(getBaseName(nextList[0].file.name, { sanitize: true, fallback: 'ocr-text' }));
    } else if (nextList.length > 1 && mode === 'combined') {
      setFilename((prev) => prev || 'combined-ocr');
    } else {
      setFilename('');
    }
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const added = appendUniqueFiles(items, nextFiles);
    if (added.length === 0) return;

    batchOcr.cancel();
    clearResult();

    const newItems: ImageOcrQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `img-ocr-${idCounter.current}`,
        file,
        previewUrl: URL.createObjectURL(file),
        dimensions: null,
        itemStatus: 'pending',
        itemProgress: 0,
        error: null,
        result: null,
      };
    });

    const nextList = [...items, ...newItems];
    syncFilenameForQueue(nextList, outputMode);
    setItems(nextList);

    void (async () => {
      for (const item of newItems) {
        try {
          const dims = await getImageDimensions(item.file);
          setItems((prev) =>
            prev.map((curr) => (curr.id === item.id ? { ...curr, dimensions: dims } : curr))
          );
        } catch {
          // Preview fallback icon still works if dimensions cannot be read
        }
      }
    })();
  };

  const handleRemoveItem = (id: string) => {
    if (batchOcr.isProcessing) return;
    clearResult();
    setItems((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      const remaining = prev.filter((item) => item.id !== id);
      syncFilenameForQueue(remaining, outputMode);
      return remaining;
    });
  };

  const handleOutputModeChange = (mode: ImageOcrOutputMode) => {
    setOutputMode(mode);
    setCopied(false);
    if (items.length > 1 && mode === 'combined' && !filename) {
      setFilename('combined-ocr');
    }
  };

  const headingTemplate = t('imageOcr.fileHeadingLine');

  const { perFileDownloads, previewText, downloadItems } = useMemo(
    () =>
      buildImageOcrOutputs({
        entries,
        queueLength: items.length,
        outputMode,
        headingTemplate,
        filename,
        downloadSuffix,
      }),
    [entries, items.length, outputMode, headingTemplate, filename, downloadSuffix]
  );

  useEffect(() => {
    if (batchOcr.status !== 'success' || outputMode !== 'per-file' || downloadItems.length <= 1) {
      setZipBlob(null);
      return;
    }
    let cancelled = false;
    void createZipBlob(downloadItems)
      .then((archive) => {
        if (!cancelled) setZipBlob(archive);
      })
      .catch(() => {
        if (!cancelled) setZipBlob(null);
      });
    return () => {
      cancelled = true;
    };
  }, [batchOcr.status, outputMode, downloadItems]);

  const stats = useMemo(() => summarizeOcrStats(entries), [entries]);

  const handleRunOcr = async () => {
    if (items.length === 0 || batchOcr.isProcessing) return;

    const snapshot = items;
    clearResult();
    setTotalQueuedInRun(snapshot.length);

    const outputNames = buildBatchOcrFilenames(
      snapshot.map((item) => item.file.name),
      downloadSuffix,
      { fallbackBase: 'ocr-text', singleCustomFilename: snapshot.length === 1 ? filename : undefined }
    );

    const total = snapshot.length;
    const outcome = await batchOcr.runBatch<ImageOcrQueueItem, ImageOcrItemOutcome>({
      items: snapshot,
      startingMessage: t('imageOcr.statusStarting'),
      onError: (err) => getFriendlyErrorMessage(err, locale),
      onItemProcess: async (item, index, session, signal) => {
        setItems((prev) =>
          prev.map((curr) =>
            curr.id === item.id ? { ...curr, itemStatus: 'processing', itemProgress: 0, error: null, result: null } : curr
          )
        );
        try {
          const ocrResult: OcrResult = await session.recognize(item.file, (pct, msg) => {
            if (signal.aborted) return;
            setItems((prev) =>
              prev.map((curr) => (curr.id === item.id ? { ...curr, itemProgress: pct } : curr))
            );
            const overall = Math.min(98, Math.round(12 + ((index + pct / 100) / total) * 86));
            batchOcr.setResultStatus(
              'processing',
              overall,
              total > 1
                ? t('imageOcr.statusImageStep')
                    .replace('{done}', String(index + 1))
                    .replace('{total}', String(total))
                    .replace('{step}', msg)
                : msg
            );
          });

          if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
          if (ocrResult.characterCount === 0) {
            setItems((prev) =>
              prev.map((curr) =>
                curr.id === item.id ? { ...curr, itemStatus: 'done', itemProgress: 100, result: ocrResult } : curr
              )
            );
            return { ok: false, noText: true };
          }
          const entry: ImageOcrExtractedEntry = {
            id: item.id,
            sourceName: item.file.name,
            outputName: outputNames[index],
            result: ocrResult,
          };
          setItems((prev) =>
            prev.map((curr) =>
              curr.id === item.id ? { ...curr, itemStatus: 'done', itemProgress: 100, result: ocrResult } : curr
            )
          );
          return { ok: true, entry };
        } catch (err) {
          if (signal.aborted || (err instanceof Error && err.name === 'AbortError')) throw err;
          const msg = getFriendlyErrorMessage(err, locale);
          setItems((prev) =>
            prev.map((curr) =>
              curr.id === item.id ? { ...curr, itemStatus: 'error', itemProgress: 0, error: msg, result: null } : curr
            )
          );
          return { ok: false, noText: false };
        }
      },
    });

    if (outcome.aborted) {
      clearResult();
      return;
    }
    if (outcome.failed) {
      batchOcr.setResultStatus('error', 0, outcome.errorMessage ?? t('imageOcr.errorAllFailed'));
      return;
    }

    const succeeded = outcome.results
      .filter((r): r is { ok: true; entry: ImageOcrExtractedEntry } => r.ok && Boolean(r.entry))
      .map((r) => r.entry);
    const emptyCount = outcome.results.filter((r) => !r.ok && r.noText).length;
    setNoTextCount(emptyCount);

    if (succeeded.length === 0) {
      setEntries([]);
      setZipBlob(null);
      batchOcr.setResultStatus(
        'error',
        0,
        emptyCount === snapshot.length
          ? t('imageOcr.errorNoTextAll').replace('{lang}', localizedLangName)
          : t('imageOcr.errorAllFailed')
      );
      return;
    }

    setEntries(succeeded);
    batchOcr.setResultStatus(
      'success',
      100,
      succeeded.length === 1 && snapshot.length === 1
        ? t('imageOcr.statusSingleReady')
        : succeeded.length < snapshot.length
          ? t('imageOcr.statusPartialReady')
              .replace('{succeeded}', String(succeeded.length))
              .replace('{total}', String(snapshot.length))
          : outputMode === 'combined'
            ? t('imageOcr.statusCombinedReady').replace('{count}', String(succeeded.length))
            : t('imageOcr.statusBatchReady').replace('{count}', String(succeeded.length))
    );
  };

  const handleCopy = async () => {
    const ok = await copyOcrText(previewText);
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

  const handleReset = () => {
    batchOcr.cancel();
    for (const item of itemsRef.current) {
      if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
    }
    setItems([]);
    setOutputMode('per-file');
    setFilename('');
    setDownloadMode('zip');
    clearResult();
  };

  return {
    items,
    outputMode,
    filename,
    setFilename,
    downloadMode,
    setDownloadMode,
    status: batchOcr.status,
    progress: batchOcr.progress,
    statusMessage: batchOcr.statusMessage,
    isProcessing: batchOcr.isProcessing,
    entries,
    noTextCount,
    totalQueuedInRun,
    perFileDownloads,
    downloadItems,
    zipBlob,
    stats,
    previewText,
    copied,
    handleFilesChange,
    handleRemoveItem,
    handleOutputModeChange,
    handleRunOcr,
    handleCancel: batchOcr.cancel,
    handleCopy,
    handleDownloadAllSeparately,
    handleReset,
  };
}
