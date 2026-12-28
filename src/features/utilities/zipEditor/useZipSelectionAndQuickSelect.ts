import { useCallback, useState } from 'react';
import { useI18n } from '../../../i18n';
import type { ZipEntryInfo } from '../../../services/zipEditService';
import { matchEntriesByPattern } from './zipAddAndPatterns';
import {
  expandParentFoldersInSet,
  toggleFolderSelectionInSet,
  toggleKeyInSet,
} from './zipEditorHelpers';
import {
  selectByPattern,
  selectLargerThanBytes,
  selectTopNLargest,
  TOP_LARGEST_COUNT,
  type ZipTreeNode,
} from './zipTree';

export interface UseZipSelectionOptions {
  entries: ZipEntryInfo[];
  allFolderPaths: string[];
  setPatternStatus: (status: { kind: 'info' | 'error'; text: string } | null) => void;
}

export function useZipSelectionAndQuickSelect({
  entries,
  allFolderPaths,
  setPatternStatus,
}: UseZipSelectionOptions) {
  const { t } = useI18n();
  const [selectedPaths, setSelectedPaths] = useState<Set<string>>(() => new Set());
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(() => new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [minSizeMb, setMinSizeMb] = useState('5');
  const [pattern, setPattern] = useState('');
  const [quickSelectNote, setQuickSelectNote] = useState<{
    kind: 'info' | 'error';
    text: string;
  } | null>(null);

  const resetSelectionState = useCallback((clearPattern = true) => {
    setSelectedPaths(new Set());
    setExpandedFolders(new Set());
    setSearchQuery('');
    if (clearPattern) setPattern('');
    setQuickSelectNote(null);
  }, []);

  const toggleFolderExpanded = useCallback((folderPath: string) => {
    setExpandedFolders((prev) => toggleKeyInSet(prev, folderPath));
  }, []);

  const toggleExpandAll = useCallback(() => {
    setExpandedFolders((prev) => {
      const shouldCollapse =
        allFolderPaths.length > 0 && allFolderPaths.every((p) => prev.has(p));
      return shouldCollapse ? new Set() : new Set(allFolderPaths);
    });
  }, [allFolderPaths]);

  const toggleFileSelection = useCallback((path: string) => {
    setSelectedPaths((prev) => toggleKeyInSet(prev, path));
    setQuickSelectNote(null);
  }, []);

  const toggleFolderSelection = useCallback((node: ZipTreeNode) => {
    setSelectedPaths((prev) => toggleFolderSelectionInSet(prev, node));
    setQuickSelectNote(null);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedPaths(new Set());
    setQuickSelectNote(null);
  }, []);

  const expandParentsOf = useCallback((paths: readonly string[]) => {
    if (paths.length === 0) return;
    setExpandedFolders((prev) => expandParentFoldersInSet(prev, paths));
  }, []);

  const applySavedPattern = useCallback(
    (savedPattern: string) => {
      const matched = matchEntriesByPattern(entries, savedPattern);
      setSelectedPaths(new Set(matched));
      expandParentsOf(matched);
      setPatternStatus({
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
    [entries, expandParentsOf, setPatternStatus, t]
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

  return {
    selectedPaths,
    setSelectedPaths,
    expandedFolders,
    setExpandedFolders,
    searchQuery,
    setSearchQuery,
    minSizeMb,
    setMinSizeMb,
    pattern,
    setPattern,
    quickSelectNote,
    setQuickSelectNote,
    resetSelectionState,
    toggleFolderExpanded,
    toggleExpandAll,
    toggleFileSelection,
    toggleFolderSelection,
    clearSelection,
    expandParentsOf,
    applySavedPattern,
    applyLargerThan,
    applyPattern,
    applyTopLargest,
  };
}
