import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import {
  checkPdfIsEncrypted,
  dedupeUnlockedPdfNames,
  unlockPdfBatch,
  unlockPdfWithQpdf,
  type UnlockPdfResult,
} from '../../../services/unlockPdfService';
import { createZipBlob } from '../../../services/zipService';
import type { UnlockPdfQueueItem } from './UnlockPdfFileList';
import {
  applyUnlockBatchOutcomes,
  collectReadyUnlockResults,
  createUnlockQueueItem,
} from './unlockPdfQueue';

export function useUnlockPdfState() {
  const { t } = useI18n();
  const [items, setItems] = useState<UnlockPdfQueueItem[]>([]);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [outputFilename, setOutputFilename] = useState('');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [results, setResults] = useState<UnlockPdfResult[]>([]);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);

  const idCounter = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);
  const itemsRef = useRef<UnlockPdfQueueItem[]>([]);
  itemsRef.current = items;

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      cancelDownloadsRef.current?.();
      cancelDownloadsRef.current = null;
    };
  }, []);

  const clearPasswordsFromMemory = () => {
    setPassword('');
    setShowPassword(false);
  };

  const clearResults = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResults([]);
    setZipBlob(null);
    setItems((prev) =>
      prev.map((item) =>
        item.result || item.itemError || item.passwordError
          ? { ...item, result: null, itemError: null, passwordError: null }
          : item
      )
    );
  };

  const inspectQueuedItem = (id: string, pdfFile: File) => {
    void checkPdfIsEncrypted(pdfFile)
      .then((info) => {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  encryptedState: info.encrypted ? 'yes' : 'no',
                  pageCount: typeof info.pageCount === 'number' ? info.pageCount : null,
                  metaError: null,
                }
              : item
          )
        );
      })
      .catch((err) => {
        const msg = getFriendlyErrorMessage(err);
        setItems((prev) =>
          prev.map((item) => (item.id === id ? { ...item, encryptedState: 'error', metaError: msg } : item))
        );
      });
  };

  const syncSingleFilename = (list: readonly UnlockPdfQueueItem[]) => {
    if (list.length === 1) {
      const base = getBaseName(list[0].file.name, { extension: '.pdf', fallback: 'document' });
      setOutputFilename(`${base}-unlocked`);
    } else {
      setOutputFilename('');
    }
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const existing = new Set(items.map((item) => item.file));
    const added = nextFiles.filter((file) => !existing.has(file));
    if (added.length === 0) return;

    abortRef.current?.abort();
    clearResults();

    const newItems = added.map((file) => {
      idCounter.current += 1;
      return createUnlockQueueItem(`unlock-pdf-${idCounter.current}`, file);
    });

    const nextList = [...items, ...newItems];
    syncSingleFilename(nextList);
    setItems(nextList);
    for (const item of newItems) {
      inspectQueuedItem(item.id, item.file);
    }
  };

  const handleRemoveItem = (id: string) => {
    if (status === 'processing') return;
    clearResults();
    setItems((prev) => {
      const remaining = prev.filter((item) => item.id !== id);
      syncSingleFilename(remaining);
      return remaining;
    });
  };

  const toggleIndividualPrompt = (id: string) => {
    if (status === 'processing') return;
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, needsIndividualPassword: !item.needsIndividualPassword, passwordError: null }
          : item
      )
    );
  };

  const finalizeResultsState = async (
    nextItems: readonly UnlockPdfQueueItem[],
    controller: AbortController
  ) => {
    const readyResults = collectReadyUnlockResults(nextItems);
    setResults(readyResults);
    if (readyResults.length === 0) {
      setZipBlob(null);
      return;
    }

    let nextZip: Blob | null = null;
    if (readyResults.length > 1) {
      nextZip = await createZipBlob(
        readyResults.map((res) => ({ name: res.name, blob: res.blob })),
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );
      if (controller.signal.aborted) {
        clearResults();
        return;
      }
    }
    setZipBlob(nextZip);
    setProgress(100);

    const remainingPrompts = nextItems.filter(
      (item) => item.needsIndividualPassword && !item.result && !item.metaError
    ).length;

    if (remainingPrompts > 0) {
      setStatusMessage(
        t('unlockPdf.statusPartialReady')
          .replace('{done}', String(readyResults.length))
          .replace('{total}', String(nextItems.length))
      );
    } else if (readyResults.length === 1) {
      setStatusMessage(t('unlockPdf.statusSingleReady'));
    } else {
      setStatusMessage(
        t('unlockPdf.statusBatchReady').replace('{count}', String(readyResults.length))
      );
    }
    setStatus('success');
  };

  const unlockSingleItem = async (id: string, pdfFile: File, itemPassword: string) => {
    if (status === 'processing') return;

    const currentSnapshot = itemsRef.current;
    const itemIndex = currentSnapshot.findIndex((item) => item.id === id);
    if (itemIndex === -1) return;

    const dedupedNames = dedupeUnlockedPdfNames(currentSnapshot.map((i) => i.file.name));
    const targetName =
      currentSnapshot.length === 1 && outputFilename.trim()
        ? outputFilename
        : dedupedNames[itemIndex];

    const controller = new AbortController();
    abortRef.current?.abort();
    abortRef.current = controller;

    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, individualUnlocking: true, passwordError: null, itemError: null }
          : item
      )
    );

    try {
      const output = await unlockPdfWithQpdf(pdfFile, itemPassword, {
        outputFilename: targetName,
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;

      const updatedItems = itemsRef.current.map((item) =>
        item.id === id
          ? {
              ...item,
              individualUnlocking: false,
              needsIndividualPassword: false,
              passwordError: null,
              itemError: null,
              result: output,
              pageCount: output.pageCount > 0 ? output.pageCount : item.pageCount,
            }
          : item
      );
      setItems(updatedItems);
      await finalizeResultsState(updatedItems, controller);
    } catch (err) {
      if (controller.signal.aborted) return;
      const friendly = getFriendlyErrorMessage(err);
      setItems((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                individualUnlocking: false,
                needsIndividualPassword: true,
                passwordError: friendly,
              }
            : item
        )
      );
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
    }
  };

  const isProcessing = status === 'processing';
  const pendingItems = items.filter((item) => !item.result && !item.metaError);
  const canUnlock =
    !isProcessing &&
    items.length > 0 &&
    items.every((item) => item.encryptedState !== 'checking' && !item.individualUnlocking) &&
    pendingItems.length > 0;

  const handleUnlock = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!canUnlock) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const currentPassword = password;
    const snapshot = items;

    clearResults();
    setStatus('processing');
    setProgress(5);
    setStatusMessage(t('unlockPdf.statusPreparing'));

    try {
      const outcomes = await unlockPdfBatch(
        snapshot.map((item) => ({ file: item.file })),
        currentPassword,
        {
          outputFilename: snapshot.length === 1 ? outputFilename : undefined,
          signal: controller.signal,
        },
        (pct, msg) => {
          setProgress(snapshot.length > 1 ? Math.round(pct * 0.9) : pct);
          setStatusMessage(msg);
        }
      );

      clearPasswordsFromMemory();
      if (controller.signal.aborted) {
        clearResults();
        return;
      }

      const nextItems = applyUnlockBatchOutcomes(snapshot, outcomes);
      setItems(nextItems);

      const successfulCount = outcomes.filter((o) => o.status === 'unlocked').length;
      if (successfulCount === 0) {
        const singleErr =
          outcomes.find((o) => o.status !== 'unlocked')?.error ?? t('unlockPdf.batchNoneUnlocked');
        setResults([]);
        setZipBlob(null);
        setStatus('error');
        setProgress(0);
        setStatusMessage(snapshot.length === 1 ? singleErr : t('unlockPdf.batchNoneUnlocked'));
        return;
      }

      await finalizeResultsState(nextItems, controller);
    } catch (err) {
      if (controller.signal.aborted) {
        clearResults();
        return;
      }
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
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
    clearPasswordsFromMemory();
    setItems([]);
    setOutputFilename('');
    setDownloadMode('zip');
    clearResults();
  };

  return {
    items,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    outputFilename,
    setOutputFilename,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    results,
    zipBlob,
    isProcessing,
    canUnlock,
    pendingCount: pendingItems.length,
    clearResults,
    toggleIndividualPrompt,
    unlockSingleItem,
    handleFilesChange,
    handleRemoveItem,
    handleUnlock,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
