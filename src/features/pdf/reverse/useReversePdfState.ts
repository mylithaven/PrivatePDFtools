import { useEffect, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import {
  renderPdfFirstPageThumbnail,
  renderPdfPageThumbnails,
  reversePdfBatch,
  type PdfOutputFile,
  type PdfPageThumbnail,
} from '../../../services/pdfService';
import { createZipBlob } from '../../../services/zipService';
import type { ReversePdfQueueItem } from './ReversePdfFileList';

export function useReversePdfState() {
  const { t, locale } = useI18n();
  const [items, setItems] = useState<ReversePdfQueueItem[]>([]);
  const [reversed, setReversed] = useState(true);
  const [outputFilename, setOutputFilename] = useState('');
  const [singleThumbnails, setSingleThumbnails] = useState<PdfPageThumbnail[]>([]);
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [results, setResults] = useState<PdfOutputFile[]>([]);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);

  const idCounter = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const thumbAbortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      thumbAbortRef.current?.abort();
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

  const loadSinglePageGrid = (file: File, password?: string) => {
    thumbAbortRef.current?.abort();
    const controller = new AbortController();
    thumbAbortRef.current = controller;

    void renderPdfPageThumbnails(file, {
      targetWidth: 220,
      signal: controller.signal,
      password,
    })
      .then((rendered) => {
        if (!controller.signal.aborted) {
          setSingleThumbnails(rendered);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setSingleThumbnails([]);
        }
      });
  };

  const loadItemMeta = (
    id: string,
    pdfFile: File,
    password?: string,
    loadFullGrid = false
  ) => {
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
        if (loadFullGrid) {
          loadSinglePageGrid(pdfFile, password);
        }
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

  const syncSingleState = (list: readonly ReversePdfQueueItem[]) => {
    if (list.length === 1) {
      const base = getBaseName(list[0].file.name, { extension: '.pdf', fallback: 'document' });
      setOutputFilename(`${base}-reversed`);
      const single = list[0];
      if (!single.needsPassword && !single.metaError && !single.metaLoading) {
        loadSinglePageGrid(single.file, single.password);
      }
    } else {
      thumbAbortRef.current?.abort();
      setSingleThumbnails([]);
      setOutputFilename('');
    }
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const existing = new Set(items.map((item) => item.file));
    const added = nextFiles.filter((file) => !existing.has(file));
    if (added.length === 0) return;

    abortRef.current?.abort();
    clearResult();

    const newItems: ReversePdfQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `reverse-pdf-${idCounter.current}`,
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

    const nextList = [...items, ...newItems];
    syncSingleState(nextList);
    setItems(nextList);

    const loadGrid = nextList.length === 1;
    for (const item of newItems) {
      loadItemMeta(item.id, item.file, undefined, loadGrid);
    }
  };

  const handleRemoveItem = (id: string) => {
    if (status === 'processing') return;
    clearResult();
    setItems((prev) => {
      const remaining = prev.filter((item) => item.id !== id);
      syncSingleState(remaining);
      return remaining;
    });
  };

  const allItemsReady =
    items.length > 0 &&
    items.every(
      (item) =>
        item.pageCount !== null && !item.metaLoading && !item.metaError && !item.needsPassword
    );
  const isProcessing = status === 'processing';
  const canSave = allItemsReady && !isProcessing;

  const handleReverse = async () => {
    if (!canSave) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const snapshot = items;
    clearResult();
    setStatus('processing');
    setProgress(4);
    setStatusMessage(t('reversePdf.statusPreparing'));

    try {
      const batch = await reversePdfBatch(
        snapshot.map((item) => ({ file: item.file, password: item.password })),
        {
          reversed: snapshot.length === 1 ? reversed : true,
          outputFilename: snapshot.length === 1 ? outputFilename : undefined,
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
          result: batch.files[idx] ?? null,
        }))
      );
      setResults(batch.files);

      if (batch.files.length > 1) {
        const archive = await createZipBlob(
          batch.files.map((res) => ({ name: res.name, blob: res.blob })),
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
        batch.files.length === 1
          ? t('reversePdf.statusSingleReady')
          : t('reversePdf.statusBatchReady').replace('{count}', String(batch.files.length))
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
    thumbAbortRef.current?.abort();
    setItems([]);
    setReversed(true);
    setOutputFilename('');
    setSingleThumbnails([]);
    setDownloadMode('zip');
    clearResult();
  };

  return {
    items,
    reversed,
    setReversed,
    outputFilename,
    setOutputFilename,
    singleThumbnails,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    results,
    zipBlob,
    isProcessing,
    canSave,
    clearResult,
    loadItemMeta,
    handleFilesChange,
    handleRemoveItem,
    handleReverse,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
