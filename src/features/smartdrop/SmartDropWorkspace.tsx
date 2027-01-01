import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { localizePath, useI18n } from '../../i18n';
import type { FileKind, FileSubtype, GroupedFileKinds } from '../../lib/fileKinds';
import type { ImageDimensions } from '../../lib/imageDimensions';
import { getLocalizedToolSummary } from '../../lib/hubSeo';
import { matchTools, type SmartMatchedTool } from '../../lib/smartMatch';
import { isModifiedLinkClick } from '../../routes';
import {
  clear as clearHandoffStore,
  setIncoming,
  takeIncoming,
} from '../../services/handoffStore';
import { detectEntryKindByPath } from '../../services/zipExtractService';
import { SmartDropMixedBatchBanner } from './SmartDropMixedBatchBanner';
import { SmartDropSearchHeader } from './SmartDropSearchHeader';
import { ToolPickerQuickActionView } from './ToolPickerQuickActionView';
import { ToolPickerResults } from './ToolPickerResults';
import { ToolPickerSingleFileStep } from './ToolPickerSingleFileStep';
import { ToolPickerZipBanner } from './ToolPickerZipBanner';
import { ZipExtractView } from './ZipExtractView';
import {
  CREATE_ZIP_QUICK_ACTION,
  QUICK_ACTION_FULL_TOOL_PATHS,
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
import { buildHandoffFilesForTool, filterMatchGroupsByQuery } from './toolPickerUtils';
import '../../styles/motion-picker.css';
import '../../styles/motion-zip.css';

export interface SmartDropSubViewInfo {
  active: boolean;
  title?: string;
}

export interface SmartDropQuickActionRequest {
  requestId: number;
  actionId: QuickActionId;
  kind: FileKind;
  files: File[];
}

export interface SmartDropWorkspaceProps {
  grouped: GroupedFileKinds<File>;
  activeKind: FileKind;
  hints?: readonly SmartDropHint[];
  pdfPageCounts?: ReadonlyMap<File, number>;
  imageDimensions?: ReadonlyMap<File, ImageDimensions>;
  quickActionRequest?: SmartDropQuickActionRequest | null;
  onSelectKind: (kind: FileKind) => void;
  onAddFiles: (files: readonly File[]) => void;
  onNavigate: (path: string) => void;
  onSubViewChange?: (info: SmartDropSubViewInfo) => void;
}

/**
 * Right-pane (desktop) / full-screen detail (mobile) workspace for /smartdrop.
 * Reuses ToolPickerResults, ToolPickerSingleFileStep, ToolPickerQuickActionView,
 * ToolPickerZipBanner, and ZipExtractView directly.
 */
export function SmartDropWorkspace({
  grouped,
  activeKind,
  hints = [],
  pdfPageCounts,
  imageDimensions,
  quickActionRequest,
  onSelectKind,
  onAddFiles,
  onNavigate,
  onSubViewChange,
}: SmartDropWorkspaceProps) {
  const { locale, t } = useI18n();
  const prevKindRef = useRef<FileKind>(activeKind);
  const lastQuickActionReqIdRef = useRef<number>(0);

  const [query, setQuery] = useState('');
  const [pendingSingleTool, setPendingSingleTool] = useState<SmartMatchedTool | null>(null);
  const [activeQuickAction, setActiveQuickAction] = useState<QuickActionDefinition | null>(null);
  const [activeQuickActionFiles, setActiveQuickActionFiles] = useState<File[] | null>(null);
  const [activeZipFile, setActiveZipFile] = useState<File | null>(null);
  const [dismissedAutoZip, setDismissedAutoZip] = useState(false);
  const [chainedResult, setChainedResult] = useState<{ files: File[]; kind: 'image' | 'pdf' | 'zip' } | null>(null);

  useEffect(() => {
    if (prevKindRef.current === activeKind) return;
    prevKindRef.current = activeKind;
    setPendingSingleTool(null);
    setActiveQuickAction(null);
    setActiveQuickActionFiles(null);
    setActiveZipFile(null);
    setChainedResult(null);
    setQuery('');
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
    setPendingSingleTool(null);
    setActiveZipFile(null);
    setDismissedAutoZip(true);
    setChainedResult(null);
  }, [activeKind, quickActionRequest]);

  const availableGroups = grouped.groups;
  const allFiles = useMemo(() => availableGroups.flatMap((g) => g.files.map((e) => e.file)), [availableGroups]);
  const zipFiles = useMemo(() => grouped.byKind.zip?.files.map((e) => e.file) ?? [], [grouped]);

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
    if (displayedFiles.length === 0) return matchTools([], 0);
    const baseMatch = matchTools([displayedKind], displayedFiles.length, { subtypes: displayedSubtypes });
    if (chainedResult) return baseMatch;
    const paged = pdfPageCounts ? applyPdfPageCountRanking(baseMatch, displayedFiles, pdfPageCounts) : baseMatch;
    const withGeometry = imageDimensions
      ? applyImageGeometryRanking(paged, displayedFiles, imageDimensions)
      : paged;
    return promoteHintMatchedTools(withGeometry, hints, displayedFiles);
  }, [chainedResult, displayedFiles, displayedKind, displayedSubtypes, hints, imageDimensions, pdfPageCounts]);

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

  const launchTool = (item: SmartMatchedTool, chosenFile?: File) => {
    setIncoming(buildHandoffFilesForTool(displayedFiles, item.singleFileOnly, chosenFile));
    onNavigate(item.tool.path);
  };

  const handleToolClick = (e: MouseEvent<HTMLAnchorElement>, item: SmartMatchedTool) => {
    const needsFileChoice = item.singleFileOnly && displayedFiles.length > 1;
    if (isModifiedLinkClick(e)) {
      if (!needsFileChoice) {
        setIncoming(buildHandoffFilesForTool(displayedFiles, item.singleFileOnly));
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
    const accept =
      resultKind === 'pdf'
        ? 'application/pdf,.pdf'
        : resultKind === 'zip'
          ? '.zip,application/zip'
          : 'image/*';
    const files = takeIncoming(accept, true);
    if (files.length === 0) return;
    setChainedResult({ files, kind: resultKind });
    setActiveQuickAction(null);
    setActiveQuickActionFiles(null);
    setPendingSingleTool(null);
    setQuery('');
  };

  const handleChainZipFiles = (files: File[], kind: 'image' | 'pdf') => {
    setActiveZipFile(null);
    setDismissedAutoZip(true);
    setChainedResult({ files, kind });
    setActiveQuickAction(null);
    setPendingSingleTool(null);
    setQuery('');
  };

  const handleExtractedZipFiles = (files: File[]) => {
    setActiveZipFile(null);
    setDismissedAutoZip(true);
    setChainedResult(null);
    setActiveQuickAction(null);
    setPendingSingleTool(null);
    setQuery('');
    if (files.length > 0) {
      const nextKind = files
        .map((file) => detectEntryKindByPath(file.name))
        .find((k) => k !== 'zip');
      if (nextKind) onSelectKind(nextKind);
    }
    onAddFiles(files);
  };

  const handleEditZip = (zip: File) => {
    setIncoming([zip]);
    onNavigate('/utilities/zip-editor');
  };

  const fullToolPath = activeQuickAction
    ? QUICK_ACTION_FULL_TOOL_PATHS[activeQuickAction.id]
    : null;

  return (
    <section
      aria-label={subViewTitle ?? t('toolPicker.title')}
      className="min-w-0 rounded-[var(--radius-lg)] border p-[var(--space-4)] md:p-[var(--space-5)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      {!inSubView && <SmartDropSearchHeader query={query} onQueryChange={setQuery} />}

      {currentZipFile ? (
        <div className="space-y-[var(--space-3)]">
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            {t('zipExtract.title')}
          </h2>
          <ZipExtractView
            zipFile={currentZipFile}
            onBack={() => {
              setActiveZipFile(null);
              setDismissedAutoZip(true);
            }}
            onExtractedFiles={handleExtractedZipFiles}
            onChainFiles={handleChainZipFiles}
            onEditZip={handleEditZip}
          />
        </div>
      ) : activeQuickAction ? (
        <div className="space-y-[var(--space-4)]">
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            {t(activeQuickAction.titleKey)}
          </h2>
          <ToolPickerQuickActionView
            action={activeQuickAction}
            files={quickActionFiles}
            onBack={() => {
              setActiveQuickAction(null);
              setActiveQuickActionFiles(null);
            }}
            onUseResultInAnotherTool={handleChainQuickActionResult}
            onExtractZip={(zipFile) => {
              setActiveZipFile(zipFile);
              setDismissedAutoZip(false);
            }}
          />
          {fullToolPath && (
            <div className="border-t pt-[var(--space-3)]" style={{ borderColor: 'var(--color-border)' }}>
              <a
                href={localizePath(fullToolPath, locale)}
                onClick={(e) => handleOpenFullTool(e, fullToolPath)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <span>{t('smartDrop.page.openFullTool')}</span>
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      ) : pendingSingleTool ? (
        <div className="space-y-[var(--space-3)]">
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            {t('toolPicker.pickFileTitle').replace(
              '{tool}',
              getLocalizedToolSummary(pendingSingleTool.tool, locale).title
            )}
          </h2>
          <ToolPickerSingleFileStep
            selectedTool={pendingSingleTool}
            files={displayedFiles}
            onBack={() => setPendingSingleTool(null)}
            onSelectFile={(chosen) => launchTool(pendingSingleTool, chosen)}
          />
        </div>
      ) : (
        <>
          {availableGroups.length > 1 && !chainedResult && !query.trim() && (
            <SmartDropMixedBatchBanner
              totalFilesCount={allFiles.length}
              onCreateZipAll={() => {
                setActiveQuickAction(CREATE_ZIP_QUICK_ACTION);
                setActiveQuickActionFiles(allFiles);
              }}
              onPrepareAllFiles={() => setIncoming(allFiles)}
              onNavigate={onNavigate}
            />
          )}
          {displayedKind === 'zip' && !chainedResult && zipFiles.length > 0 && (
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
            visibleGroups={visibleGroups}
            query={query}
            isChainedResult={Boolean(chainedResult)}
            onBackToOriginal={() => {
              clearHandoffStore();
              setChainedResult(null);
            }}
            onClearSearch={() => setQuery('')}
            onToolClick={handleToolClick}
            onSelectQuickAction={(action) => {
              setActiveQuickAction(action);
              setActiveQuickActionFiles(null);
            }}
          />
        </>
      )}
    </section>
  );
}
