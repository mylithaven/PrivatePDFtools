import { useRef, useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import { downloadBlob } from '../../../lib/download';
import {
  compressPdfBatch,
  renderPdfFirstPageThumbnail,
  type CompressPdfBatchResult,
} from '../../../services/pdfService';
import { parseTargetSizeBytes } from '../../../services/pdf/compressTarget';
import { createZipBlob } from '../../../services/zipService';
import type { CompressPdfItem } from './CompressPdfFileList';
import type { CompressPdfDownloadMode, CompressPdfMode } from './CompressPdfSettings';

export function useCompressPdf() {
  const { t } = useI18n();
  const [items, setItems] = useState<CompressPdfItem[]>([]);
  const [mode, setMode] = useState<CompressPdfMode>('quality');
  const [dpi, setDpi] = useState(120);
  const [quality, setQuality] = useState(65);
  const [targetValue, setTargetValue] = useState('500');
  const [targetUnit, setTargetUnit] = useState<'kb' | 'mb'>('kb');
  const [downloadMode, setDownloadMode] = useState<CompressPdfDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [batchResult, setBatchResult] = useState<CompressPdfBatchResult | null>(null);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);

  const idCounter = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const isProcessing = status === 'processing';

  const clearResults = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setBatchResult(null);
    setZipBlob(null);
    setItems((prev) => prev.map((item) => (item.result ? { ...item, result: null } : item)));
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
      })
      .catch((err) => {
        const message = getFriendlyErrorMessage(err);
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
    clearResults();

    const newItems: CompressPdfItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `cmp-pdf-${idCounter.current}`,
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
    if (isProcessing) return;
    clearResults();
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const targetSizeBytes =
    mode === 'target' ? parseTargetSizeBytes(targetValue, targetUnit) : undefined;
  const hasInvalidTarget = mode === 'target' && targetSizeBytes === undefined;
  const allItemsReady =
    items.length > 0 &&
    items.every(
      (item) =>
        item.pageCount !== null && !item.metaLoading && !item.metaError && !item.needsPassword
    );
  const canCompress = allItemsReady && !isProcessing && !hasInvalidTarget;

  const handleCompress = async () => {
    if (!canCompress) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResults();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('compressPdf.statusPreparing'));

    try {
      const hasMultiple = items.length > 1;
      const batch = await compressPdfBatch(
        items.map((item) => ({ file: item.file, password: item.password })),
        {
          dpi,
          quality: quality / 100,
          targetSizeBytes,
          signal: controller.signal,
        },
        (pct, msg) => {
          setProgress(hasMultiple ? Math.round(pct * 0.9) : pct);
          setStatusMessage(msg);
        }
      );

      if (controller.signal.aborted) {
        setStatus('idle');
        setProgress(0);
        setStatusMessage('');
        return;
      }

      setItems((prev) =>
        prev.map((item, idx) => ({
          ...item,
          result: batch.results[idx] ?? null,
        }))
      );
      setBatchResult(batch);

      if (batch.results.length > 1) {
        const archive = await createZipBlob(
          batch.results.map((r) => ({ name: r.name, blob: r.blob })),
          (pct, msg) => {
            setProgress(pct);
            setStatusMessage(msg);
          }
        );
        if (controller.signal.aborted) return;
        setZipBlob(archive);
        setProgress(100);
        setStatusMessage(
          downloadMode === 'zip'
            ? `${t('compressPdf.statusZipReadyPrefix')} ${batch.results.length} ${t('compressPdf.statusZipReadySuffix')}`
            : `${t('compressPdf.statusMultiReadyPrefix')} ${batch.results.length} ${t('compressPdf.statusMultiReadySuffix')}`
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
    if (!batchResult) return;
    batchResult.results.forEach((item, index) => {
      window.setTimeout(() => {
        downloadBlob(item.blob, item.name);
      }, index * 180);
    });
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setItems([]);
    setMode('quality');
    setDpi(120);
    setQuality(65);
    setTargetValue('500');
    setTargetUnit('kb');
    setDownloadMode('zip');
    clearResults();
  };

  return {
    items,
    mode,
    setMode,
    dpi,
    setDpi,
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
    batchResult,
    zipBlob,
    isProcessing,
    canCompress,
    clearResults,
    loadItemMeta,
    handleFilesChange,
    handleRemoveItem,
    handleCompress,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
