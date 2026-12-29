import { useEffect, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import { runSequentialBatch } from '../../../lib/batchRunner';
import { downloadFilesSequentially } from '../../../lib/download';
import {
  applyPdfPageEdits,
  renderPdfFirstPageThumbnail,
  type PdfOutputFile,
} from '../../../services/pdfService';
import { createZipBlob } from '../../../services/zipService';
import {
  buildBatchRotatedPdfFilenames,
  buildRotateAllSpecs,
  type RotateAngle,
} from './rotateBatchHelpers';

export interface RotateBatchQueueItem {
  id: string;
  file: File;
  pageCount: number | null;
  thumbnailUrl: string | null;
  metaLoading: boolean;
  metaError: string | null;
  needsPassword: boolean;
  passwordError: string | null;
  /** Kept strictly in browser memory until removed or reset. */
  password?: string;
  error: string | null;
  result: PdfOutputFile | null;
}

export function useRotateBatchState() {
  const { t, locale } = useI18n();
  const [items, setItems] = useState<RotateBatchQueueItem[]>([]);
  const [angle, setAngle] = useState<RotateAngle>(90);
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');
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
      prev.map((item) => (item.result || item.error ? { ...item, result: null, error: null } : item))
    );
  };

  const loadItemMeta = (id: string, pdfFile: File, password?: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, metaLoading: true, metaError: null, passwordError: null }
          : item
      )
    );

    void renderPdfFirstPageThumbnail(pdfFile, 120, password)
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

    const newItems: RotateBatchQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `rotate-batch-${idCounter.current}`,
        file,
        pageCount: null,
        thumbnailUrl: null,
        metaLoading: true,
        metaError: null,
        needsPassword: false,
        passwordError: null,
        error: null,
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
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAngleChange = (nextAngle: RotateAngle) => {
    if (status === 'processing') return;
    clearResult();
    setAngle(nextAngle);
  };

  const allItemsReady =
    items.length > 0 &&
    items.every(
      (item) =>
        item.pageCount !== null && !item.metaLoading && !item.metaError && !item.needsPassword
    );
  const isProcessing = status === 'processing';
  const canRotate = allItemsReady && !isProcessing;

  const handleRotateBatch = async () => {
    if (!canRotate) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const snapshot = items;
    const outputNames = buildBatchRotatedPdfFilenames(snapshot.map((item) => item.file.name));
    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('rotatePdf.batch.statusPreparing'));

    const finished: PdfOutputFile[] = [];
    let failedCount = 0;

    const { aborted } = await runSequentialBatch(
      snapshot,
      async (item, idx) => {
        if (controller.signal.aborted) return;
        const pageCount = item.pageCount ?? 0;
        const specs = buildRotateAllSpecs(pageCount, angle);
        setStatusMessage(
          t('rotatePdf.batch.statusRotatingFile')
            .replace('{done}', String(idx + 1))
            .replace('{total}', String(snapshot.length))
            .replace('{name}', item.file.name)
        );
        try {
          const output = await applyPdfPageEdits(
            item.file,
            specs,
            outputNames[idx],
            (pct) => {
              if (controller.signal.aborted) return;
              const base = (idx / snapshot.length) * 90;
              const share = (pct / 100) * (90 / snapshot.length);
              setProgress(Math.round(base + share));
            },
            item.password
          );
          if (controller.signal.aborted) return;
          finished.push(output);
          setItems((prev) =>
            prev.map((row) =>
              row.id === item.id ? { ...row, result: output, error: null } : row
            )
          );
        } catch (err) {
          if (controller.signal.aborted) return;
          failedCount += 1;
          const message = getFriendlyErrorMessage(err, locale);
          setItems((prev) =>
            prev.map((row) =>
              row.id === item.id ? { ...row, result: null, error: message } : row
            )
          );
        }
      },
      { signal: controller.signal }
    );

    if (aborted || controller.signal.aborted) {
      setStatus('idle');
      setProgress(0);
      setStatusMessage(t('rotatePdf.batch.statusCancelled'));
      if (abortRef.current === controller) abortRef.current = null;
      return;
    }

    setResults(finished);

    if (finished.length > 1) {
      try {
        const archive = await createZipBlob(
          finished.map((res) => ({ name: res.name, blob: res.blob })),
          (pct, msg) => {
            setProgress(pct);
            setStatusMessage(msg);
          }
        );
        if (!controller.signal.aborted) {
          setZipBlob(archive);
        }
      } catch {
        if (!controller.signal.aborted) {
          setZipBlob(null);
        }
      }
    }

    if (abortRef.current === controller) abortRef.current = null;

    if (finished.length === 0 && failedCount > 0) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(
        t('rotatePdf.batch.errorSummary').replace('{failed}', String(failedCount))
      );
      return;
    }

    setProgress(100);
    setStatusMessage(
      failedCount > 0
        ? `${t('rotatePdf.batch.statusDone').replace('{count}', String(finished.length))} ${t(
            'rotatePdf.batch.errorSummary'
          ).replace('{failed}', String(failedCount))}`
        : t('rotatePdf.batch.statusDone').replace('{count}', String(finished.length))
    );
    setStatus('success');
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
    setAngle(90);
    setDownloadMode('zip');
    clearResult();
  };

  return {
    items,
    angle,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    results,
    zipBlob,
    isProcessing,
    canRotate,
    loadItemMeta,
    handleFilesChange,
    handleRemoveItem,
    handleAngleChange,
    handleRotateBatch,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
