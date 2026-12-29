import { useEffect, useMemo, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import {
  applyWatermarkAndPageNumbersBatch,
  parsePageRanges,
  renderPdfFirstPageThumbnail,
  type PageNumberFormat,
  type PageNumberPosition,
  type PdfOutputFile,
  type WatermarkPosition,
} from '../../../services/pdfService';
import { createZipBlob } from '../../../services/zipService';
import type { WatermarkPdfQueueItem } from './WatermarkFileList';

export interface ParsedPageRangeState {
  pages: number[] | null | undefined;
  error: string | null;
}

export function useWatermarkPageNumbersState() {
  const { t, locale } = useI18n();
  const [items, setItems] = useState<WatermarkPdfQueueItem[]>([]);
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  // Range selector
  const [rangeMode, setRangeMode] = useState<'all' | 'custom'>('all');
  const [rangeInput, setRangeInput] = useState('');

  // Watermark options
  const [wmEnabled, setWmEnabled] = useState(true);
  const [wmText, setWmText] = useState('CONFIDENTIAL');
  const [wmOpacity, setWmOpacity] = useState(25);
  const [wmSize, setWmSize] = useState(48);
  const [wmRotation, setWmRotation] = useState(-35);
  const [wmPosition, setWmPosition] = useState<WatermarkPosition>('center');

  // Page number options
  const [pnEnabled, setPnEnabled] = useState(false);
  const [pnPosition, setPnPosition] = useState<PageNumberPosition>('bottom-center');
  const [pnStart, setPnStart] = useState('1');
  const [pnFormat, setPnFormat] = useState<PageNumberFormat>('x-of-y');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [results, setResults] = useState<PdfOutputFile[]>([]);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);

  const idCounter = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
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
    setZipBlob(null);
    setItems((prev) =>
      prev.map((item) => (item.result ? { ...item, result: null } : item))
    );
  };

  const loadItemMeta = (id: string, target: File, password?: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, metaLoading: true, metaError: null, passwordError: null }
          : item
      )
    );

    void renderPdfFirstPageThumbnail(target, 120, password)
      .then((res) => {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  thumbnailUrl: res.thumbnailUrl,
                  pageCount: res.pageCount,
                  metaLoading: false,
                  metaError: null,
                  needsPassword: false,
                  passwordError: null,
                  password,
                }
              : item
          )
        );
        setRangeInput((prev) => prev || (res.pageCount > 1 ? `1-${res.pageCount}` : '1'));
      })
      .catch((err) => {
        const message = getFriendlyErrorMessage(err, locale);
        const locked = isPasswordRequiredError(err);
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  metaLoading: false,
                  metaError: locked ? null : message,
                  needsPassword: locked,
                  passwordError: locked && password ? message : null,
                  password: locked ? undefined : item.password,
                }
              : item
          )
        );
      });
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const existing = new Set(items.map((item) => item.file));
    const added = nextFiles.filter((file) => !existing.has(file));
    if (added.length === 0) return;

    abortRef.current?.abort();
    clearResult();

    const newItems: WatermarkPdfQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `watermark-pdf-${idCounter.current}`,
        file,
        pageCount: null,
        thumbnailUrl: null,
        metaLoading: true,
        metaError: null,
        needsPassword: false,
        passwordError: null,
        result: null,
      };
    });

    setItems((prev) => [...prev, ...newItems]);
    for (const item of newItems) {
      loadItemMeta(item.id, item.file);
    }
  };

  const handleRemoveItem = (id: string) => {
    if (status === 'processing') return;
    clearResult();
    setItems((prev) => {
      const remaining = prev.filter((item) => item.id !== id);
      if (remaining.length === 0) {
        setRangeMode('all');
        setRangeInput('');
      }
      return remaining;
    });
  };

  const maxPageCount = useMemo(
    () => items.reduce((max, item) => Math.max(max, item.pageCount ?? 0), 0),
    [items]
  );

  const parsedRange = useMemo<ParsedPageRangeState>(() => {
    if (rangeMode !== 'custom' || maxPageCount <= 0) {
      return { pages: undefined, error: null };
    }
    if (!rangeInput.trim()) {
      return { pages: null, error: t('watermarkPdf.enterRangeError') };
    }
    try {
      const groups = parsePageRanges(rangeInput, maxPageCount);
      const flat = Array.from(new Set(groups.flat())).sort((a, b) => a - b);
      return { pages: flat, error: null };
    } catch (err) {
      return { pages: null, error: getFriendlyErrorMessage(err, locale) };
    }
  }, [rangeMode, rangeInput, maxPageCount, t, locale]);

  const allItemsReady =
    items.length > 0 &&
    items.every(
      (item) =>
        item.pageCount !== null && !item.metaLoading && !item.metaError && !item.needsPassword
    );
  const isProcessing = status === 'processing';
  const hasValidStamp = (wmEnabled && wmText.trim().length > 0) || pnEnabled;
  const hasValidRange =
    rangeMode === 'all' || (!parsedRange.error && Boolean(parsedRange.pages?.length));
  const canApply = allItemsReady && !isProcessing && hasValidStamp && hasValidRange;

  const handleApply = async () => {
    if (!canApply) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const snapshot = items;
    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('watermarkPdf.statusPreparing'));

    try {
      const batch = await applyWatermarkAndPageNumbersBatch(
        snapshot.map((item) => ({ file: item.file, password: item.password })),
        {
          watermark: {
            enabled: wmEnabled,
            text: wmText,
            opacity: wmOpacity / 100,
            fontSize: wmSize,
            rotation: wmRotation,
            position: wmPosition,
          },
          pageNumbers: {
            enabled: pnEnabled,
            position: pnPosition,
            startNumber: Math.max(0, Number(pnStart) || 1),
            format: pnFormat,
          },
          pageNumbersToApply:
            rangeMode === 'custom' && parsedRange.pages ? parsedRange.pages : undefined,
          signal: controller.signal,
        },
        (pct, msg) => {
          setProgress(snapshot.length > 1 ? Math.round(pct * 0.9) : pct);
          setStatusMessage(msg);
        }
      );

      if (controller.signal.aborted) {
        clearResult();
        return;
      }

      setItems((prev) =>
        prev.map((item, idx) => ({
          ...item,
          result: batch[idx] ?? null,
        }))
      );
      setResults(batch);

      if (batch.length > 1) {
        const archive = await createZipBlob(
          batch.map((res) => ({ name: res.name, blob: res.blob })),
          (pct, msg) => {
            setProgress(pct);
            setStatusMessage(msg);
          }
        );
        if (controller.signal.aborted) {
          clearResult();
          return;
        }
        setZipBlob(archive);
      }

      setProgress(100);
      setStatusMessage(
        batch.length === 1
          ? t('watermarkPdf.statusSingleReady')
          : t('watermarkPdf.statusBatchReady').replace('{count}', String(batch.length))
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

  const handleDownloadAllSeparately = () => {
    if (results.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(
      results.map((res) => ({ name: res.name, blob: res.blob })),
      180
    );
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setItems([]);
    setRangeMode('all');
    setRangeInput('');
    setDownloadMode('zip');
    clearResult();
  };

  return {
    items,
    maxPageCount,
    downloadMode,
    setDownloadMode,
    rangeMode,
    setRangeMode,
    rangeInput,
    setRangeInput,
    parsedRange,
    wmEnabled,
    setWmEnabled,
    wmText,
    setWmText,
    wmOpacity,
    setWmOpacity,
    wmSize,
    setWmSize,
    wmRotation,
    setWmRotation,
    wmPosition,
    setWmPosition,
    pnEnabled,
    setPnEnabled,
    pnPosition,
    setPnPosition,
    pnStart,
    setPnStart,
    pnFormat,
    setPnFormat,
    status,
    progress,
    statusMessage,
    results,
    zipBlob,
    isProcessing,
    canApply,
    clearResult,
    loadItemMeta,
    handleFilesChange,
    handleRemoveItem,
    handleApply,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
