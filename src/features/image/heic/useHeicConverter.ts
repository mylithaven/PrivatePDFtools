import { useEffect, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { checkMegapixelLimit, getFriendlyErrorMessage } from '../../../lib';
import { dedupeOutputFilenames } from '../../../lib/batchNames';
import { downloadFilesSequentially } from '../../../lib/download';
import {
  parseTargetSizeBytes,
  type TargetSizeMode,
  type TargetUnit,
} from '../../../lib/targetSize';
import {
  buildConvertedFilename,
  convertWithHeicSupport,
  getOutputExtension,
  type HeicConvertResult,
  type HeicOutputFormat,
} from '../../../services/heicConverterService';
import { createZipBlob } from '../../../services/zipService';

export interface HeicConvertedItem extends HeicConvertResult {
  id: string;
  originalName: string;
  originalSize: number;
  previewUrl: string;
  mpWarning: string | null;
}

export interface HeicFailedItem {
  id: string;
  originalName: string;
  message: string;
}

export function getHeicFormatLabel(format: HeicOutputFormat): 'JPG' | 'PNG' | 'WebP' {
  if (format === 'image/jpeg') return 'JPG';
  if (format === 'image/webp') return 'WebP';
  return 'PNG';
}

export function useHeicConverter() {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [format, setFormat] = useState<HeicOutputFormat>('image/jpeg');
  const [sizeMode, setSizeMode] = useState<TargetSizeMode>('quality');
  const [quality, setQuality] = useState<number>(90);
  const [targetValue, setTargetValue] = useState<string>('200');
  const [targetUnit, setTargetUnit] = useState<TargetUnit>('kb');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [results, setResults] = useState<HeicConvertedItem[]>([]);
  const [failures, setFailures] = useState<HeicFailedItem[]>([]);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [zipFilename, setZipFilename] = useState('');

  const previewUrlsRef = useRef<string[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  const revokeAllPreviews = () => {
    for (const url of previewUrlsRef.current) {
      URL.revokeObjectURL(url);
    }
    previewUrlsRef.current = [];
  };

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      cancelDownloadsRef.current?.();
      revokeAllPreviews();
    };
  }, []);

  const clearResults = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    revokeAllPreviews();
    setResults([]);
    setFailures([]);
    setZipBlob(null);
    setZipFilename('');
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  };

  const handleFilesChange = (nextFiles: File[]) => {
    abortRef.current?.abort();
    clearResults();
    setFiles(nextFiles);
  };

  const handleRemoveFile = (index: number) => {
    abortRef.current?.abort();
    clearResults();
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const isLossyFormat = format === 'image/jpeg' || format === 'image/webp';
  const targetSizeBytes =
    isLossyFormat && sizeMode === 'target'
      ? parseTargetSizeBytes(targetValue, targetUnit)
      : undefined;
  const isProcessing = status === 'processing';
  const canConvert =
    files.length > 0 &&
    !isProcessing &&
    (!isLossyFormat || sizeMode !== 'target' || targetSizeBytes !== undefined);

  const handleConvert = async () => {
    if (!canConvert) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResults();
    setStatus('processing');
    setProgress(5);
    setStatusMessage(
      `${t('heicConverter.statusConvertingPrefix')} ${files.length} ${files.length === 1 ? t('heicConverter.fileSingular') : t('heicConverter.filePlural')}…`
    );

    const dedupedNames = dedupeOutputFilenames(
      files.map((f) => f.name),
      (name) => buildConvertedFilename(name, format)
    );

    const converted: HeicConvertedItem[] = [];
    const failed: HeicFailedItem[] = [];

    try {
      for (let i = 0; i < files.length; i += 1) {
        if (controller.signal.aborted) break;
        const file = files[i];
        const basePercent = Math.round((i / files.length) * 86);
        setProgress(Math.max(5, basePercent));
        setStatusMessage(
          `${t('heicConverter.statusConvertingPrefix')} ${i + 1} ${t('heicConverter.of')} ${files.length}: ${file.name}`
        );

        try {
          const output = await convertWithHeicSupport(file, {
            format,
            quality: quality / 100,
            targetSizeBytes,
            filenameOverride: dedupedNames[i],
            signal: controller.signal,
            onStatus: (msg) => {
              if (!controller.signal.aborted) {
                setStatusMessage(msg);
              }
            },
          });

          if (controller.signal.aborted) break;

          const previewUrl = URL.createObjectURL(output.blob);
          previewUrlsRef.current.push(previewUrl);
          const mp = checkMegapixelLimit(output.width, output.height, file.name);
          converted.push({
            ...output,
            id: `${file.name}-${i}-${Date.now()}`,
            originalName: file.name,
            originalSize: file.size,
            previewUrl,
            mpWarning: mp ? mp.message : null,
          });
        } catch (err) {
          if (controller.signal.aborted || (err instanceof Error && err.name === 'AbortError')) {
            break;
          }
          failed.push({
            id: `${file.name}-${i}-err`,
            originalName: file.name,
            message: getFriendlyErrorMessage(err, locale),
          });
        }
      }

      if (controller.signal.aborted) {
        for (const item of converted) {
          URL.revokeObjectURL(item.previewUrl);
        }
        previewUrlsRef.current = [];
        clearResults();
        return;
      }

      setResults(converted);
      setFailures(failed);

      if (converted.length === 0) {
        setProgress(0);
        setStatus('error');
        setStatusMessage(failed[0]?.message ?? t('heicConverter.errorFallback'));
        return;
      }

      const targetLabel = getHeicFormatLabel(format);
      if (converted.length === 1) {
        setZipBlob(null);
        setZipFilename('');
        setProgress(100);
        setStatus('success');
        setStatusMessage(
          failed.length > 0
            ? `${t('heicConverter.statusConvertedPrefix')} ${converted.length} ${t('heicConverter.of')} ${files.length} ${t('heicConverter.to')} ${targetLabel} (${failed.length} ${t('heicConverter.failedSuffix')})`
            : `${t('heicConverter.statusConvertedPrefix')} ${converted.length} ${t('heicConverter.fileSingular')} ${t('heicConverter.to')} ${targetLabel}`
        );
        return;
      }

      const ext = getOutputExtension(format);
      const archiveBlob = await createZipBlob(
        converted.map((item) => ({ name: item.filename, blob: item.blob })),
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
      setZipFilename(`converted-${ext}.zip`);
      setProgress(100);
      setStatus('success');
      setStatusMessage(
        failed.length > 0
          ? `${t('heicConverter.statusConvertedPrefix')} ${converted.length} ${t('heicConverter.of')} ${files.length} ${t('heicConverter.to')} ${targetLabel} (${failed.length} ${t('heicConverter.failedSuffix')})`
          : t('heicConverter.statusZipReady').replace('{count}', String(converted.length))
      );
    } catch (err) {
      if (controller.signal.aborted) {
        clearResults();
        return;
      }
      setProgress(0);
      setStatus('error');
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
      results.map((item) => ({ blob: item.blob, name: item.filename })),
      180
    );
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleReset = () => {
    abortRef.current?.abort();
    clearResults();
    setFiles([]);
  };

  return {
    files,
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
    results,
    failures,
    zipBlob,
    zipFilename,
    isProcessing,
    canConvert,
    isTargetMode: isLossyFormat && sizeMode === 'target',
    clearResults,
    handleFilesChange,
    handleRemoveFile,
    handleConvert,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
