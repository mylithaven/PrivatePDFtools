import { useEffect, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import { parseTargetSizeBytes, type TargetSizeMode, type TargetUnit } from '../../../lib/targetSize';
import { getImageDimensions, type ImageTransformResult } from '../../../services/imageService';
import {
  RESIZE_PRESETS,
  computeResizeDims,
  defaultFormatForFile,
  executeResizeBatch,
  type ResizeFormat,
  type ResizeMode,
} from './resizeHelpers';

export type { ResizeFormat, ResizeMode } from './resizeHelpers';

export interface ResizeImageItem {
  id: string;
  file: File;
  previewUrl: string;
  origWidth: number | null;
  origHeight: number | null;
  result: ImageTransformResult | null;
}

export function useImageResize() {
  const { t, locale } = useI18n();
  const [items, setItems] = useState<ResizeImageItem[]>([]);
  const [mode, setMode] = useState<ResizeMode>('dimensions');
  const [keepAspect, setKeepAspect] = useState(true);
  const [targetWidth, setTargetWidth] = useState('');
  const [targetHeight, setTargetHeight] = useState('');
  const [percentage, setPercentage] = useState(50);
  const [selectedPresetId, setSelectedPresetId] = useState('social-square');

  const [format, setFormat] = useState<ResizeFormat>('image/jpeg');
  const [sizeMode, setSizeMode] = useState<TargetSizeMode>('quality');
  const [quality, setQuality] = useState(90);
  const [targetValue, setTargetValue] = useState('200');
  const [targetUnit, setTargetUnit] = useState<TargetUnit>('kb');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [zipFilename, setZipFilename] = useState('');

  const idCounter = useRef(0);
  const itemsRef = useRef<ResizeImageItem[]>([]);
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

    const wasEmpty = items.length === 0;
    if (wasEmpty) {
      setFormat(defaultFormatForFile(added[0]));
    }

    const newItems: ResizeImageItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `rsz-${idCounter.current}`,
        file,
        previewUrl: URL.createObjectURL(file),
        origWidth: null,
        origHeight: null,
        result: null,
      };
    });

    setItems((prev) => [...prev, ...newItems]);

    newItems.forEach((item, index) => {
      void getImageDimensions(item.file)
        .then(({ width, height }) => {
          setItems((prev) =>
            prev.map((curr) =>
              curr.id === item.id ? { ...curr, origWidth: width, origHeight: height } : curr
            )
          );
          if (wasEmpty && index === 0) {
            setTargetWidth((curr) => (curr === '' ? String(width) : curr));
            setTargetHeight((curr) => (curr === '' ? String(height) : curr));
          }
        })
        .catch(() => {
          // Leave dimensions null; resize reports a friendly error if unreadable
        });
    });
  };

  const removeItem = (id: string) => {
    abortRef.current?.abort();
    clearResults();
    setItems((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      const next = prev.filter((item) => item.id !== id);
      if (next.length === 0) {
        setTargetWidth('');
        setTargetHeight('');
      }
      return next;
    });
  };

  const refOrigW = items[0]?.origWidth ?? null;
  const refOrigH = items[0]?.origHeight ?? null;

  const handleWidthChange = (raw: string) => {
    clearResults();
    setTargetWidth(raw);
    const num = Number(raw);
    if (keepAspect && refOrigW && refOrigH && num > 0 && Number.isFinite(num)) {
      setTargetHeight(String(Math.max(1, Math.round((num / refOrigW) * refOrigH))));
    }
  };

  const handleHeightChange = (raw: string) => {
    clearResults();
    setTargetHeight(raw);
    const num = Number(raw);
    if (keepAspect && refOrigW && refOrigH && num > 0 && Number.isFinite(num)) {
      setTargetWidth(String(Math.max(1, Math.round((num / refOrigH) * refOrigW))));
    }
  };

  const computeDimsForImage = (origW: number | null, origH: number | null) =>
    computeResizeDims({
      mode,
      percentage,
      selectedPresetId,
      targetWidth,
      targetHeight,
      keepAspect,
      itemCount: items.length,
      origW,
      origH,
    });

  const isLossyFormat = format === 'image/jpeg' || format === 'image/webp';
  const targetSizeBytes =
    isLossyFormat && sizeMode === 'target' ? parseTargetSizeBytes(targetValue, targetUnit) : undefined;
  const isProcessing = status === 'processing';

  const hasValidDims =
    mode === 'percent'
      ? items.length > 0
      : mode === 'presets'
        ? RESIZE_PRESETS.some((p) => p.id === selectedPresetId)
        : computeDimsForImage(refOrigW, refOrigH) !== null;

  const canResize =
    items.length > 0 &&
    !isProcessing &&
    hasValidDims &&
    (!isLossyFormat || sizeMode !== 'target' || targetSizeBytes !== undefined);

  const handleResize = async () => {
    if (!canResize) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResults();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(
      items.length === 1 ? t('imageResize.statusResizing') : t('imageResize.statusResizingMany')
    );

    try {
      const outcome = await executeResizeBatch({
        items,
        format,
        quality,
        targetSizeBytes,
        computeDims: computeDimsForImage,
        signal: controller.signal,
        onItemProgress: (completed, total) => {
          setProgress(Math.min(88, Math.round((completed / Math.max(1, total)) * 88)));
          setStatusMessage(
            total === 1
              ? t('imageResize.statusResizing')
              : `${t('imageResize.actionResizing')} (${completed}/${total})`
          );
        },
        onZipProgress: (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        },
      });

      if (outcome.aborted || controller.signal.aborted) {
        clearResults();
        return;
      }

      const { results } = outcome;
      setItems((prev) =>
        prev.map((item, idx) => ({
          ...item,
          origWidth: results[idx]?.originalWidth ?? item.origWidth,
          origHeight: results[idx]?.originalHeight ?? item.origHeight,
          result: results[idx] ?? null,
        }))
      );

      setZipBlob(outcome.zipBlob);
      setZipFilename(outcome.zipFilename);
      setProgress(100);
      setStatusMessage(
        results.length === 1
          ? `${t('imageResize.statusResizedPrefix')} ${results[0].width}×${results[0].height}`
          : t('imageResize.statusZipReady').replace('{count}', String(results.length))
      );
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
    setTargetWidth('');
    setTargetHeight('');
    clearResults();
  };

  return {
    items,
    mode,
    setMode,
    keepAspect,
    setKeepAspect,
    targetWidth,
    targetHeight,
    percentage,
    setPercentage,
    selectedPresetId,
    setSelectedPresetId,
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
    canResize,
    refOrigW,
    refOrigH,
    computeDimsForImage,
    clearResults,
    handleFilesChange,
    removeItem,
    handleWidthChange,
    handleHeightChange,
    handleResize,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
