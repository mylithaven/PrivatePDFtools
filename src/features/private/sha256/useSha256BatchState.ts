import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../../../i18n';
import { runSequentialBatch } from '../../../lib/batchRunner';
import { downloadBlob } from '../../../lib/download';
import { appendUniqueFiles } from '../../convert/batchConversionHelpers';
import {
  LARGE_FILE_THRESHOLD_BYTES,
  bufferToHex,
  formatHashError,
} from './CompareTwoFilesPanel';
import {
  CHECKSUM_FILE_NAME,
  formatChecksumList,
  matchFileChecksum,
  parseChecksumList,
  summarizeChecksumMatches,
  type BatchChecksumMatchStatus,
} from './sha256BatchHelpers';

export type Sha256BatchItemStatus =
  | 'pending'
  | 'awaiting_confirm'
  | 'hashing'
  | 'done'
  | 'error';

export interface Sha256BatchItem {
  id: string;
  file: File;
  status: Sha256BatchItemStatus;
  hash: string;
  error: string | null;
  confirmedLarge: boolean;
}

export interface Sha256BatchDisplayRow extends Sha256BatchItem {
  displayedHash: string;
  matchStatus: BatchChecksumMatchStatus;
}

export interface UseSha256BatchStateOptions {
  uppercase: boolean;
  resetSignal: number;
  onHasFilesChange: (hasFiles: boolean) => void;
}

export function useSha256BatchState({
  uppercase,
  resetSignal,
  onHasFilesChange,
}: UseSha256BatchStateOptions) {
  const { locale, t } = useI18n();
  const [items, setItems] = useState<Sha256BatchItem[]>([]);
  const [pastedChecksums, setPastedChecksums] = useState('');
  const [isHashing, setIsHashing] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [progressDone, setProgressDone] = useState(0);
  const [progressTotal, setProgressTotal] = useState(0);
  const [copiedList, setCopiedList] = useState(false);
  const [copiedRowId, setCopiedRowId] = useState<string | null>(null);

  const idCounter = useRef(0);
  const itemsRef = useRef<Sha256BatchItem[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  const runningRef = useRef(false);
  const mountedRef = useRef(true);
  const lastResetRef = useRef(resetSignal);

  itemsRef.current = items;

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    onHasFilesChange(items.length > 0 || Boolean(pastedChecksums.trim()));
  }, [items.length, pastedChecksums, onHasFilesChange]);

  const runQueue = useCallback(
    async (explicitList?: Sha256BatchItem[]) => {
      if (runningRef.current) return;
      const source = explicitList ?? itemsRef.current;
      const pending = source.filter(
        (item) => item.status === 'pending' && (item.file.size <= LARGE_FILE_THRESHOLD_BYTES || item.confirmedLarge)
      );
      if (pending.length === 0) return;

      if (typeof window === 'undefined' || !window.crypto?.subtle) {
        const msg = t('sha256.error.webCryptoUnavailable');
        const pendingIds = new Set(pending.map((p) => p.id));
        setItems((prev) =>
          prev.map((item) =>
            pendingIds.has(item.id) ? { ...item, status: 'error', hash: '', error: msg } : item
          )
        );
        return;
      }

      runningRef.current = true;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setCancelled(false);
      setIsHashing(true);
      setProgressDone(0);
      setProgressTotal(pending.length);

      const outcome = await runSequentialBatch(
        pending,
        async (target, _index, signal) => {
          if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
          if (mountedRef.current) {
            setItems((prev) =>
              prev.map((item) =>
                item.id === target.id ? { ...item, status: 'hashing', error: null } : item
              )
            );
          }

          try {
            // Web Crypto requires the entire ArrayBuffer in memory (not streamed).
            const buffer = await target.file.arrayBuffer();
            if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
            const digest = await window.crypto.subtle.digest('SHA-256', buffer);
            if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
            const hex = bufferToHex(digest);
            if (mountedRef.current) {
              setItems((prev) =>
                prev.map((item) =>
                  item.id === target.id
                    ? { ...item, status: 'done', hash: hex, error: null }
                    : item
                )
              );
            }
          } catch (err) {
            if (signal?.aborted || (err instanceof Error && err.name === 'AbortError')) {
              throw new DOMException('Cancelled', 'AbortError');
            }
            const msg = formatHashError(err, true, locale);
            if (mountedRef.current) {
              setItems((prev) =>
                prev.map((item) =>
                  item.id === target.id
                    ? { ...item, status: 'error', hash: '', error: msg }
                    : item
                )
              );
            }
          }
        },
        {
          signal: controller.signal,
          onProgress: (p) => {
            if (mountedRef.current) {
              setProgressDone(p.completed);
              setProgressTotal(p.total);
            }
          },
        }
      );

      runningRef.current = false;
      if (abortRef.current === controller) {
        abortRef.current = null;
      }

      if (!mountedRef.current) return;

      setIsHashing(false);
      if (outcome.aborted) {
        setCancelled(true);
        setItems((prev) =>
          prev.map((item) =>
            item.status === 'hashing' ? { ...item, status: 'pending' } : item
          )
        );
      }
    },
    [locale, t]
  );

  useEffect(() => {
    if (resetSignal === lastResetRef.current) return;
    lastResetRef.current = resetSignal;
    abortRef.current?.abort();
    runningRef.current = false;
    setItems([]);
    setPastedChecksums('');
    setIsHashing(false);
    setCancelled(false);
    setProgressDone(0);
    setProgressTotal(0);
    setCopiedList(false);
    setCopiedRowId(null);
  }, [resetSignal]);

  const handleFilesChange = useCallback(
    (incoming: File[]) => {
      const added = appendUniqueFiles(itemsRef.current, incoming);
      if (added.length === 0) return;

      const created: Sha256BatchItem[] = added.map((file) => {
        idCounter.current += 1;
        const isLarge = file.size > LARGE_FILE_THRESHOLD_BYTES;
        return {
          id: `sha-batch-${idCounter.current}`,
          file,
          status: isLarge ? 'awaiting_confirm' : 'pending',
          hash: '',
          error: null,
          confirmedLarge: false,
        };
      });

      const nextList = [...itemsRef.current, ...created];
      itemsRef.current = nextList;
      setItems(nextList);
      setCopiedList(false);

      if (!runningRef.current && created.some((item) => item.status === 'pending')) {
        void runQueue(nextList);
      }
    },
    [runQueue]
  );

  const handleConfirmLargeFile = useCallback(
    (id: string) => {
      const nextList: Sha256BatchItem[] = itemsRef.current.map((item) =>
        item.id === id
          ? { ...item, confirmedLarge: true, status: 'pending', error: null }
          : item
      );
      itemsRef.current = nextList;
      setItems(nextList);
      if (!runningRef.current) {
        void runQueue(nextList);
      }
    },
    [runQueue]
  );

  const handleRemove = useCallback((id: string) => {
    const target = itemsRef.current.find((item) => item.id === id);
    if (target?.status === 'hashing') return;
    const nextList = itemsRef.current.filter((item) => item.id !== id);
    itemsRef.current = nextList;
    setItems(nextList);
    setCopiedList(false);
  }, []);

  const handleCancel = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const handleHashRemaining = useCallback(() => {
    if (!runningRef.current) {
      void runQueue(itemsRef.current);
    }
  }, [runQueue]);

  const parsedChecksums = useMemo(
    () => parseChecksumList(pastedChecksums),
    [pastedChecksums]
  );

  const rows = useMemo<Sha256BatchDisplayRow[]>(
    () =>
      items.map((item) => ({
        ...item,
        displayedHash: item.hash ? (uppercase ? item.hash.toUpperCase() : item.hash) : '',
        matchStatus:
          item.status === 'done' && item.hash
            ? matchFileChecksum(item.file.name, item.hash, parsedChecksums)
            : 'none',
      })),
    [items, uppercase, parsedChecksums]
  );

  const doneRows = useMemo(
    () => rows.filter((row) => row.status === 'done' && row.hash),
    [rows]
  );

  const pendingReadyCount = useMemo(
    () =>
      items.filter(
        (item) =>
          item.status === 'pending' &&
          (item.file.size <= LARGE_FILE_THRESHOLD_BYTES || item.confirmedLarge)
      ).length,
    [items]
  );

  const checksumListText = useMemo(
    () => formatChecksumList(doneRows.map((row) => ({ hash: row.hash, name: row.file.name })), uppercase),
    [doneRows, uppercase]
  );

  const matchSummary = useMemo(() => summarizeChecksumMatches(rows), [rows]);

  const handleCopyList = async () => {
    if (!checksumListText) return;
    try {
      await navigator.clipboard.writeText(checksumListText);
      setCopiedList(true);
      window.setTimeout(() => setCopiedList(false), 1800);
    } catch {
      setCopiedList(false);
    }
  };

  const handleCopyRow = async (id: string, value: string) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedRowId(id);
      window.setTimeout(() => {
        setCopiedRowId((curr) => (curr === id ? null : curr));
      }, 1600);
    } catch {
      setCopiedRowId(null);
    }
  };

  const handleDownloadList = () => {
    if (!checksumListText) return;
    const blob = new Blob([`${checksumListText}\n`], {
      type: 'text/plain;charset=utf-8',
    });
    downloadBlob(blob, CHECKSUM_FILE_NAME);
  };

  return {
    items,
    rows,
    doneCount: doneRows.length,
    pendingReadyCount,
    isHashing,
    cancelled,
    progressDone,
    progressTotal,
    pastedChecksums,
    setPastedChecksums,
    parsedChecksums,
    matchSummary,
    checksumListText,
    copiedList,
    copiedRowId,
    handleFilesChange,
    handleConfirmLargeFile,
    handleRemove,
    handleCancel,
    handleHashRemaining,
    handleCopyList,
    handleCopyRow,
    handleDownloadList,
  };
}
