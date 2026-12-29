import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import {
  lockPdfBatch,
  verifyPdfCurrentPasswordWithQpdf,
  type LockPdfBatchOutcome,
  type LockPdfResult,
  type PdfModifyPermission,
  type PdfPrintPermission,
} from '../../../services/lockPdfService';
import { checkPdfIsEncrypted } from '../../../services/unlockPdfService';
import { createZipBlob } from '../../../services/zipService';
import type { LockPdfQueueItem } from './LockPdfFileList';

export function useLockPdfState() {
  const { t } = useI18n();
  const [items, setItems] = useState<LockPdfQueueItem[]>([]);
  const [openPassword, setOpenPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [ownerPassword, setOwnerPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [printPermission, setPrintPermission] = useState<PdfPrintPermission>('full');
  const [allowExtract, setAllowExtract] = useState(true);
  const [modifyPermission, setModifyPermission] = useState<PdfModifyPermission>('all');
  const [outputFilename, setOutputFilename] = useState('');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [results, setResults] = useState<LockPdfResult[]>([]);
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

  const clearResults = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResults([]);
    setZipBlob(null);
    setItems((prev) =>
      prev.map((item) => (item.result || item.itemError ? { ...item, result: null, itemError: null } : item))
    );
  };

  const clearPasswordsFromMemory = () => {
    setOpenPassword('');
    setConfirmPassword('');
    setOwnerPassword('');
    setShowPasswords(false);
    setItems((prev) =>
      prev.map((item) => (item.currentPassword !== undefined ? { ...item, currentPassword: undefined } : item))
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
                  needsCurrentPassword: info.encrypted,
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

  const verifyCurrentPassword = (id: string, pdfFile: File, password: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, verifyingPassword: true, passwordError: null } : item))
    );

    void verifyPdfCurrentPasswordWithQpdf(pdfFile, password)
      .then((info) => {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  verifyingPassword: false,
                  needsCurrentPassword: false,
                  passwordError: null,
                  currentPassword: password,
                  pageCount: info.pageCount > 0 ? info.pageCount : item.pageCount,
                }
              : item
          )
        );
      })
      .catch((err) => {
        const msg = getFriendlyErrorMessage(err);
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  verifyingPassword: false,
                  needsCurrentPassword: true,
                  passwordError: msg,
                  currentPassword: undefined,
                }
              : item
          )
        );
      });
  };

  const syncSingleFilename = (list: readonly LockPdfQueueItem[]) => {
    if (list.length === 1) {
      const base = getBaseName(list[0].file.name, { extension: '.pdf', fallback: 'document' });
      setOutputFilename(`${base}-locked`);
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

    const newItems: LockPdfQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `lock-pdf-${idCounter.current}`,
        file,
        encryptedState: 'checking',
        pageCount: null,
        metaError: null,
        needsCurrentPassword: false,
        verifyingPassword: false,
        passwordError: null,
        result: null,
        itemError: null,
      };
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

  const isProcessing = status === 'processing';
  const passwordMismatch =
    openPassword.length > 0 && confirmPassword.length > 0 && openPassword !== confirmPassword;
  const hasAnyPassword = openPassword.length > 0 || ownerPassword.length > 0;
  const missingConfirm = openPassword.length > 0 && confirmPassword.length === 0;
  const allItemsReady =
    items.length > 0 &&
    items.every(
      (item) =>
        item.encryptedState !== 'checking' &&
        !item.metaError &&
        !item.needsCurrentPassword &&
        !item.verifyingPassword
    );
  const canLock =
    allItemsReady && hasAnyPassword && !passwordMismatch && !missingConfirm && !isProcessing;

  const handleLock = async (e?: FormEvent) => {
    e?.preventDefault();
    if (items.length === 0 || isProcessing) return;

    if (!hasAnyPassword) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(t('lockPdf.errNeedPassword'));
      return;
    }
    if (openPassword.length > 0 && openPassword !== confirmPassword) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(t('lockPdf.errMismatchSubmit'));
      return;
    }
    if (!allItemsReady) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const nextOpen = openPassword;
    const nextOwner = ownerPassword;
    const snapshot = items;

    clearResults();
    setStatus('processing');
    setProgress(4);
    setStatusMessage(t('lockPdf.statusPreparing'));

    try {
      const outcomes = await lockPdfBatch(
        snapshot.map((item) => ({ file: item.file, currentPassword: item.currentPassword })),
        {
          openPassword: nextOpen,
          ownerPassword: nextOwner,
          print: printPermission,
          allowExtract,
          modify: modifyPermission,
          outputFilename: snapshot.length === 1 ? outputFilename : undefined,
          signal: controller.signal,
        },
        (pct, msg) => {
          setProgress(snapshot.length > 1 ? Math.round(pct * 0.9) : pct);
          setStatusMessage(msg);
        }
      );

      if (controller.signal.aborted) {
        clearResults();
        return;
      }

      const successful = outcomes
        .filter((o): o is Extract<LockPdfBatchOutcome, { status: 'locked' }> => o.status === 'locked')
        .map((o) => o.result);

      setItems((prev) =>
        prev.map((item, idx) => {
          const outcome = outcomes[idx];
          if (!outcome) return item;
          if (outcome.status === 'locked') {
            return { ...item, result: outcome.result, itemError: null, currentPassword: undefined };
          }
          if (outcome.status === 'wrong-password') {
            return {
              ...item,
              result: null,
              needsCurrentPassword: true,
              passwordError: outcome.error,
              currentPassword: undefined,
            };
          }
          return { ...item, result: null, itemError: outcome.error };
        })
      );

      setResults(successful);

      if (successful.length === 0) {
        const firstError =
          outcomes.find((o) => o.status !== 'locked')?.error ?? t('lockPdf.batchNoneLocked');
        setStatus('error');
        setProgress(0);
        setStatusMessage(snapshot.length === 1 ? firstError : t('lockPdf.batchNoneLocked'));
        return;
      }

      clearPasswordsFromMemory();

      if (successful.length > 1) {
        const archive = await createZipBlob(
          successful.map((res) => ({ name: res.name, blob: res.blob })),
          (pct, msg) => {
            setProgress(pct);
            setStatusMessage(msg);
          }
        );
        if (controller.signal.aborted) {
          clearResults();
          return;
        }
        setZipBlob(archive);
      }

      setProgress(100);
      setStatusMessage(
        successful.length === 1
          ? t('lockPdf.statusSingleReady')
          : t('lockPdf.statusBatchReady').replace('{count}', String(successful.length))
      );
      setStatus('success');
    } catch (err) {
      if (controller.signal.aborted) {
        clearResults();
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
    setPrintPermission('full');
    setAllowExtract(true);
    setModifyPermission('all');
    setOutputFilename('');
    setDownloadMode('zip');
    clearResults();
  };

  return {
    items,
    openPassword,
    setOpenPassword,
    confirmPassword,
    setConfirmPassword,
    ownerPassword,
    setOwnerPassword,
    showPasswords,
    setShowPasswords,
    printPermission,
    setPrintPermission,
    allowExtract,
    setAllowExtract,
    modifyPermission,
    setModifyPermission,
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
    passwordMismatch,
    canLock,
    clearResults,
    verifyCurrentPassword,
    handleFilesChange,
    handleRemoveItem,
    handleLock,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
