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
  detectImageTransparency,
  getImageDimensions,
  type ConvertImageFormat,
  type ImageTransformResult,
} from '../../../services/imageService';
import { runSingleImageOpInWorker } from '../../../services/imageWorkerClient';
import { createZipBlob } from '../../../services/zipService';

export const CONVERT_FORMAT_OPTIONS: ReadonlyArray<{
  id: ConvertImageFormat;
  label: string;
  ext: string;
}> = [
  { id: 'image/jpeg', label: 'JPG', ext: 'jpg' },
  { id: 'image/png', label: 'PNG', ext: 'png' },
  { id: 'image/webp', label: 'WebP', ext: 'webp' },
  { id: 'image/bmp', label: 'BMP', ext: 'bmp' },
];

export interface ConvertImageItem {
  id: string;
  file: File;
  previewUrl: string;
  width: number | null;
  height: number | null;
  hasTransparency: boolean;
  result: ImageTransformResult | null;
}

export function useImageConvert() {
  const { t, locale } = useI18n();
  const [items, setItems] = useState<ConvertImageItem[]>([]);
  const [format, setFormat] = useState<ConvertImageFormat>('image/png');
  const [sizeMode, setSizeMode] = useState<TargetSizeMode>('quality');
  const [quality, setQuality] = useState<number>(90);
  const [targetValue, setTargetValue] = useState<string>('200');
  const [targetUnit, setTargetUnit] = useState<TargetUnit>('kb');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [zipFilename, setZipFilename] = useState('');

  const idCounter = useRef(0);
  const itemsRef = useRef<ConvertImageItem[]>([]);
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

    const newItems: ConvertImageItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `cvt-${idCounter.current}`,
        file,
        previewUrl: URL.createObjectURL(file),
        width: null,
        height: null,
        hasTransparency: false,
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
          // Leave dimensions null; convert will report a friendly error if invalid
        });

      void detectImageTransparency(item.file).then((hasTransparency) => {
        if (!hasTransparency) return;
        setItems((prev) =>
          prev.map((curr) => (curr.id === item.id ? { ...curr, hasTransparency } : curr))
        );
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

  const isLossyFormat = format === 'image/jpeg' || format === 'image/webp';
  const targetSizeBytes =
    isLossyFormat && sizeMode === 'target' ? parseTargetSizeBytes(targetValue, targetUnit) : undefined;
  const isProcessing = status === 'processing';
  const canConvert =
    items.length > 0 &&
    !isProcessing &&
    (!isLossyFormat || sizeMode !== 'target' || targetSizeBytes !== undefined);

  const selectedOption = CONVERT_FORMAT_OPTIONS.find((option) => option.id === format);
  const selectedFormatLabel = selectedOption?.label ?? t('imageConvert.fallbackTargetLabel');
  const selectedExt = selectedOption?.ext ?? 'png';

  const handleConvert = async () => {
    if (!canConvert) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResults();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(
      items.length === 1
        ? t('imageConvert.statusConverting')
        : t('imageConvert.statusConvertingMany')
    );

    try {
      const dedupedNames = dedupeOutputFilenames(
        items.map((item) => item.file.name),
        (name) => buildSuffixedFilename(name, '', `.${selectedExt}`, 'image')
      );

      const outcome = await runSequentialBatch(
        items,
        async (item, index, signal) => {
          const workerRes = await runSingleImageOpInWorker(
            item.file,
            {
              type: 'convert',
              format,
              quality: quality / 100,
              targetSizeBytes,
            },
            signal
          );
          const result: ImageTransformResult = {
            name: dedupedNames[index],
            blob: workerRes.blob,
            originalSize: workerRes.originalSize,
            newSize: workerRes.newSize,
            width: workerRes.width,
            height: workerRes.height,
            originalWidth: workerRes.originalWidth,
            originalHeight: workerRes.originalHeight,
            usedQuality: workerRes.usedQuality,
            targetMet: workerRes.targetMet,
          };
          return result;
        },
        {
          signal: controller.signal,
          onProgress: ({ completed, total }) => {
            const pct = Math.min(88, Math.round((completed / Math.max(1, total)) * 88));
            setProgress(pct);
            setStatusMessage(
              total === 1
                ? t('imageConvert.statusConverting')
                : `${t('imageConvert.actionConverting')} (${completed}/${total})`
            );
          },
        }
      );

      if (outcome.aborted || controller.signal.aborted) {
        clearResults();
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

      if (results.length === 1) {
        setZipBlob(null);
        setZipFilename('');
        setProgress(100);
        setStatusMessage(
          t('imageConvert.statusConverted').replace('{format}', selectedFormatLabel)
        );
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
          clearResults();
          return;
        }

        setZipBlob(archiveBlob);
        setZipFilename(`converted-images-${selectedExt}.zip`);
        setProgress(100);
        setStatusMessage(
          t('imageConvert.statusZipReady')
            .replace('{count}', String(results.length))
            .replace('{format}', selectedFormatLabel)
        );
      }

      setStatus('success');
    } catch (err) {
      if (controller.signal.aborted) {
        clearResults();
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
    const completed = items
      .map((item) => item.result)
      .filter((res): res is ImageTransformResult => res !== null);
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
    sizeMode,
    setSizeMode,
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
    canConvert,
    selectedFormatLabel,
    clearResults,
    handleFilesChange,
    removeItem,
    handleConvert,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
