import { useEffect, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import {
  clearPdfMetadataBatch,
  readPdfMetadata,
  type ClearableMetadataField,
  type PdfMetadataInfo,
  type PdfOutputFile,
} from '../../../services/pdfService';
import { createZipBlob } from '../../../services/zipService';
import { METADATA_FIELDS } from './MetadataFieldsPanel';
import type { MetadataPdfQueueItem } from './MetadataFileList';

export function usePdfMetadataState() {
  const { t, locale } = useI18n();
  const [items, setItems] = useState<MetadataPdfQueueItem[]>([]);
  const [selectedFields, setSelectedFields] = useState<Set<ClearableMetadataField>>(new Set());
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [results, setResults] = useState<PdfOutputFile[]>([]);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);

  const idCounter = useRef(0);
  const userTouchedSelection = useRef(false);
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

  const loadItemMetadata = (id: string, target: File, password?: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, metaLoading: true, metaError: null, passwordError: null }
          : item
      )
    );

    void readPdfMetadata(target, password)
      .then((info) => {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  metadata: info,
                  metaLoading: false,
                  metaError: null,
                  needsPassword: false,
                  passwordError: null,
                  password,
                }
              : item
          )
        );

        const populated = METADATA_FIELDS.filter((f) => Boolean(info[f.id])).map((f) => f.id);
        if (!userTouchedSelection.current && populated.length > 0) {
          setSelectedFields((prev) => {
            const next = new Set(prev);
            for (const field of populated) next.add(field);
            return next;
          });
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

  const handleFilesChange = (nextFiles: File[]) => {
    const existing = new Set(items.map((item) => item.file));
    const added = nextFiles.filter((file) => !existing.has(file));
    if (added.length === 0) return;

    abortRef.current?.abort();
    clearResult();

    const newItems: MetadataPdfQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `metadata-pdf-${idCounter.current}`,
        file,
        metadata: null,
        metaLoading: true,
        metaError: null,
        needsPassword: false,
        passwordError: null,
        result: null,
      };
    });

    setItems((prev) => [...prev, ...newItems]);
    for (const item of newItems) {
      loadItemMetadata(item.id, item.file);
    }
  };

  const handleRemoveItem = (id: string) => {
    if (status === 'processing') return;
    clearResult();
    setItems((prev) => {
      const remaining = prev.filter((item) => item.id !== id);
      if (remaining.length === 0) {
        userTouchedSelection.current = false;
        setSelectedFields(new Set());
      }
      return remaining;
    });
  };

  const toggleField = (field: ClearableMetadataField) => {
    clearResult();
    userTouchedSelection.current = true;
    setSelectedFields((prev) => {
      const next = new Set(prev);
      if (next.has(field)) {
        next.delete(field);
      } else {
        next.add(field);
      }
      return next;
    });
  };

  const selectAllFields = () => {
    clearResult();
    userTouchedSelection.current = true;
    setSelectedFields(new Set(METADATA_FIELDS.map((f) => f.id)));
  };

  const clearSelection = () => {
    clearResult();
    userTouchedSelection.current = true;
    setSelectedFields(new Set());
  };

  const readyMetas: PdfMetadataInfo[] = items
    .map((item) => item.metadata)
    .filter((meta): meta is PdfMetadataInfo => meta !== null);

  const allItemsReady =
    items.length > 0 &&
    items.every(
      (item) =>
        item.metadata !== null && !item.metaLoading && !item.metaError && !item.needsPassword
    );
  const isProcessing = status === 'processing';
  const canClear = allItemsReady && selectedFields.size > 0 && !isProcessing;

  const handleClear = async () => {
    if (!canClear) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const snapshot = items;
    clearResult();
    setStatus('processing');
    setProgress(5);
    setStatusMessage(t('pdfMetadata.statusPreparing'));

    try {
      const batch = await clearPdfMetadataBatch(
        snapshot.map((item) => ({ file: item.file, password: item.password })),
        Array.from(selectedFields),
        { signal: controller.signal },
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
          ? t('pdfMetadata.statusSingleReady')
          : t('pdfMetadata.statusBatchReady').replace('{count}', String(batch.length))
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
    userTouchedSelection.current = false;
    setItems([]);
    setSelectedFields(new Set());
    setDownloadMode('zip');
    clearResult();
  };

  return {
    items,
    readyMetas,
    selectedFields,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    results,
    zipBlob,
    isProcessing,
    canClear,
    loadItemMetadata,
    handleFilesChange,
    handleRemoveItem,
    toggleField,
    selectAllFields,
    clearSelection,
    handleClear,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
