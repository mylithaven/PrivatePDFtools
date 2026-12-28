import { useCallback, useMemo, useRef, useState } from 'react';
import { useI18n } from '../../../i18n';
import { ToolkitError } from '../../../lib/errors';
import { getBaseName } from '../../../lib/fileNames';
import { downloadBlob } from '../../../lib/download';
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
import {
  buildZipTree,
  collectFolderPaths,
  computeSelectedSavings,
  filterZipTree,
  selectByPattern,
  selectLargerThanBytes,
  selectTopNLargest,
  TOP_LARGEST_COUNT,
  ZIP_EDITOR_WARNING_BYTES,
  type ZipTreeNode,
} from './zipTree';
import { computeZipChangeList, matchEntriesByPattern } from './zipAddAndPatterns';
import { useSavedPatterns } from './useSavedPatterns';
import { useZipAddFlow } from './useZipAddFlow';

interface RemovedSnapshotItem {
  entry: ZipEntryInfo;
  data?: Uint8Array;
}

export type CompressionChoice = 0 | 3 | 6 | 9;

export function useZipEditor() {
  const { t } = useI18n();
  const [file, setFile] = useState<File | null>(null);
  const [pendingLargeFile, setPendingLargeFile] = useState<File | null>(null);
  const [isOpening, setIsOpening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [entries, setEntries] = useState<ZipEntryInfo[]>([]);
  const [selectedPaths, setSelectedPaths] = useState<Set<string>>(() => new Set());
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(() => new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [minSizeMb, setMinSizeMb] = useState('5');
  const [pattern, setPattern] = useState('');
  const [quickSelectNote, setQuickSelectNote] = useState<{
    kind: 'info' | 'error';
    text: string;
  } | null>(null);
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
    setSelectedPaths(new Set());
    setExpandedFolders(new Set());
    setSearchQuery('');
    setPattern('');
    setQuickSelectNote(null);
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
  }, []);

  const openArchive = useCallback(async (target: File) => {
    sessionRef.current = null;
    undoStackRef.current = [];
    setFile(target);
    setPendingLargeFile(null);
    setIsOpening(true);
    setError(null);
    setEntries([]);
    setSelectedPaths(new Set());
    setExpandedFolders(new Set());
    setSearchQuery('');
    setQuickSelectNote(null);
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
      setExpandedFolders(new Set(topFolders));
    } catch (err) {
      setFile(null);
      const rawMsg = err instanceof Error ? err.message : '';
      const lower = rawMsg.toLowerCase();
      if (
        (err instanceof ToolkitError && err.code === 'UNSUPPORTED_FORMAT') ||
        lower.includes('encrypted') ||
        lower.includes('password')
      ) {
        setError(t('zipEditor.encryptedError'));
      } else if (lower.includes('unsafe file path')) {
        setError(t('zipEditor.unsafeArchivePathError'));
      } else {
        setError(t('zipEditor.openError'));
      }
    } finally {
      setIsOpening(false);
    }
  }, [t]);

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

  const tree = useMemo(() => buildZipTree(entries), [entries]);
  const filteredTree = useMemo(() => filterZipTree(tree, searchQuery), [tree, searchQuery]);
  const totals = useMemo(() => computeZipTotals(entries), [entries]);
  const savings = useMemo(
    () => computeSelectedSavings(entries, selectedPaths),
    [entries, selectedPaths]
  );
  const allFolderPaths = useMemo(() => collectFolderPaths(tree), [tree]);
  const currentFilePaths = useMemo(
    () => new Set(entries.filter((entry) => !entry.isFolder).map((entry) => entry.path)),
    [entries]
  );
  const changes = useMemo(
    () => computeZipChangeList(originalFilePaths, currentFilePaths, replacedFilePaths),
    [currentFilePaths, originalFilePaths, replacedFilePaths]
  );
  const allExpanded =
    allFolderPaths.length > 0 && allFolderPaths.every((p) => expandedFolders.has(p));

  const outputFilename = useMemo(() => {
    const base = getBaseName(file?.name ?? 'archive.zip', {
      extension: '.zip',
      sanitize: true,
      fallback: 'archive',
    });
    return `${base}-edited.zip`;
  }, [file]);

  const toggleFolderExpanded = useCallback((folderPath: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(folderPath)) {
        next.delete(folderPath);
      } else {
        next.add(folderPath);
      }
      return next;
    });
  }, []);

  const toggleExpandAll = useCallback(() => {
    setExpandedFolders((prev) => {
      const shouldCollapse =
        allFolderPaths.length > 0 && allFolderPaths.every((p) => prev.has(p));
      return shouldCollapse ? new Set() : new Set(allFolderPaths);
    });
  }, [allFolderPaths]);

  const toggleFileSelection = useCallback((path: string) => {
    setSelectedPaths((prev) => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
    setQuickSelectNote(null);
  }, []);

  const toggleFolderSelection = useCallback((node: ZipTreeNode) => {
    setSelectedPaths((prev) => {
      const next = new Set(prev);
      const targets = node.allFilePaths;
      if (targets.length === 0) {
        if (next.has(node.path)) next.delete(node.path);
        else next.add(node.path);
        return next;
      }
      const allSelected = targets.every((p) => next.has(p));
      for (const path of targets) {
        if (allSelected) next.delete(path);
        else next.add(path);
      }
      return next;
    });
    setQuickSelectNote(null);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedPaths(new Set());
    setQuickSelectNote(null);
  }, []);

  const expandParentsOf = useCallback((paths: readonly string[]) => {
    if (paths.length === 0) return;
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      for (const path of paths) {
        const parts = path.split('/').filter(Boolean);
        let prefix = '';
        for (let i = 0; i < parts.length - 1; i += 1) {
          prefix = `${prefix}${parts[i]}/`;
          next.add(prefix);
        }
      }
      return next;
    });
  }, []);

  const addFlow = useZipAddFlow({
    sessionRef,
    onEntriesUpdated: handleAddEntriesUpdated,
    expandParentsOf,
    onResetExport: clearExport,
  });

  const resetAll = useCallback(() => {
    reset();
    addFlow.clearAddState();
  }, [addFlow, reset]);

  const applySavedPattern = useCallback(
    (savedPattern: string) => {
      const matched = matchEntriesByPattern(entries, savedPattern);
      setSelectedPaths(new Set(matched));
      expandParentsOf(matched);
      savedPatternsState.setPatternStatus({
        kind: 'info',
        text:
          matched.length === 0
            ? t('zipEditor.noMatchingPattern')
            : (matched.length === 1
                ? t('zipEditor.selectedOneCount')
                : t('zipEditor.selectedManyCount')
              ).replace('{count}', String(matched.length)),
      });
    },
    [entries, expandParentsOf, savedPatternsState, t]
  );

  const applyLargerThan = useCallback(() => {
    const mb = Number(minSizeMb);
    if (!Number.isFinite(mb) || mb < 0) {
      setQuickSelectNote({ kind: 'error', text: t('zipEditor.minSizeError') });
      return;
    }
    const matched = selectLargerThanBytes(entries, mb * 1024 * 1024);
    setSelectedPaths(new Set(matched));
    expandParentsOf(matched);
    setQuickSelectNote({
      kind: 'info',
      text:
        matched.length === 0
          ? t('zipEditor.noLargerFiles')
          : (matched.length === 1
              ? t('zipEditor.selectedOneCount')
              : t('zipEditor.selectedManyCount')
            ).replace('{count}', String(matched.length)),
    });
  }, [entries, expandParentsOf, minSizeMb, t]);

  const applyPattern = useCallback(() => {
    const result = selectByPattern(entries, pattern);
    if (result.error) {
      setQuickSelectNote({
        kind: 'error',
        text: pattern.trim()
          ? t('zipEditor.invalidPatternError')
          : t('zipEditor.enterPatternError'),
      });
      return;
    }
    setSelectedPaths(new Set(result.paths));
    expandParentsOf(result.paths);
    setQuickSelectNote({
      kind: 'info',
      text:
        result.paths.length === 0
          ? t('zipEditor.noMatchingPattern')
          : (result.paths.length === 1
              ? t('zipEditor.selectedOneCount')
              : t('zipEditor.selectedManyCount')
            ).replace('{count}', String(result.paths.length)),
    });
  }, [entries, expandParentsOf, pattern, t]);

  const applyTopLargest = useCallback(() => {
    const matched = selectTopNLargest(entries, TOP_LARGEST_COUNT);
    setSelectedPaths(new Set(matched));
    expandParentsOf(matched);
    setQuickSelectNote({
      kind: 'info',
      text:
        matched.length === 0
          ? t('zipEditor.noFilesToSelect')
          : (matched.length === 1
              ? t('zipEditor.largestOneSelected')
              : t('zipEditor.largestManySelected')
            ).replace('{count}', String(matched.length)),
    });
  }, [entries, expandParentsOf, t]);

  const removeSelected = useCallback(async () => {
    const session = sessionRef.current;
    if (!session || selectedPaths.size === 0) return;

    setIsRemoving(true);
    setError(null);
    setExported(null);

    try {
      const targets = Array.from(selectedPaths);
      const snapshot: RemovedSnapshotItem[] = [];

      for (const path of targets) {
        const entry = session.entriesByPath.get(path);
        if (!entry) continue;
        if (entry.isFolder) {
          snapshot.push({ entry: { ...entry } });
        } else {
          const zipObj = session.zip.file(path);
          const data = zipObj ? await zipObj.async('uint8array') : undefined;
          snapshot.push({ entry: { ...entry }, data });
        }
      }

      removeZipEntries(session, { paths: targets });
      if (snapshot.length > 0) {
        undoStackRef.current.push(snapshot);
        setUndoDepth(undoStackRef.current.length);
      }

      setEntries(listZipEntries(session));
      setSelectedPaths(new Set());
      setQuickSelectNote(null);
    } catch {
      setError(t('zipEditor.removeError'));
    } finally {
      setIsRemoving(false);
    }
  }, [selectedPaths, t]);

  const undoLastRemoval = useCallback(() => {
    const session = sessionRef.current;
    const batch = undoStackRef.current.pop();
    if (!session || !batch) return;

    for (const item of batch) {
      if (item.entry.isFolder) {
        session.zip.folder(item.entry.path);
      } else if (item.data) {
        session.zip.file(item.entry.path, item.data, { date: item.entry.date });
      }
      session.entriesByPath.set(item.entry.path, item.entry);
    }

    setUndoDepth(undoStackRef.current.length);
    setEntries(listZipEntries(session));
    setExported(null);
    setQuickSelectNote(null);
  }, []);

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
          const localizedMsg = message.includes('Creating')
            ? t('zipEditor.progressCreating')
            : message.includes('ready')
              ? t('zipEditor.progressReady')
              : t('zipEditor.progressPreparing');
          setExportMessage(localizedMsg);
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
    if (selectedPaths.size > 0) {
      setShowUnremovedPrompt(true);
    } else {
      setLastExportRemovedCount(null);
      void exportZipInternal();
    }
  }, [selectedPaths.size, compressionLevel, t]);

  const removeAndExport = useCallback(async () => {
    const session = sessionRef.current;
    if (!session || selectedPaths.size === 0) return;
    const count = selectedPaths.size;
    setShowUnremovedPrompt(false);
    setIsRemoving(true);
    setError(null);
    setExported(null);

    try {
      const targets = Array.from(selectedPaths);
      const snapshot: RemovedSnapshotItem[] = [];

      for (const path of targets) {
        const entry = session.entriesByPath.get(path);
        if (!entry) continue;
        if (entry.isFolder) {
          snapshot.push({ entry: { ...entry } });
        } else {
          const zipObj = session.zip.file(path);
          const data = zipObj ? await zipObj.async('uint8array') : undefined;
          snapshot.push({ entry: { ...entry }, data });
        }
      }

      removeZipEntries(session, { paths: targets });
      if (snapshot.length > 0) {
        undoStackRef.current.push(snapshot);
        setUndoDepth(undoStackRef.current.length);
      }

      setEntries(listZipEntries(session));
      setSelectedPaths(new Set());
      setQuickSelectNote(null);
      setLastExportRemovedCount(count);
    } catch {
      setError(t('zipEditor.removeError'));
      setIsRemoving(false);
      return;
    } finally {
      setIsRemoving(false);
    }

    await exportZipInternal();
  }, [selectedPaths, compressionLevel, t]);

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
    selectedPaths,
    expandedFolders,
    allFolderPaths,
    allExpanded,
    searchQuery,
    setSearchQuery,
    minSizeMb,
    setMinSizeMb,
    pattern,
    setPattern,
    quickSelectNote,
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
    toggleFolderExpanded,
    toggleExpandAll,
    toggleFileSelection,
    toggleFolderSelection,
    clearSelection,
    applyLargerThan,
    applyPattern,
    applyTopLargest,
    removeSelected,
    undoLastRemoval,
    exportZip,
    downloadExport,
    reset: resetAll,
    addFlow,
    savedPatternsState,
    applySavedPattern,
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
