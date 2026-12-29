import { useEffect, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { buildSuffixedFilename, dedupeOutputFilenames } from '../../../lib/batchNames';
import { runSequentialBatch } from '../../../lib/batchRunner';
import { downloadFilesSequentially } from '../../../lib/download';
import {
  readImageMetadata,
  stripImageMetadata,
  type ImageMetadataReport,
  type StripMetadataFormat,
  type StripMetadataResult,
} from '../../../services/exifService';
import { createZipBlob } from '../../../services/zipService';

export interface MetadataImageItem {
  id: string;
  file: File;
  previewUrl: string;
  loading: boolean;
  report: ImageMetadataReport | null;
  loadError: string | null;
  result: StripMetadataResult | null;
}

function inferDefaultOutputFormat(file: File): StripMetadataFormat {
  const mime = file.type.toLowerCase();
  if (mime === 'image/png') return 'image/png';
  if (mime === 'image/webp') return 'image/webp';
  return 'image/jpeg';
}

function extForStripFormat(format: StripMetadataFormat): string {
  if (format === 'image/png') return 'png';
  if (format === 'image/webp') return 'webp';
  return 'jpg';
}

export function useImageMetadata() {
  const { t, locale } = useI18n();
  const [items, setItems] = useState<MetadataImageItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [outputFormat, setOutputFormat] = useState<StripMetadataFormat>('image/jpeg');
  const [quality, setQuality] = useState(92);
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [zipFilename, setZipFilename] = useState('');

  const idCounter = useRef(0);
  const itemsRef = useRef<MetadataImageItem[]>([]);
  itemsRef.current = items;
  const abortRef = useRef<AbortController | null>(null);
  const inspectAbortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      inspectAbortRef.current?.abort();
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
      setOutputFormat(inferDefaultOutputFormat(added[0]));
    }

    const newItems: MetadataImageItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `meta-${idCounter.current}`,
        file,
        previewUrl: URL.createObjectURL(file),
        loading: true,
        report: null,
        loadError: null,
        result: null,
      };
    });

    setItems((prev) => [...prev, ...newItems]);
    setSelectedId((curr) => curr ?? newItems[0].id);

    const inspectController = new AbortController();
    const prevInspect = inspectAbortRef.current;
    inspectAbortRef.current = inspectController;

    void (async () => {
      for (const item of newItems) {
        if (inspectController.signal.aborted && prevInspect === inspectAbortRef.current) break;
        try {
          const info = await readImageMetadata(item.file, item.file.name);
          setItems((prev) =>
            prev.map((curr) =>
              curr.id === item.id ? { ...curr, loading: false, report: info } : curr
            )
          );
        } catch (err) {
          const msg = getFriendlyErrorMessage(err, locale);
          setItems((prev) =>
            prev.map((curr) =>
              curr.id === item.id ? { ...curr, loading: false, loadError: msg } : curr
            )
          );
        }
      }
    })();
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
      setSelectedId((curr) => {
        if (curr && curr !== id && next.some((item) => item.id === curr)) return curr;
        return next[0]?.id ?? null;
      });
      return next;
    });
  };

  const isProcessing = status === 'processing';
  const isInspecting = items.some((item) => item.loading);
  const readableItems = items.filter((item) => !item.loadError && item.report !== null);
  const canStrip = readableItems.length > 0 && !isInspecting && !isProcessing;

  const handleStrip = async () => {
    if (!canStrip) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResults();
    setStatus('processing');
    setProgress(5);
    setStatusMessage(t('imageMetadata.statusReencoding'));

    try {
      const ext = extForStripFormat(outputFormat);
      const dedupedNames = dedupeOutputFilenames(
        readableItems.map((item) => item.file.name),
        (name) => buildSuffixedFilename(name, '-clean', `.${ext}`, 'image')
      );

      const outcome = await runSequentialBatch(
        readableItems,
        (item, index, signal) =>
          stripImageMetadata(item.file, {
            format: outputFormat,
            quality: quality / 100,
            outputName: dedupedNames[index],
            signal,
          }),
        {
          signal: controller.signal,
          onProgress: ({ completed, total }) => {
            const pct = total <= 1 ? 80 : Math.min(88, Math.round((completed / total) * 88));
            setProgress(pct);
            setStatusMessage(
              total === 1
                ? t('imageMetadata.statusReencoding')
                : t('imageMetadata.statusRemovingMany')
                    .replace('{completed}', String(completed))
                    .replace('{total}', String(total))
            );
          },
        }
      );

      if (outcome.aborted || controller.signal.aborted) {
        clearResults();
        return;
      }

      const resultById = new Map<string, StripMetadataResult>();
      readableItems.forEach((item, idx) => {
        const res = outcome.results[idx];
        if (res) resultById.set(item.id, res);
      });

      setItems((prev) =>
        prev.map((item) => ({
          ...item,
          result: resultById.get(item.id) ?? null,
        }))
      );

      if (outcome.results.length === 1) {
        setZipBlob(null);
        setZipFilename('');
        setProgress(100);
        setStatusMessage(t('imageMetadata.statusRemoved'));
      } else {
        const archiveBlob = await createZipBlob(
          outcome.results.map((r) => ({ name: r.name, blob: r.blob })),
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
        setZipFilename(`cleaned-images-${ext}.zip`);
        setProgress(100);
        setStatusMessage(
          t('imageMetadata.statusZipReady').replace('{count}', String(outcome.results.length))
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
      .filter((res): res is StripMetadataResult => res !== null);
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
    inspectAbortRef.current?.abort();
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    for (const item of items) {
      URL.revokeObjectURL(item.previewUrl);
    }
    setItems([]);
    setSelectedId(null);
    clearResults();
  };

  const selectedItem = items.find((item) => item.id === selectedId) ?? items[0] ?? null;

  return {
    items,
    selectedItem,
    setSelectedId,
    outputFormat,
    setOutputFormat,
    quality,
    setQuality,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    zipBlob,
    zipFilename,
    isProcessing,
    canStrip,
    readableCount: readableItems.length,
    clearResults,
    handleFilesChange,
    removeItem,
    handleStrip,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
