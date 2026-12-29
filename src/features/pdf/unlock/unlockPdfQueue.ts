import type { UnlockPdfBatchOutcome, UnlockPdfResult } from '../../../services/unlockPdfService';
import type { UnlockPdfQueueItem } from './UnlockPdfFileList';

export function createUnlockQueueItem(id: string, file: File): UnlockPdfQueueItem {
  return {
    id,
    file,
    encryptedState: 'checking',
    pageCount: null,
    metaError: null,
    needsIndividualPassword: false,
    individualUnlocking: false,
    passwordError: null,
    result: null,
    itemError: null,
  };
}

export function applyUnlockBatchOutcomes(
  snapshot: readonly UnlockPdfQueueItem[],
  outcomes: readonly UnlockPdfBatchOutcome[]
): UnlockPdfQueueItem[] {
  return snapshot.map((item, idx) => {
    const outcome = outcomes[idx];
    if (!outcome) return item;
    if (outcome.status === 'unlocked') {
      return {
        ...item,
        needsIndividualPassword: false,
        passwordError: null,
        itemError: null,
        result: outcome.result,
        pageCount: outcome.result.pageCount > 0 ? outcome.result.pageCount : item.pageCount,
      };
    }
    if (outcome.status === 'wrong-password') {
      return {
        ...item,
        result: null,
        needsIndividualPassword: snapshot.length > 1,
        passwordError: outcome.error,
      };
    }
    return {
      ...item,
      result: null,
      itemError: outcome.error,
    };
  });
}

export function collectReadyUnlockResults(
  items: readonly UnlockPdfQueueItem[]
): UnlockPdfResult[] {
  return items
    .map((item) => item.result)
    .filter((res): res is UnlockPdfResult => Boolean(res));
}
