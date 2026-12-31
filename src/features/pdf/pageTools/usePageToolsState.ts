import { useEffect, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import {
  applyPdfPageTools,
  renderPdfFirstPageThumbnail,
  type BlankPagePlacement,
  type BlankPageSizeOption,
  type PdfOutputFile,
  type StandardPdfPageSize,
} from '../../../services/pdfService';
import type { PageToolsQueueItem } from './PageToolsQueueList';
import { runPageToolsBatchResize } from './pageToolsBatchRunner';
import { computePageToolsValidation } from './pageToolsValidation';

export function usePageToolsState() {
  const { t, locale } = useI18n();
  const [items, setItems] = useState<PageToolsQueueItem[]>([]);
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  // Insert blank pages state (single-PDF mode only)
  const [insertEnabled, setInsertEnabled] = useState(true);
  const [placement, setPlacement] = useState<BlankPagePlacement>('end');
  const [targetPage, setTargetPage] = useState('1');
  const [blankCount, setBlankCount] = useState('1');
  const [blankSize, setBlankSize] = useState<BlankPageSizeOption>('match');

  // Resize pages state (single or batch)
  const [resizeEnabled, setResizeEnabled] = useState(false);
  const [resizeTarget, setResizeTarget] = useState<StandardPdfPageSize>('a4');
  const [keepOrientation, setKeepOrientation] = useState(true);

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

  const isBatchMode = items.length > 1;
  const singleItem = items.length === 1 ? items[0] : null;
  const files = items.map((item) => item.file);
  const isProcessing = status === 'processing';
  const effectiveResizeEnabled = isBatchMode ? true : resizeEnabled;
  const effectiveInsertEnabled = isBatchMode ? false : insertEnabled;

  const clearResult = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResults([]);
    setZipBlob(null);
    setItems((prev) =>
      prev.map((item) =>
        item.result || item.processError ? { ...item, result: null, processError: null } : item
      )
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
        if (items.length <= 1) {
          setTargetPage('1');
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

    const newItems: PageToolsQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `page-tools-${idCounter.current}`,
        file,
        pageCount: null,
        thumbnailUrl: null,
        metaLoading: true,
        metaError: null,
        needsPassword: false,
        passwordError: null,
        result: null,
        processError: null,
      };
    });

    const nextList = [...items, ...newItems];
    setItems(nextList);

    if (nextList.length > 1) {
      setResizeEnabled(true);
    } else if (nextList.length === 1) {
      setTargetPage('1');
    }

    for (const item of newItems) {
      loadItemMeta(item.id, item.file);
    }
  };

  const handleRemoveItem = (id: string) => {
    if (isProcessing) return;
    clearResult();
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const allBatchItemsReady =
    items.length > 0 &&
    items.every(
      (item) =>
        item.pageCount !== null && !item.metaLoading && !item.metaError && !item.needsPassword
    );

  const singleValidation = computePageToolsValidation({
    hasFile: Boolean(singleItem),
    pageCount: singleItem?.pageCount ?? null,
    hasMetaError: Boolean(singleItem?.metaError || singleItem?.needsPassword),
    isProcessing,
    insertEnabled: effectiveInsertEnabled,
    resizeEnabled: effectiveResizeEnabled,
    placement,
    targetPage,
    blankCount,
  });

  const canApply = isBatchMode ? allBatchItemsReady && !isProcessing : singleValidation.canApply;

  const handleApply = async () => {
    if (!canApply) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const snapshot = items;
    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('pageTools.statusPreparing'));

    try {
      if (snapshot.length === 1) {
        const target = snapshot[0];
        const output = await applyPdfPageTools(
          target.file,
          {
            insertBlank: {
              enabled: effectiveInsertEnabled,
              placement,
              pageNumber: singleValidation.parsedPageNum,
              count: singleValidation.parsedCount,
              pageSize: blankSize,
            },
            resizePages: {
              enabled: effectiveResizeEnabled,
              targetSize: resizeTarget,
              keepOrientation,
            },
            password: target.password,
          },
          (pct, msg) => {
            if (!controller.signal.aborted) {
              setProgress(pct);
              setStatusMessage(msg);
            }
          }
        );

        if (controller.signal.aborted) {
          clearResult();
          return;
        }

        setItems((prev) =>
          prev.map((item) => (item.id === target.id ? { ...item, result: output } : item))
        );
        setResults([output]);
        setProgress(100);
        setStatusMessage(
          t(output.pageCount === 1 ? 'pageTools.statusSavedOne' : 'pageTools.statusSavedMany').replace(
            '{count}',
            String(output.pageCount)
          )
        );
        setStatus('success');
        return;
      }

      const batch = await runPageToolsBatchResize({
        items: snapshot,
        resizeTarget,
        keepOrientation,
        locale,
        signal: controller.signal,
        onItemUpdate: (id, patch) => {
          setItems((prev) => prev.map((curr) => (curr.id === id ? { ...curr, ...patch } : curr)));
        },
        onProgress: (pct, msg) => {
          if (!controller.signal.aborted) {
            setProgress(pct);
            setStatusMessage(msg);
          }
        },
        formatFileProgressMessage: (done, total, name) =>
          t('pageTools.statusBatchFile')
            .replace('{done}', String(done))
            .replace('{total}', String(total))
            .replace('{name}', name),
      });

      if (batch.aborted || controller.signal.aborted) {
        clearResult();
        return;
      }

      if (batch.succeeded.length === 0) {
        setStatus('error');
        setProgress(0);
        setStatusMessage(t('pageTools.errorAllFailed'));
        return;
      }

      setResults(batch.succeeded);
      setZipBlob(batch.zipBlob);
      setProgress(100);
      setStatusMessage(
        batch.succeeded.length === snapshot.length
          ? t('pageTools.statusBatchReady').replace('{count}', String(batch.succeeded.length))
          : t('pageTools.statusPartialReady')
              .replace('{succeeded}', String(batch.succeeded.length))
              .replace('{total}', String(snapshot.length))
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
    setDownloadMode('zip');
    setInsertEnabled(true);
    setPlacement('end');
    setTargetPage('1');
    setBlankCount('1');
    setBlankSize('match');
    setResizeEnabled(false);
    setResizeTarget('a4');
    setKeepOrientation(true);
    clearResult();
  };

  return {
    items,
    files,
    isBatchMode,
    singleItem,
    downloadMode,
    setDownloadMode,
    insertEnabled: effectiveInsertEnabled,
    setInsertEnabled,
    placement,
    setPlacement,
    targetPage,
    setTargetPage,
    blankCount,
    setBlankCount,
    blankSize,
    setBlankSize,
    resizeEnabled: effectiveResizeEnabled,
    setResizeEnabled,
    resizeTarget,
    setResizeTarget,
    keepOrientation,
    setKeepOrientation,
    status,
    progress,
    statusMessage,
    results,
    zipBlob,
    isProcessing,
    isBlankCountValid: singleValidation.isBlankCountValid,
    isTargetPageValid: singleValidation.isTargetPageValid,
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
