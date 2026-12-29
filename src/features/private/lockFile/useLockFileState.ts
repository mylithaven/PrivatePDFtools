import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { downloadFilesSequentially, type DownloadableFileItem } from '../../../lib/download';
import {
  buildLockedFileName,
  generateStrongFilePassword,
  peekIsLockedFile,
} from '../../../services/lockFileService';
import { createZipBlob } from '../../../services/zipService';
import { appendUniqueFiles } from '../../convert/batchConversionHelpers';
import type { LockFileMode } from '../LockFileFields';
import {
  detectQueueMode,
  LARGE_LOCK_FILE_BYTES,
  type LockFileQueueItem,
} from './lockFileBatchHelpers';
import { runLockFileBatch } from './runLockFileBatch';

export function useLockFileState() {
  const { locale, t } = useI18n();
  const [mode, setMode] = useState<LockFileMode>('lock');
  const [items, setItems] = useState<LockFileQueueItem[]>([]);
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  // Passphrase is kept strictly in React memory — never stored, logged, or put in errors (PRIV-5, PRIV-8).
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordCopied, setPasswordCopied] = useState(false);
  const [outputFilename, setOutputFilename] = useState('');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);

  const idCounter = useRef(0);
  const inspectSessionRef = useRef(0);
  const batchAbortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  const isProcessing = status === 'processing';
  const hasMixedFiles = useMemo(() => {
    const known = items.map((i) => i.detectedLocked).filter((v): v is boolean => v !== null);
    return known.includes(true) && known.includes(false);
  }, [items]);
  const readyItems = useMemo(
    () => items.filter((i) => i.file.size <= LARGE_LOCK_FILE_BYTES || i.confirmedLarge),
    [items]
  );

  const passwordMismatch =
    mode === 'lock' &&
    password.length > 0 &&
    confirmPassword.length > 0 &&
    password !== confirmPassword;
  const missingConfirm =
    mode === 'lock' && password.length > 0 && confirmPassword.length === 0;
  const canSubmit =
    readyItems.length > 0 &&
    password.length > 0 &&
    !passwordMismatch &&
    !missingConfirm &&
    !isProcessing;

  useEffect(() => {
    return () => {
      inspectSessionRef.current += 1;
      batchAbortRef.current?.abort();
      cancelDownloadsRef.current?.();
      setPassword('');
      setConfirmPassword('');
    };
  }, []);

  const clearPassphrase = () => {
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setPasswordCopied(false);
  };

  const clearResult = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setZipBlob(null);
    setItems((prev) =>
      prev.map((item) =>
        item.status === 'pending' && !item.error && !item.outputBlob
          ? item
          : { ...item, status: 'pending', progress: 0, error: null, outputName: null, outputBlob: null }
      )
    );
  };

  const syncOutputName = (nextList: readonly LockFileQueueItem[]) => {
    if (nextList.length === 1) {
      setOutputFilename(buildLockedFileName(nextList[0].file.name));
    } else {
      setOutputFilename('');
    }
  };

  const handleFilesChange = (incoming: File[]) => {
    const added = appendUniqueFiles(items, incoming);
    if (added.length === 0) return;

    batchAbortRef.current?.abort();
    clearResult();
    inspectSessionRef.current += 1;
    const sessionId = inspectSessionRef.current;

    const newItems: LockFileQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `lockf-${idCounter.current}`,
        file,
        detectedLocked: null,
        confirmedLarge: false,
        status: 'pending',
        progress: 0,
        error: null,
        outputName: null,
        outputBlob: null,
      };
    });

    const nextQueue = [...items, ...newItems];
    setItems(nextQueue);
    syncOutputName(nextQueue);

    void (async () => {
      const results = await Promise.all(
        newItems.map(async (entry) => ({
          id: entry.id,
          isLocked: await peekIsLockedFile(entry.file),
        }))
      );
      if (inspectSessionRef.current !== sessionId) return;
      const flagMap = new Map(results.map((r) => [r.id, r.isLocked]));
      setItems((prev) => {
        const updated = prev.map((item) =>
          flagMap.has(item.id) ? { ...item, detectedLocked: flagMap.get(item.id) ?? null } : item
        );
        const suggested = detectQueueMode(updated.map((u) => u.detectedLocked));
        if (suggested) setMode(suggested);
        return updated;
      });
    })();
  };

  const handleRemove = (id: string) => {
    if (isProcessing) return;
    clearResult();
    const nextQueue = items.filter((item) => item.id !== id);
    setItems(nextQueue);
    syncOutputName(nextQueue);
  };

  const handleContinueLargeFile = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, confirmedLarge: true } : item))
    );
  };

  const handleModeSwitch = (nextMode: LockFileMode) => {
    if (isProcessing || mode === nextMode) return;
    setMode(nextMode);
    clearPassphrase();
    clearResult();
  };

  const handleGeneratePassword = () => {
    const generated = generateStrongFilePassword(20);
    setPassword(generated);
    setConfirmPassword(generated);
    setShowPassword(true);
    setPasswordCopied(false);
    if (status === 'error') clearResult();
  };

  const handleCopyPassword = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setPasswordCopied(true);
      window.setTimeout(() => setPasswordCopied(false), 1800);
    } catch {
      setPasswordCopied(false);
    }
  };

  const handleCancel = () => {
    batchAbortRef.current?.abort();
  };

  const handleSubmit = async (e?: FormEvent) => {
    e?.preventDefault();
    if (readyItems.length === 0 || isProcessing) return;

    if (!password) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(
        mode === 'lock'
          ? t('lockFile.error.missingLockPassword')
          : t('lockFile.error.missingUnlockPassword')
      );
      return;
    }

    if (mode === 'lock' && password !== confirmPassword) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(t('lockFile.error.passwordMismatch'));
      return;
    }

    batchAbortRef.current?.abort();
    const controller = new AbortController();
    batchAbortRef.current = controller;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(
      mode === 'lock' ? t('lockFile.preparingEncrypt') : t('lockFile.preparingDecrypt')
    );

    const result = await runLockFileBatch({
      snapshot: [...readyItems],
      mode,
      secret: password,
      customSingleName: readyItems.length === 1 ? outputFilename : undefined,
      signal: controller.signal,
      locale,
      t,
      setItems,
      setProgress,
      setStatusMessage,
    });

    if (batchAbortRef.current === controller) batchAbortRef.current = null;
    if (result.aborted) {
      clearResult();
      return;
    }

    if (result.succeededCount === 0) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(result.message);
      return;
    }

    // Clear passphrase immediately from memory once processing finishes with at least one result.
    clearPassphrase();
    setStatus('success');
    setProgress(100);
    setStatusMessage(result.message);
  };

  const downloadItems = useMemo<DownloadableFileItem[]>(
    () =>
      items
        .filter((i): i is LockFileQueueItem & { outputBlob: Blob; outputName: string } =>
          Boolean(i.status === 'done' && i.outputBlob && i.outputName)
        )
        .map((i) => ({ name: i.outputName, blob: i.outputBlob })),
    [items]
  );

  useEffect(() => {
    let cancelled = false;
    if (downloadItems.length <= 1) {
      setZipBlob(null);
      return;
    }
    void createZipBlob(downloadItems)
      .then((blob) => {
        if (!cancelled) setZipBlob(blob);
      })
      .catch(() => {
        if (!cancelled) setZipBlob(null);
      });
    return () => {
      cancelled = true;
    };
  }, [downloadItems]);

  const handleDownloadAllSeparately = () => {
    if (downloadItems.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(downloadItems, 180);
  };

  const handleReset = () => {
    inspectSessionRef.current += 1;
    batchAbortRef.current?.abort();
    cancelDownloadsRef.current?.();
    setItems([]);
    setOutputFilename('');
    setDownloadMode('zip');
    clearPassphrase();
    clearResult();
  };

  return {
    mode,
    items,
    files: useMemo(() => items.map((i) => i.file), [items]),
    readyCount: readyItems.length,
    hasMixedFiles,
    password,
    confirmPassword,
    showPassword,
    passwordCopied,
    passwordMismatch,
    outputFilename,
    downloadMode,
    downloadItems,
    zipBlob,
    status,
    progress,
    statusMessage,
    isProcessing,
    canSubmit,
    handleFilesChange,
    handleRemove,
    handleContinueLargeFile,
    handleModeSwitch,
    handlePasswordChange: (val: string) => {
      setPassword(val);
      setPasswordCopied(false);
      if (status === 'error') clearResult();
    },
    handleConfirmPasswordChange: (val: string) => {
      setConfirmPassword(val);
      if (status === 'error') clearResult();
    },
    handleToggleShowPassword: () => setShowPassword((prev) => !prev),
    handleGeneratePassword,
    handleCopyPassword,
    handleOutputFilenameChange: (val: string) => {
      setOutputFilename(val);
      if (status === 'success') clearResult();
    },
    handleDownloadModeChange: setDownloadMode,
    handleDownloadAllSeparately,
    handleSubmit,
    handleCancel,
    handleReset,
  };
}
