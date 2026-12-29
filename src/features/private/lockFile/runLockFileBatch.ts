import type { Dispatch, SetStateAction } from 'react';
import type { Locale, TranslationKey } from '../../../i18n';
import { getFriendlyErrorMessage, ToolkitError } from '../../../lib';
import { runSequentialBatch } from '../../../lib/batchRunner';
import { buildLockedFileName, lockAnyFile, unlockAnyFile } from '../../../services/lockFileService';
import type { LockFileMode } from '../LockFileFields';
import {
  buildBatchLockedFileNames,
  dedupeRestoredFileNames,
  type LockFileQueueItem,
} from './lockFileBatchHelpers';

interface ItemOutcome {
  id: string;
  ok: boolean;
  name?: string;
  blob?: Blob;
}

export interface RunLockFileBatchParams {
  snapshot: LockFileQueueItem[];
  mode: LockFileMode;
  secret: string;
  customSingleName?: string;
  signal: AbortSignal;
  locale: Locale;
  t: (key: TranslationKey) => string;
  setItems: Dispatch<SetStateAction<LockFileQueueItem[]>>;
  setProgress: (value: number) => void;
  setStatusMessage: (msg: string) => void;
}

export interface RunLockFileBatchResult {
  aborted: boolean;
  succeededCount: number;
  total: number;
  message: string;
}

export async function runLockFileBatch({
  snapshot,
  mode,
  secret,
  customSingleName,
  signal,
  locale,
  t,
  setItems,
  setProgress,
  setStatusMessage,
}: RunLockFileBatchParams): Promise<RunLockFileBatchResult> {
  const total = snapshot.length;
  const lockedNames =
    mode === 'lock'
      ? total === 1
        ? [buildLockedFileName(snapshot[0].file.name, customSingleName)]
        : buildBatchLockedFileNames(snapshot.map((i) => i.file.name))
      : [];

  const outcome = await runSequentialBatch<LockFileQueueItem, ItemOutcome>(
    snapshot,
    async (item, index, itemSignal) => {
      if (itemSignal?.aborted) throw new DOMException('Cancelled', 'AbortError');
      const bandStart = (index / total) * 100;
      const bandSpan = 100 / total;
      setItems((prev) =>
        prev.map((q) => (q.id === item.id ? { ...q, status: 'processing', progress: 5, error: null } : q))
      );

      const onProg = (pct: number, msg: string) => {
        if (itemSignal?.aborted) return;
        const overall = Math.min(99, Math.round(bandStart + (pct / 100) * bandSpan));
        setProgress(overall);
        setStatusMessage(
          total > 1
            ? t('lockFile.statusFileStep')
                .replace('{done}', String(index + 1))
                .replace('{total}', String(total))
                .replace('{step}', msg)
            : msg
        );
        setItems((prev) => prev.map((q) => (q.id === item.id ? { ...q, progress: pct } : q)));
      };

      try {
        if (mode === 'lock') {
          const res = await lockAnyFile(item.file, secret, lockedNames[index], onProg);
          setItems((prev) =>
            prev.map((q) =>
              q.id === item.id
                ? { ...q, status: 'done', progress: 100, outputName: res.name, outputBlob: res.blob }
                : q
            )
          );
          return { id: item.id, ok: true, name: res.name, blob: res.blob };
        }
        const res = await unlockAnyFile(item.file, secret, onProg);
        return { id: item.id, ok: true, name: res.name, blob: res.blob };
      } catch (err) {
        // Never include the passphrase in any error message (PRIV-5, PRIV-8).
        const msg =
          err instanceof ToolkitError && err.code === 'WRONG_PASSWORD'
            ? t('lockFile.errorWrongPassphraseFile')
            : getFriendlyErrorMessage(err, locale);
        setItems((prev) =>
          prev.map((q) =>
            q.id === item.id ? { ...q, status: 'error', progress: 0, error: msg } : q
          )
        );
        return { id: item.id, ok: false };
      }
    },
    { signal }
  );

  if (outcome.aborted || signal.aborted) {
    return { aborted: true, succeededCount: 0, total, message: '' };
  }

  const succeeded = outcome.results.filter(
    (r): r is Required<ItemOutcome> => r.ok && Boolean(r.blob && r.name)
  );
  if (succeeded.length === 0) {
    return {
      aborted: false,
      succeededCount: 0,
      total,
      message: mode === 'lock' ? t('lockFile.errorAllFailedLock') : t('lockFile.errorAllFailedUnlock'),
    };
  }

  if (mode === 'unlock') {
    const uniqueNames = dedupeRestoredFileNames(succeeded.map((s) => s.name));
    const finalNameById = new Map(succeeded.map((s, idx) => [s.id, uniqueNames[idx]]));
    const blobById = new Map(succeeded.map((s) => [s.id, s.blob]));
    setItems((prev) =>
      prev.map((q) =>
        finalNameById.has(q.id)
          ? {
              ...q,
              status: 'done',
              progress: 100,
              outputName: finalNameById.get(q.id) ?? null,
              outputBlob: blobById.get(q.id) ?? null,
            }
          : q
      )
    );
  }

  const message =
    total === 1
      ? mode === 'lock'
        ? t('lockFile.resultLockedNote')
        : t('lockFile.resultUnlockedNote')
      : succeeded.length < total
        ? (mode === 'lock' ? t('lockFile.statusPartialLocked') : t('lockFile.statusPartialUnlocked'))
            .replace('{succeeded}', String(succeeded.length))
            .replace('{total}', String(total))
        : (mode === 'lock' ? t('lockFile.statusBatchLocked') : t('lockFile.statusBatchUnlocked'))
            .replace('{count}', String(succeeded.length));

  return { aborted: false, succeededCount: succeeded.length, total, message };
}
