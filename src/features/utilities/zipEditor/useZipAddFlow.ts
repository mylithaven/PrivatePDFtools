import { useCallback, useState, type MutableRefObject } from 'react';
import { useI18n } from '../../../i18n';
import {
  addFilesToZip,
  listZipEntries,
  type ZipEditSession,
  type ZipEntryInfo,
} from '../../../services/zipEditService';
import {
  partitionConflicts,
  resolveIncomingZipFiles,
  type IncomingZipEntry,
} from './zipAddAndPatterns';

export interface PendingAddConflict {
  fresh: IncomingZipEntry[];
  conflicts: IncomingZipEntry[];
}

export interface AddStatusMessage {
  kind: 'info' | 'error';
  text: string;
}

interface UseZipAddFlowOptions {
  sessionRef: MutableRefObject<ZipEditSession | null>;
  onEntriesUpdated: (entries: ZipEntryInfo[], addedOrReplaced: string[], replaced: string[]) => void;
  expandParentsOf: (paths: readonly string[]) => void;
  onResetExport: () => void;
}

export function useZipAddFlow({
  sessionRef,
  onEntriesUpdated,
  expandParentsOf,
  onResetExport,
}: UseZipAddFlowOptions) {
  const { t } = useI18n();
  const [targetFolder, setTargetFolder] = useState('');
  const [pendingConflict, setPendingConflict] = useState<PendingAddConflict | null>(null);
  const [addStatus, setAddStatus] = useState<AddStatusMessage | null>(null);

  const clearAddState = useCallback(() => {
    setTargetFolder('');
    setPendingConflict(null);
    setAddStatus(null);
  }, []);

  const commitItems = useCallback(
    (items: readonly IncomingZipEntry[], replacedPaths: readonly string[]) => {
      const session = sessionRef.current;
      if (!session || items.length === 0) return;

      const byFolder = new Map<string, IncomingZipEntry[]>();
      for (const item of items) {
        const group = byFolder.get(item.targetFolder);
        if (group) group.push(item);
        else byFolder.set(item.targetFolder, [item]);
      }

      const addedPaths: string[] = [];
      for (const [folder, group] of byFolder) {
        const result = addFilesToZip(
          session,
          group.map((entry) => ({
            name: entry.name,
            data: entry.file,
            date: new Date(entry.file.lastModified || Date.now()),
          })),
          folder
        );
        for (const path of result.addedPaths) addedPaths.push(path);
      }

      onEntriesUpdated(listZipEntries(session), addedPaths, [...replacedPaths]);
      expandParentsOf(addedPaths);
      onResetExport();
      setAddStatus({
        kind: 'info',
        text:
          addedPaths.length === 1
            ? t('zipEditor.addedOneFile')
            : t('zipEditor.addedManyFiles').replace('{count}', String(addedPaths.length)),
      });
    },
    [expandParentsOf, onEntriesUpdated, onResetExport, sessionRef, t]
  );

  const handleIncomingAdd = useCallback(
    (files: FileList | null) => {
      const session = sessionRef.current;
      if (!session || !files || files.length === 0) return;

      const resolved = resolveIncomingZipFiles(Array.from(files), targetFolder);
      if (resolved.error) {
        const isUnsafeItem =
          resolved.error === 'One selected item has an unsafe path and could not be added.';
        setAddStatus({
          kind: 'error',
          text: isUnsafeItem
            ? t('zipEditor.unsafeAddPathError')
            : t('zipEditor.invalidTargetFolderError'),
        });
        setPendingConflict(null);
        return;
      }

      const existingFilePaths = new Set<string>();
      for (const [path, info] of session.entriesByPath) {
        if (!info.isFolder) existingFilePaths.add(path);
      }

      const { conflicts, fresh } = partitionConflicts(resolved.items, existingFilePaths);
      if (conflicts.length > 0) {
        setPendingConflict({ fresh, conflicts });
        setAddStatus(null);
        return;
      }

      commitItems(fresh, []);
    },
    [commitItems, sessionRef, t, targetFolder]
  );

  const confirmReplaceExisting = useCallback(() => {
    if (!pendingConflict) return;
    const all = [...pendingConflict.fresh, ...pendingConflict.conflicts];
    const replaced = pendingConflict.conflicts.map((item) => item.fullPath);
    setPendingConflict(null);
    commitItems(all, replaced);
  }, [commitItems, pendingConflict]);

  const skipExistingFiles = useCallback(() => {
    if (!pendingConflict) return;
    const { fresh } = pendingConflict;
    setPendingConflict(null);
    if (fresh.length === 0) {
      setAddStatus({ kind: 'info', text: t('zipEditor.noNewFilesAdded') });
      return;
    }
    commitItems(fresh, []);
  }, [commitItems, pendingConflict, t]);

  const cancelPendingAdd = useCallback(() => {
    setPendingConflict(null);
    setAddStatus(null);
  }, []);

  return {
    targetFolder,
    setTargetFolder,
    pendingConflict,
    addStatus,
    handleIncomingAdd,
    confirmReplaceExisting,
    skipExistingFiles,
    cancelPendingAdd,
    clearAddState,
  };
}
