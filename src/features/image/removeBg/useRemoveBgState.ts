import { useEffect, useMemo, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { runSequentialBatch } from '../../../lib/batchRunner';
import { downloadFilesSequentially, type DownloadableFileItem } from '../../../lib/download';
import {
  removeImageBackground,
  terminateRemoveBgWorker,
  type RemoveBackgroundResult,
} from '../../../services/removeBgService';
import { createZipBlob } from '../../../services/zipService';
import {
  appendRemoveBgFiles,
  buildBatchRemoveBgFilenames,
  REMOVE_BG_BATCH_LIMIT,
  revokeQueueItemUrls,
  type RemoveBgQueueItem,
} from './removeBgBatchHelpers';
import { useRemoveBgModel } from './useRemoveBgModel';

export function useRemoveBgState() {
  const { t, locale } = useI18n();
  const model = useRemoveBgModel();

  const [items, setItems] = useState<RemoveBgQueueItem[]>([]);
  const [skippedOverLimit, setSkippedOverLimit] = useState(0);
  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [singleResult, setSingleResult] = useState<RemoveBackgroundResult | null>(null);

  const idCounter = useRef(0);
  const itemsRef = useRef<RemoveBgQueueItem[]>([]);
  const batchAbortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);
  const isProcessing = status === 'processing';

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    return () => {
      batchAbortRef.current?.abort();
      cancelDownloadsRef.current?.();
      terminateRemoveBgWorker();
      for (const item of itemsRef.current) {
        revokeQueueItemUrls(item);
      }
    };
  }, []);

  const clearOutputs = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setZipBlob(null);
    setSingleResult(null);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setItems((prev) =>
      prev.map((item) => {
        if (item.outputPreviewUrl) URL.revokeObjectURL(item.outputPreviewUrl);
        return {
          ...item,
          status: 'pending',
          progress: 0,
          error: null,
          outputName: null,
          outputBlob: null,
          outputPreviewUrl: null,
          width: null,
          height: null,
          originalWidth: null,
          originalHeight: null,
        };
      })
    );
  };

  const handleFilesChange = (incoming: File[]) => {
    const { added, skippedOverLimit: skipped } = appendRemoveBgFiles(
      items,
      incoming,
      REMOVE_BG_BATCH_LIMIT
    );
    setSkippedOverLimit(skipped);
    if (added.length === 0) return;

    batchAbortRef.current?.abort();
    terminateRemoveBgWorker();
    clearOutputs();

    const newItems: RemoveBgQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `rmbg-${idCounter.current}`,
        file,
        inputPreviewUrl: URL.createObjectURL(file),
        status: 'pending',
        progress: 0,
        error: null,
        outputName: null,
        outputBlob: null,
        outputPreviewUrl: null,
        width: null,
        height: null,
        originalWidth: null,
        originalHeight: null,
      };
    });

    setItems((prev) => [...prev, ...newItems]);
  };

  const handleRemove = (id: string) => {
    if (isProcessing) return;
    const target = items.find((item) => item.id === id);
    if (target) revokeQueueItemUrls(target);
    setSkippedOverLimit(0);
    setItems((prev) => prev.filter((item) => item.id !== id));
    clearOutputs();
  };

  const handleReset = () => {
    batchAbortRef.current?.abort();
    cancelDownloadsRef.current?.();
    terminateRemoveBgWorker();
    for (const item of itemsRef.current) {
      revokeQueueItemUrls(item);
    }
    setItems([]);
    setSkippedOverLimit(0);
    setDownloadMode('zip');
    setZipBlob(null);
    setSingleResult(null);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  };

  const handleCancelRun = () => {
    batchAbortRef.current?.abort();
    terminateRemoveBgWorker();
  };

  const handleRun = async () => {
    if (items.length === 0 || !model.modelReady || isProcessing) return;

    batchAbortRef.current?.abort();
    const controller = new AbortController();
    batchAbortRef.current = controller;

    clearOutputs();
    const snapshot = [...items];
    const total = snapshot.length;
    const outputNames = buildBatchRemoveBgFilenames(snapshot.map((i) => i.file.name));

    setStatus('processing');
    setProgress(1);
    setStatusMessage(t('removeBg.statusLoadingModel'));

    let lastSingle: RemoveBackgroundResult | null = null;
    try {
      const batchOutcome = await runSequentialBatch(
        snapshot,
        async (item, index, signal) => {
          const itemStart = (index / total) * 100;
          const itemSpan = 100 / total;
          setItems((prev) =>
            prev.map((q) =>
              q.id === item.id ? { ...q, status: 'processing', progress: 2, error: null } : q
            )
          );

          try {
            const res = await removeImageBackground(
              item.file,
              (pct, msg) => {
                if (signal?.aborted) return;
                const overall = Math.min(99, Math.round(itemStart + (pct / 100) * itemSpan));
                setProgress(overall);
                setStatusMessage(
                  total > 1
                    ? t('removeBg.statusImageStep')
                        .replace('{done}', String(index + 1))
                        .replace('{total}', String(total))
                        .replace('{step}', msg)
                    : msg
                );
                setItems((prev) =>
                  prev.map((q) => (q.id === item.id ? { ...q, progress: pct } : q))
                );
              },
              { signal, createOriginalPreview: false }
            );

            if (signal?.aborted) {
              URL.revokeObjectURL(res.previewUrl);
              throw new DOMException('Cancelled', 'AbortError');
            }

            const finalName = outputNames[index];
            lastSingle = { ...res, name: finalName, originalPreviewUrl: item.inputPreviewUrl };
            setItems((prev) =>
              prev.map((q) =>
                q.id === item.id
                  ? {
                      ...q,
                      status: 'done',
                      progress: 100,
                      error: null,
                      outputName: finalName,
                      outputBlob: res.blob,
                      outputPreviewUrl: res.previewUrl,
                      width: res.width,
                      height: res.height,
                      originalWidth: res.originalWidth,
                      originalHeight: res.originalHeight,
                    }
                  : q
              )
            );
            return true;
          } catch (err) {
            if (signal?.aborted || (err instanceof Error && err.name === 'AbortError')) {
              throw err;
            }
            const msg = getFriendlyErrorMessage(err, locale);
            setItems((prev) =>
              prev.map((q) =>
                q.id === item.id ? { ...q, status: 'error', progress: 0, error: msg } : q
              )
            );
            return false;
          }
        },
        { signal: controller.signal }
      );

      if (batchOutcome.aborted || controller.signal.aborted) {
        clearOutputs();
        return;
      }

      const succeeded = batchOutcome.results.filter(Boolean).length;
      if (succeeded === 0) {
        setStatus('error');
        setProgress(0);
        setStatusMessage(t('removeBg.errorAllFailed'));
        return;
      }

      if (total === 1 && lastSingle) {
        setSingleResult(lastSingle);
      }

      setStatus('success');
      setProgress(100);
      setStatusMessage(
        total === 1
          ? t('removeBg.statusRemovedSuccess')
          : succeeded < total
            ? t('removeBg.statusPartialReady')
                .replace('{succeeded}', String(succeeded))
                .replace('{total}', String(total))
            : t('removeBg.statusBatchReady').replace('{count}', String(succeeded))
      );
    } finally {
      // Terminate worker at batch end to release WASM/WebGPU inference memory
      terminateRemoveBgWorker();
      if (batchAbortRef.current === controller) {
        batchAbortRef.current = null;
      }
    }
  };

  const downloadItems = useMemo<DownloadableFileItem[]>(
    () =>
      items
        .filter((i): i is RemoveBgQueueItem & { outputBlob: Blob; outputName: string } =>
          Boolean(i.status === 'done' && i.outputBlob && i.outputName)
        )
        .map((i) => ({ name: i.outputName, blob: i.outputBlob })),
    [items]
  );

  useEffect(() => {
    let cancelled = false;
    if (downloadItems.length <= 1) {
      setZipBlob(null);
      return;
    }
    void createZipBlob(downloadItems)
      .then((blob) => {
        if (!cancelled) setZipBlob(blob);
      })
      .catch(() => {
        if (!cancelled) setZipBlob(null);
      });
    return () => {
      cancelled = true;
    };
  }, [downloadItems]);

  const handleDownloadAllSeparately = () => {
    if (downloadItems.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(downloadItems, 180);
  };

  return {
    ...model,
    items,
    files: useMemo(() => items.map((i) => i.file), [items]),
    skippedOverLimit,
    status,
    progress,
    statusMessage,
    isProcessing,
    downloadMode,
    downloadItems,
    zipBlob,
    singleResult,
    handleFilesChange,
    handleRemove,
    handleReset,
    handleRun,
    handleCancelRun,
    handleDownloadModeChange: setDownloadMode,
    handleDownloadAllSeparately,
  };
}
