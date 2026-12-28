import { useCallback, useMemo, useRef, useState } from 'react';
import { useI18n } from '../../../i18n';
import { downloadBlob } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import {
  computeZipTotals,
  exportEditedZip,
  listZipEntries,
  openZipForEdit,
  removeZipEntries,
  type ZipEditSession,
  type ZipEntryInfo,
  type ZipExportResult,
} from '../../../services/zipEditService';
import { useSavedPatterns } from './useSavedPatterns';
import { useZipAddFlow } from './useZipAddFlow';
import { useZipSelectionAndQuickSelect } from './useZipSelectionAndQuickSelect';
import { computeZipChangeList } from './zipAddAndPatterns';
import {
  captureRemovedSnapshot,
  mapExportProgressKey,
  mapOpenArchiveErrorKey,
  restoreRemovedSnapshot,
  type CompressionChoice,
  type RemovedSnapshotItem,
} from './zipEditorHelpers';
import {
  buildZipTree,
  collectFolderPaths,
  computeSelectedSavings,
  filterZipTree,
  ZIP_EDITOR_WARNING_BYTES,
} from './zipTree';

export type { CompressionChoice };

export function useZipEditor() {
  const { t } = useI18n();
  const [file, setFile] = useState<File | null>(null);
  const [pendingLargeFile, setPendingLargeFile] = useState<File | null>(null);
  const [isOpening, setIsOpening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [entries, setEntries] = useState<ZipEntryInfo[]>([]);
  const [undoDepth, setUndoDepth] = useState(0);
  const [isRemoving, setIsRemoving] = useState(false);
  const [compressionLevel, setCompressionLevel] = useState<CompressionChoice>(6);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportMessage, setExportMessage] = useState('');
  const [exported, setExported] = useState<ZipExportResult | null>(null);
  const [originalFilePaths, setOriginalFilePaths] = useState<Set<string>>(() => new Set());
  const [replacedFilePaths, setReplacedFilePaths] = useState<Set<string>>(() => new Set());
  const [showUnremovedPrompt, setShowUnremovedPrompt] = useState(false);
  const [lastExportRemovedCount, setLastExportRemovedCount] = useState<number | null>(null);

  const sessionRef = useRef<ZipEditSession | null>(null);
  const undoStackRef = useRef<RemovedSnapshotItem[][]>([]);
  const savedPatternsState = useSavedPatterns();
  const clearExport = useCallback(() => setExported(null), []);

  const tree = useMemo(() => buildZipTree(entries), [entries]);
  const allFolderPaths = useMemo(() => collectFolderPaths(tree), [tree]);

  const selection = useZipSelectionAndQuickSelect({
    entries,
    allFolderPaths,
    setPatternStatus: savedPatternsState.setPatternStatus,
  });

  const handleAddEntriesUpdated = useCallback(
    (nextEntries: ZipEntryInfo[], _added: string[], replaced: string[]) => {
      setEntries(nextEntries);
      if (replaced.length > 0) {
        setReplacedFilePaths((prev) => {
          const next = new Set(prev);
          for (const path of replaced) next.add(path);
          return next;
        });
      }
    },
    []
  );

  const reset = useCallback(() => {
    sessionRef.current = null;
    undoStackRef.current = [];
    setFile(null);
    setPendingLargeFile(null);
    setIsOpening(false);
    setError(null);
    setEntries([]);
    selection.resetSelectionState(true);
    setUndoDepth(0);
    setIsRemoving(false);
    setIsExporting(false);
    setExportProgress(0);
    setExportMessage('');
    setExported(null);
    setOriginalFilePaths(new Set());
    setReplacedFilePaths(new Set());
    setShowUnremovedPrompt(false);
    setLastExportRemovedCount(null);
  }, [selection.resetSelectionState]);

  const openArchive = useCallback(
    async (target: File) => {
      sessionRef.current = null;
      undoStackRef.current = [];
      setFile(target);
      setPendingLargeFile(null);
      setIsOpening(true);
      setError(null);
      setEntries([]);
      selection.resetSelectionState(false);
      setUndoDepth(0);
      setExported(null);
      setExportProgress(0);
      setExportMessage('');
      setOriginalFilePaths(new Set());
      setReplacedFilePaths(new Set());
      setShowUnremovedPrompt(false);
      setLastExportRemovedCount(null);

      try {
        const opened = await openZipForEdit(target);
        const listed = listZipEntries(opened);
        sessionRef.current = opened;
        setEntries(listed);
        setOriginalFilePaths(
          new Set(listed.filter((entry) => !entry.isFolder).map((entry) => entry.path))
        );

        const initialTree = buildZipTree(listed);
        const topFolders = initialTree
          .filter((node) => node.type === 'folder')
          .map((node) => node.path);
        selection.setExpandedFolders(new Set(topFolders));
      } catch (err) {
        setFile(null);
        setError(t(mapOpenArchiveErrorKey(err)));
      } finally {
        setIsOpening(false);
      }
    },
    [selection.resetSelectionState, selection.setExpandedFolders, t]
  );

  const handleFilesSelected = useCallback(
    (files: File[]) => {
      const next = files[0];
      if (!next) return;
      setError(null);
      setExported(null);
      if (next.size > ZIP_EDITOR_WARNING_BYTES) {
        setPendingLargeFile(next);
        return;
      }
      void openArchive(next);
    },
    [openArchive]
  );

  const confirmLargeFile = useCallback(() => {
    if (!pendingLargeFile) return;
    void openArchive(pendingLargeFile);
  }, [openArchive, pendingLargeFile]);

  const cancelLargeFile = useCallback(() => {
    setPendingLargeFile(null);
  }, []);

  const filteredTree = useMemo(
    () => filterZipTree(tree, selection.searchQuery),
    [tree, selection.searchQuery]
  );
  const totals = useMemo(() => computeZipTotals(entries), [entries]);
  const savings = useMemo(
    () => computeSelectedSavings(entries, selection.selectedPaths),
    [entries, selection.selectedPaths]
  );
  const currentFilePaths = useMemo(
    () => new Set(entries.filter((entry) => !entry.isFolder).map((entry) => entry.path)),
    [entries]
  );
  const changes = useMemo(
    () => computeZipChangeList(originalFilePaths, currentFilePaths, replacedFilePaths),
    [currentFilePaths, originalFilePaths, replacedFilePaths]
  );
  const allExpanded =
    allFolderPaths.length > 0 && allFolderPaths.every((p) => selection.expandedFolders.has(p));

  const outputFilename = useMemo(() => {
    const base = getBaseName(file?.name ?? 'archive.zip', {
      extension: '.zip',
      sanitize: true,
      fallback: 'archive',
    });
    return `${base}-edited.zip`;
  }, [file]);

  const addFlow = useZipAddFlow({
    sessionRef,
    onEntriesUpdated: handleAddEntriesUpdated,
    expandParentsOf: selection.expandParentsOf,
    onResetExport: clearExport,
  });

  const resetAll = useCallback(() => {
    reset();
    addFlow.clearAddState();
  }, [addFlow, reset]);

  const performRemoval = useCallback(
    async (session: ZipEditSession) => {
      const targets = Array.from(selection.selectedPaths);
      const snapshot = await captureRemovedSnapshot(session, targets);
      removeZipEntries(session, { paths: targets });
      if (snapshot.length > 0) {
        undoStackRef.current.push(snapshot);
        setUndoDepth(undoStackRef.current.length);
      }
      setEntries(listZipEntries(session));
      selection.clearSelection();
    },
    [selection.clearSelection, selection.selectedPaths]
  );

  const removeSelected = useCallback(async () => {
    const session = sessionRef.current;
    if (!session || selection.selectedPaths.size === 0) return;

    setIsRemoving(true);
    setError(null);
    setExported(null);

    try {
      await performRemoval(session);
    } catch {
      setError(t('zipEditor.removeError'));
    } finally {
      setIsRemoving(false);
    }
  }, [performRemoval, selection.selectedPaths.size, t]);

  const undoLastRemoval = useCallback(() => {
    const session = sessionRef.current;
    const batch = undoStackRef.current.pop();
    if (!session || !batch) return;

    restoreRemovedSnapshot(session, batch);
    setUndoDepth(undoStackRef.current.length);
    setEntries(listZipEntries(session));
    setExported(null);
    selection.setQuickSelectNote(null);
  }, [selection.setQuickSelectNote]);

  const exportZipInternal = async () => {
    const session = sessionRef.current;
    if (!session) return;

    setIsExporting(true);
    setError(null);
    setExported(null);
    setExportProgress(0);
    setExportMessage(t('zipEditor.progressPreparing'));

    try {
      const result = await exportEditedZip(session, {
        compressionLevel,
        onProgress: (percent, message) => {
          setExportProgress(percent);
          setExportMessage(t(mapExportProgressKey(message)));
        },
      });
      setExported(result);
    } catch {
      setError(t('zipEditor.exportError'));
    } finally {
      setIsExporting(false);
    }
  };

  const exportZip = useCallback(() => {
    if (selection.selectedPaths.size > 0) {
      setShowUnremovedPrompt(true);
    } else {
      setLastExportRemovedCount(null);
      void exportZipInternal();
    }
  }, [selection.selectedPaths.size, compressionLevel, t]);

  const removeAndExport = useCallback(async () => {
    const session = sessionRef.current;
    if (!session || selection.selectedPaths.size === 0) return;
    const count = selection.selectedPaths.size;
    setShowUnremovedPrompt(false);
    setIsRemoving(true);
    setError(null);
    setExported(null);

    try {
      await performRemoval(session);
      setLastExportRemovedCount(count);
    } catch {
      setError(t('zipEditor.removeError'));
      setIsRemoving(false);
      return;
    } finally {
      setIsRemoving(false);
    }

    await exportZipInternal();
  }, [performRemoval, selection.selectedPaths.size, compressionLevel, t]);

  const exportWithoutRemoving = useCallback(async () => {
    setShowUnremovedPrompt(false);
    setLastExportRemovedCount(0);
    await exportZipInternal();
  }, [compressionLevel, t]);

  const downloadExport = useCallback(() => {
    if (!exported) return;
    downloadBlob(exported.blob, outputFilename);
  }, [exported, outputFilename]);

  return {
    file,
    pendingLargeFile,
    isOpening,
    error,
    entries,
    tree,
    filteredTree,
    totals,
    savings,
    selectedPaths: selection.selectedPaths,
    expandedFolders: selection.expandedFolders,
    allFolderPaths,
    allExpanded,
    searchQuery: selection.searchQuery,
    setSearchQuery: selection.setSearchQuery,
    minSizeMb: selection.minSizeMb,
    setMinSizeMb: selection.setMinSizeMb,
    pattern: selection.pattern,
    setPattern: selection.setPattern,
    quickSelectNote: selection.quickSelectNote,
    undoDepth,
    isRemoving,
    compressionLevel,
    setCompressionLevel,
    isExporting,
    exportProgress,
    exportMessage,
    exported,
    outputFilename,
    handleFilesSelected,
    confirmLargeFile,
    cancelLargeFile,
    toggleFolderExpanded: selection.toggleFolderExpanded,
    toggleExpandAll: selection.toggleExpandAll,
    toggleFileSelection: selection.toggleFileSelection,
    toggleFolderSelection: selection.toggleFolderSelection,
    clearSelection: selection.clearSelection,
    applyLargerThan: selection.applyLargerThan,
    applyPattern: selection.applyPattern,
    applyTopLargest: selection.applyTopLargest,
    removeSelected,
    undoLastRemoval,
    exportZip,
    downloadExport,
    reset: resetAll,
    addFlow,
    savedPatternsState,
    applySavedPattern: selection.applySavedPattern,
    changes,
    showUnremovedPrompt,
    lastExportRemovedCount,
    removeAndExport,
    exportWithoutRemoving,
    hasSession: sessionRef.current !== null && file !== null,
    originalTotals: sessionRef.current?.originalTotals ?? null,
    originalArchiveBytes: sessionRef.current?.originalArchiveBytes ?? null,
  };
}
