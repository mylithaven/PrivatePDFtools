import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { useI18n } from '../../i18n';
import type { FileKind, FileSubtype, GroupedFileKinds } from '../../lib/fileKinds';
import type { ImageDimensions } from '../../lib/imageDimensions';
import { getLocalizedToolSummary } from '../../lib/hubSeo';
import { matchTools, type SmartMatchedTool } from '../../lib/smartMatch';
import { isModifiedLinkClick } from '../../routes';
import { clear as clearHandoffStore, setIncoming, takeIncoming } from '../../services/handoffStore';
import { detectEntryKindByPath } from '../../services/zipExtractService';
import { SmartDropMixedBatchBanner } from './SmartDropMixedBatchBanner';
import { SmartDropSearchHeader } from './SmartDropSearchHeader';
import { SmartDropWorkspaceQuickAction } from './SmartDropWorkspaceQuickAction';
import { SmartDropSingleFileSubView, SmartDropZipSubView } from './SmartDropWorkspaceSubViews';
import { ToolPickerResults } from './ToolPickerResults';
import { ToolPickerZipBanner } from './ToolPickerZipBanner';
import {
  CREATE_ZIP_QUICK_ACTION,
  findQuickActionById,
  type QuickActionDefinition,
} from './quickActionConfig';
import type { QuickActionId } from './quickActionNaming';
import {
  applyImageGeometryRanking,
  applyPdfPageCountRanking,
  promoteHintMatchedTools,
} from './smartDropHintRanking';
import type { SmartDropHint } from './smartDropHints';
import {
  buildCrossKindMatchResult,
  buildHandoffFilesForTool,
  filterMatchGroupsByQuery,
  getMatchingFilesForTool,
} from './toolPickerUtils';
import '../../styles/motion-picker.css';
import '../../styles/motion-zip.css';

export interface SmartDropSubViewInfo {
  active: boolean;
  title?: string;
}

export interface SmartDropChainedResult {
  files: File[];
  kind: 'image' | 'pdf' | 'zip';
}

export interface SmartDropQuickActionRequest {
  requestId: number;
  actionId: QuickActionId;
  kind: FileKind;
  files: File[];
  presetTargetKb?: number;
}

export interface SmartDropWorkspaceProps {
  grouped: GroupedFileKinds<File>;
  activeKind: FileKind;
  hints?: readonly SmartDropHint[];
  pdfPageCounts?: ReadonlyMap<File, number>;
  imageDimensions?: ReadonlyMap<File, ImageDimensions>;
  quickActionRequest?: SmartDropQuickActionRequest | null;
  chainedResult?: SmartDropChainedResult | null;
  onChainedResultChange?: (next: SmartDropChainedResult | null) => void;
  onSelectKind: (kind: FileKind) => void;
  onAddFiles: (files: readonly File[]) => void;
  onNavigate: (path: string) => void;
  onSubViewChange?: (info: SmartDropSubViewInfo) => void;
}

export function SmartDropWorkspace({
  grouped,
  activeKind,
  hints = [],
  pdfPageCounts,
  imageDimensions,
  quickActionRequest,
  chainedResult: controlledChainedResult,
  onChainedResultChange,
  onSelectKind,
  onAddFiles,
  onNavigate,
  onSubViewChange,
}: SmartDropWorkspaceProps) {
  const { locale, t } = useI18n();
  const prevKindRef = useRef<FileKind>(activeKind);
  const lastQuickActionReqIdRef = useRef<number>(0);

  const [query, setQuery] = useState('');
  const [searchAllKinds, setSearchAllKinds] = useState(false);
  const [pendingSingleTool, setPendingSingleTool] = useState<SmartMatchedTool | null>(null);
  const [activeQuickAction, setActiveQuickAction] = useState<QuickActionDefinition | null>(null);
  const [activeQuickActionFiles, setActiveQuickActionFiles] = useState<File[] | null>(null);
  const [activeQuickActionPresetKb, setActiveQuickActionPresetKb] = useState<number | undefined>();
  const [activeZipFile, setActiveZipFile] = useState<File | null>(null);
  const [dismissedAutoZip, setDismissedAutoZip] = useState(false);
  const [localChainedResult, setLocalChainedResult] = useState<SmartDropChainedResult | null>(null);

  const isChainedControlled = controlledChainedResult !== undefined;
  const chainedResult = isChainedControlled ? controlledChainedResult : localChainedResult;
  const updateChainedResult = (next: SmartDropChainedResult | null) => {
    if (!isChainedControlled) setLocalChainedResult(next);
    onChainedResultChange?.(next);
  };
  const clearQuickAction = () => {
    setActiveQuickAction(null);
    setActiveQuickActionFiles(null);
    setActiveQuickActionPresetKb(undefined);
  };

  useEffect(() => {
    if (prevKindRef.current === activeKind) return;
    prevKindRef.current = activeKind;
    setPendingSingleTool(null);
    clearQuickAction();
    setActiveZipFile(null);
    updateChainedResult(null);
  }, [activeKind]);

  useEffect(() => {
    if (
      !quickActionRequest ||
      quickActionRequest.requestId === lastQuickActionReqIdRef.current ||
      quickActionRequest.kind !== activeKind
    ) {
      return;
    }
    const action = findQuickActionById(quickActionRequest.actionId);
    if (!action) return;
    lastQuickActionReqIdRef.current = quickActionRequest.requestId;
    setActiveQuickAction(action);
    setActiveQuickActionFiles(quickActionRequest.files);
    setActiveQuickActionPresetKb(quickActionRequest.presetTargetKb);
    setPendingSingleTool(null);
    setActiveZipFile(null);
    setDismissedAutoZip(true);
    updateChainedResult(null);
  }, [activeKind, quickActionRequest]);

  const availableGroups = grouped.groups;
  const canSearchAllKinds = availableGroups.length > 1 && !chainedResult;
  const effectiveSearchAllKinds = canSearchAllKinds && searchAllKinds;
  const allFiles = useMemo(() => availableGroups.flatMap((g) => g.files.map((e) => e.file)), [availableGroups]);
  const zipFiles = useMemo(() => grouped.byKind.zip?.files.map((e) => e.file) ?? [], [grouped]);
  const countByKind = useMemo(
    () => new Map<FileKind, number>(availableGroups.map((g) => [g.kind, g.count])),
    [availableGroups]
  );

  const shouldAutoOpenZip =
    !dismissedAutoZip &&
    !chainedResult &&
    !pendingSingleTool &&
    !activeQuickAction &&
    availableGroups.length === 1 &&
    availableGroups[0].kind === 'zip' &&
    zipFiles.length === 1;
  const currentZipFile = activeZipFile ?? (shouldAutoOpenZip ? zipFiles[0] : null);

  const activeFiles = useMemo(
    () => grouped.byKind[activeKind]?.files.map((entry) => entry.file) ?? [],
    [activeKind, grouped]
  );

  const activeSubtypes = useMemo<FileSubtype[]>(() => {
    const entries = grouped.byKind[activeKind]?.files ?? [];
    const seen = new Set<FileSubtype>();
    for (const entry of entries) {
      if (entry.result.subtype) seen.add(entry.result.subtype);
    }
    return Array.from(seen);
  }, [activeKind, grouped]);

  const displayedKind: FileKind = chainedResult ? chainedResult.kind : activeKind;
  const displayedFiles = chainedResult ? chainedResult.files : activeFiles;
  const displayedSubtypes = chainedResult ? undefined : activeSubtypes;

  const matchResult = useMemo(() => {
    if (effectiveSearchAllKinds) {
      const crossMatch = buildCrossKindMatchResult(grouped);
      return promoteHintMatchedTools(crossMatch, hints, allFiles);
    }
    if (displayedFiles.length === 0) return matchTools([], 0);
    const baseMatch = matchTools([displayedKind], displayedFiles.length, { subtypes: displayedSubtypes });
    if (chainedResult) return baseMatch;
    const paged = pdfPageCounts ? applyPdfPageCountRanking(baseMatch, displayedFiles, pdfPageCounts) : baseMatch;
    const withGeometry = imageDimensions
      ? applyImageGeometryRanking(paged, displayedFiles, imageDimensions)
      : paged;
    return promoteHintMatchedTools(withGeometry, hints, displayedFiles);
  }, [
    allFiles,
    chainedResult,
    displayedFiles,
    displayedKind,
    displayedSubtypes,
    effectiveSearchAllKinds,
    grouped,
    hints,
    imageDimensions,
    pdfPageCounts,
  ]);

  const visibleGroups = useMemo(
    () => filterMatchGroupsByQuery(matchResult.groups, query, locale),
    [matchResult.groups, query, locale]
  );

  const subViewTitle = currentZipFile
    ? t('zipExtract.title')
    : activeQuickAction
      ? t(activeQuickAction.titleKey)
      : pendingSingleTool
        ? getLocalizedToolSummary(pendingSingleTool.tool, locale).title
        : undefined;
  const inSubView = Boolean(currentZipFile || activeQuickAction || pendingSingleTool);

  useEffect(() => {
    onSubViewChange?.({ active: inSubView, title: subViewTitle });
  }, [inSubView, onSubViewChange, subViewTitle]);

  const getHandoffPoolForTool = (item: SmartMatchedTool): File[] =>
    effectiveSearchAllKinds
      ? getMatchingFilesForTool(item, grouped, displayedFiles)
      : displayedFiles;

  const launchTool = (item: SmartMatchedTool, chosenFile?: File) => {
    const pool = getHandoffPoolForTool(item);
    setIncoming(buildHandoffFilesForTool(pool, item.singleFileOnly, chosenFile));
    onNavigate(item.tool.path);
  };

  const handleToolClick = (e: MouseEvent<HTMLAnchorElement>, item: SmartMatchedTool) => {
    const pool = getHandoffPoolForTool(item);
    const needsFileChoice = item.singleFileOnly && pool.length > 1;
    if (isModifiedLinkClick(e)) {
      if (!needsFileChoice) {
        setIncoming(buildHandoffFilesForTool(pool, item.singleFileOnly));
      }
      return;
    }
    e.preventDefault();
    if (needsFileChoice) {
      setPendingSingleTool(item);
      return;
    }
    launchTool(item);
  };

  const quickActionFiles = activeQuickActionFiles ?? displayedFiles;

  const handleOpenFullTool = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) {
      setIncoming([...quickActionFiles]);
      return;
    }
    e.preventDefault();
    setIncoming([...quickActionFiles]);
    onNavigate(path);
  };

  const handleChainQuickActionResult = (resultKind: 'image' | 'pdf' | 'zip') => {
    const accept = resultKind === 'pdf' ? 'application/pdf,.pdf' : resultKind === 'zip' ? '.zip,application/zip' : 'image/*';
    const files = takeIncoming(accept, true);
    if (files.length === 0) return;
    updateChainedResult({ files, kind: resultKind });
    clearQuickAction();
    setPendingSingleTool(null);
    setQuery('');
  };

  const handleChainZipFiles = (files: File[], kind: 'image' | 'pdf') => {
    setActiveZipFile(null);
    setDismissedAutoZip(true);
    updateChainedResult({ files, kind });
    clearQuickAction();
    setPendingSingleTool(null);
    setQuery('');
  };

  const handleExtractedZipFiles = (files: File[]) => {
    setActiveZipFile(null);
    setDismissedAutoZip(true);
    updateChainedResult(null);
    clearQuickAction();
    setPendingSingleTool(null);
    setQuery('');
    if (files.length > 0) {
      const nextKind = files.map((file) => detectEntryKindByPath(file.name)).find((k) => k !== 'zip');
      if (nextKind) onSelectKind(nextKind);
    }
    onAddFiles(files);
  };

  const handleEditZip = (zip: File) => {
    setIncoming([zip]);
    onNavigate('/utilities/zip-editor');
  };

  const pendingFiles = pendingSingleTool ? getHandoffPoolForTool(pendingSingleTool) : displayedFiles;

  return (
    <section
      aria-label={subViewTitle ?? t('toolPicker.title')}
      className="min-w-0 rounded-[var(--radius-lg)] border p-[var(--space-4)] md:p-[var(--space-5)]"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      {!inSubView && (
        <SmartDropSearchHeader
          query={query}
          onQueryChange={setQuery}
          canSearchAllKinds={canSearchAllKinds}
          searchAllKinds={effectiveSearchAllKinds}
          onToggleSearchAllKinds={setSearchAllKinds}
        />
      )}

      {currentZipFile ? (
        <SmartDropZipSubView
          zipFile={currentZipFile}
          onBack={() => {
            setActiveZipFile(null);
            setDismissedAutoZip(true);
          }}
          onExtractedFiles={handleExtractedZipFiles}
          onChainFiles={handleChainZipFiles}
          onEditZip={handleEditZip}
        />
      ) : activeQuickAction ? (
        <SmartDropWorkspaceQuickAction
          action={activeQuickAction}
          files={quickActionFiles}
          initialPresetKb={activeQuickActionPresetKb}
          onBack={clearQuickAction}
          onUseResultInAnotherTool={handleChainQuickActionResult}
          onExtractZip={(zipFile) => {
            setActiveZipFile(zipFile);
            setDismissedAutoZip(false);
          }}
          onOpenFullTool={handleOpenFullTool}
        />
      ) : pendingSingleTool ? (
        <SmartDropSingleFileSubView
          selectedTool={pendingSingleTool}
          files={pendingFiles}
          onBack={() => setPendingSingleTool(null)}
          onSelectFile={(chosen) => launchTool(pendingSingleTool, chosen)}
        />
      ) : (
        <>
          {availableGroups.length > 1 && !chainedResult && !query.trim() && (
            <SmartDropMixedBatchBanner
              totalFilesCount={allFiles.length}
              onCreateZipAll={() => {
                setActiveQuickAction(CREATE_ZIP_QUICK_ACTION);
                setActiveQuickActionFiles(allFiles);
                setActiveQuickActionPresetKb(undefined);
              }}
              onPrepareAllFiles={() => setIncoming(allFiles)}
              onNavigate={onNavigate}
            />
          )}
          {displayedKind === 'zip' && !chainedResult && !effectiveSearchAllKinds && zipFiles.length > 0 && (
            <ToolPickerZipBanner
              zipFiles={zipFiles}
              onInspectZip={(file) => {
                setActiveZipFile(file);
                setDismissedAutoZip(false);
              }}
            />
          )}
          <ToolPickerResults
            activeKind={displayedKind}
            activeFilesCount={displayedFiles.length}
            activeSubtypes={displayedSubtypes}
            searchKinds={effectiveSearchAllKinds ? availableGroups.map((g) => g.kind) : undefined}
            countByKind={countByKind}
            totalFilesCount={allFiles.length}
            canSearchAllKinds={canSearchAllKinds}
            searchAllKinds={effectiveSearchAllKinds}
            onEnableSearchAllKinds={() => setSearchAllKinds(true)}
            visibleGroups={visibleGroups}
            query={query}
            isChainedResult={Boolean(chainedResult)}
            onBackToOriginal={() => {
              clearHandoffStore();
              updateChainedResult(null);
            }}
            onClearSearch={() => setQuery('')}
            onToolClick={handleToolClick}
            onSelectQuickAction={(action) => {
              setActiveQuickAction(action);
              setActiveQuickActionPresetKb(undefined);
              const targetFiles = !effectiveSearchAllKinds
                ? null
                : action.kind === 'all'
                  ? allFiles
                  : (grouped.byKind[action.kind]?.files.map((e) => e.file) ?? displayedFiles);
              setActiveQuickActionFiles(targetFiles);
            }}
          />
        </>
      )}
    </section>
  );
}
