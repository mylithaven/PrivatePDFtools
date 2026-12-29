import { useEffect, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { buildSuffixedFilename, dedupeOutputFilenames } from '../../../lib/batchNames';
import { runSequentialBatch } from '../../../lib/batchRunner';
import { downloadFilesSequentially } from '../../../lib/download';
import { parseTargetSizeBytes, type TargetSizeMode, type TargetUnit } from '../../../lib/targetSize';
import {
  getImageDimensions,
  type CompressImageFormat,
  type CompressedImageResult,
} from '../../../services/imageService';
import { runSingleImageOpInWorker } from '../../../services/imageWorkerClient';
import { createZipBlob } from '../../../services/zipService';

export interface CompressImageItem {
  id: string;
  file: File;
  previewUrl: string;
  width: number | null;
  height: number | null;
  result: CompressedImageResult | null;
}

export function useImageCompress() {
  const { t } = useI18n();
  const [items, setItems] = useState<CompressImageItem[]>([]);
  const [format, setFormat] = useState<CompressImageFormat>('image/jpeg');
  const [mode, setMode] = useState<TargetSizeMode>('quality');
  const [quality, setQuality] = useState<number>(78);
  const [targetValue, setTargetValue] = useState<string>('200');
  const [targetUnit, setTargetUnit] = useState<TargetUnit>('kb');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [zipFilename, setZipFilename] = useState('');

  const idCounter = useRef(0);
  const itemsRef = useRef<CompressImageItem[]>([]);
  itemsRef.current = items;
  const abortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      cancelDownloadsRef.current?.();
      for (const item of itemsRef.current) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, []);

  const clearResults = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setZipBlob(null);
    setZipFilename('');
    setItems((prev) => prev.map((item) => (item.result ? { ...item, result: null } : item)));
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const existing = new Set(items.map((item) => item.file));
    const added = nextFiles.filter((file) => !existing.has(file));
    if (added.length === 0) return;

    abortRef.current?.abort();
    clearResults();

    const newItems: CompressImageItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `cmp-${idCounter.current}`,
        file,
        previewUrl: URL.createObjectURL(file),
        width: null,
        height: null,
        result: null,
      };
    });

    setItems((prev) => [...prev, ...newItems]);

    for (const item of newItems) {
      void getImageDimensions(item.file)
        .then(({ width, height }) => {
          setItems((prev) =>
            prev.map((curr) => (curr.id === item.id ? { ...curr, width, height } : curr))
          );
        })
        .catch(() => {
          // Dimensions remain null if preview decode fails
        });
    }
  };

  const removeItem = (id: string) => {
    abortRef.current?.abort();
    clearResults();
    setItems((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((item) => item.id !== id);
    });
  };

  const targetSizeBytes =
    mode === 'target' ? parseTargetSizeBytes(targetValue, targetUnit) : undefined;
  const isProcessing = status === 'processing';
  const canCompress =
    items.length > 0 && !isProcessing && (mode !== 'target' || targetSizeBytes !== undefined);

  const handleCompress = async () => {
    if (!canCompress) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResults();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('imageCompress.statusPreparing'));

    try {
      const ext = format === 'image/webp' ? '.webp' : '.jpg';
      const dedupedNames = dedupeOutputFilenames(
        items.map((item) => item.file.name),
        (name) => buildSuffixedFilename(name, '-compressed', ext, 'image')
      );

      const outcome = await runSequentialBatch(
        items,
        async (item, index, signal) => {
          const workerRes = await runSingleImageOpInWorker(
            item.file,
            {
              type: 'compress',
              format,
              quality: quality / 100,
              targetSizeBytes,
            },
            signal
          );

          const compressed: CompressedImageResult = {
            name: dedupedNames[index],
            blob: workerRes.blob,
            originalSize: workerRes.originalSize,
            newSize: workerRes.newSize,
            savedPercent: workerRes.savedPercent,
            width: workerRes.width,
            height: workerRes.height,
            usedQuality: workerRes.usedQuality,
            targetMet: workerRes.targetMet,
          };
          return compressed;
        },
        {
          signal: controller.signal,
          onProgress: ({ completed, total }) => {
            const pct = Math.min(88, Math.round((completed / Math.max(1, total)) * 88));
            setProgress(pct);
            setStatusMessage(`${t('imageCompress.actionCompressing')} (${completed}/${total})`);
          },
        }
      );

      if (outcome.aborted || controller.signal.aborted) {
        setStatus('idle');
        setProgress(0);
        setStatusMessage('');
        return;
      }

      const results = outcome.results;
      setItems((prev) =>
        prev.map((item, idx) => ({
          ...item,
          width: results[idx]?.width ?? item.width,
          height: results[idx]?.height ?? item.height,
          result: results[idx] ?? null,
        }))
      );

      if (results.length <= 1) {
        setZipBlob(null);
        setZipFilename('');
        setProgress(100);
        setStatusMessage(t('imageCompress.statusReady'));
      } else {
        const archiveBlob = await createZipBlob(
          results.map((r) => ({ name: r.name, blob: r.blob })),
          (pct, msg) => {
            if (!controller.signal.aborted) {
              setProgress(pct);
              setStatusMessage(msg);
            }
          }
        );

        if (controller.signal.aborted) {
          setStatus('idle');
          setProgress(0);
          setStatusMessage('');
          return;
        }

        const extLabel = format === 'image/webp' ? 'webp' : 'jpg';
        setZipBlob(archiveBlob);
        setZipFilename(`compressed-images-${extLabel}.zip`);
        setProgress(100);
        setStatusMessage(
          `${t('imageCompress.statusZipPrefix')} ${results.length} ${t('imageCompress.statusZipSuffix')}`
        );
      }

      setStatus('success');
    } catch (err) {
      if (controller.signal.aborted) {
        setStatus('idle');
        setProgress(0);
        setStatusMessage('');
        return;
      }
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  };

  const handleDownloadAllSeparately = () => {
    const completed = items
      .map((item) => item.result)
      .filter((res): res is CompressedImageResult => res !== null);
    if (completed.length === 0) return;

    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(
      completed.map((res) => ({ blob: res.blob, name: res.name })),
      180
    );
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleReset = () => {
    abortRef.current?.abort();
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    for (const item of items) {
      URL.revokeObjectURL(item.previewUrl);
    }
    setItems([]);
    clearResults();
  };

  return {
    items,
    format,
    setFormat,
    mode,
    setMode,
    quality,
    setQuality,
    targetValue,
    setTargetValue,
    targetUnit,
    setTargetUnit,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    zipBlob,
    zipFilename,
    isProcessing,
    canCompress,
    clearResults,
    handleFilesChange,
    removeItem,
    handleCompress,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
