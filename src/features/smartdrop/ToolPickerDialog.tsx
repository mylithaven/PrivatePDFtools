import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { AlertTriangle, Plus, Search, X } from 'lucide-react';
import { useI18n } from '../../i18n';
import type { FileKind, FileSubtype, GroupedFileKinds } from '../../lib/fileKinds';
import { getLocalizedToolSummary } from '../../lib/hubSeo';
import { matchTools, type SmartMatchedTool } from '../../lib/smartMatch';
import { isModifiedLinkClick } from '../../routes';
import { clear as clearHandoffStore, setIncoming, takeIncoming } from '../../services/handoffStore';
import { detectEntryKindByPath } from '../../services/zipExtractService';
import { ToolPickerQuickActionView } from './ToolPickerQuickActionView';
import { ToolPickerResults } from './ToolPickerResults';
import { ToolPickerSingleFileStep } from './ToolPickerSingleFileStep';
import { ToolPickerZipBanner } from './ToolPickerZipBanner';
import { ZipExtractView } from './ZipExtractView';
import type { QuickActionDefinition } from './quickActionConfig';
import {
  buildHandoffFilesForTool,
  filterMatchGroupsByQuery,
  getKindTabLabel,
} from './toolPickerUtils';
import '../../styles/motion-picker.css';
import '../../styles/motion-zip.css';

export interface ToolPickerDialogProps {
  open: boolean;
  grouped: GroupedFileKinds<File>;
  skippedCount?: number;
  onClose: () => void;
  onNavigate: (path: string) => void;
  onAddFiles?: (files: File[]) => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ToolPickerDialog({
  open,
  grouped,
  skippedCount = 0,
  onClose,
  onNavigate,
  onAddFiles,
}: ToolPickerDialogProps) {
  const { locale, t } = useI18n();
  const titleId = useId();
  const searchInputId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const addMoreInputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const availableGroups = grouped.groups;
  const [selectedKind, setSelectedKind] = useState<FileKind | null>(
    availableGroups[0]?.kind ?? null
  );
  const [query, setQuery] = useState('');
  const [pendingSingleTool, setPendingSingleTool] = useState<SmartMatchedTool | null>(null);
  const [activeQuickAction, setActiveQuickAction] = useState<QuickActionDefinition | null>(null);
  const [activeZipFile, setActiveZipFile] = useState<File | null>(null);
  const [dismissedAutoZip, setDismissedAutoZip] = useState(false);
  const [chainedResult, setChainedResult] = useState<{
    files: File[];
    kind: 'image' | 'pdf' | 'zip';
  } | null>(null);

  const zipFiles = useMemo(
    () => grouped.byKind.zip?.files.map((entry) => entry.file) ?? [],
    [grouped]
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

  const activeKind: FileKind | null =
    selectedKind && availableGroups.some((g) => g.kind === selectedKind)
      ? selectedKind
      : (availableGroups[0]?.kind ?? null);

  const activeFiles = useMemo(() => {
    if (!activeKind) return [];
    return grouped.byKind[activeKind].files.map((entry) => entry.file);
  }, [activeKind, grouped]);

  const activeSubtypes = useMemo<FileSubtype[]>(() => {
    if (!activeKind) return [];
    const seen = new Set<FileSubtype>();
    for (const entry of grouped.byKind[activeKind].files) {
      if (entry.result.subtype) seen.add(entry.result.subtype);
    }
    return Array.from(seen);
  }, [activeKind, grouped]);

  const displayedKind: FileKind | null = chainedResult ? chainedResult.kind : activeKind;
  const displayedFiles = chainedResult ? chainedResult.files : activeFiles;
  const displayedSubtypes = chainedResult ? undefined : activeSubtypes;

  const matchResult = useMemo(() => {
    if (!displayedKind || displayedFiles.length === 0) {
      return matchTools([], 0);
    }
    return matchTools([displayedKind], displayedFiles.length, {
      subtypes: displayedSubtypes,
    });
  }, [displayedFiles.length, displayedKind, displayedSubtypes]);

  const visibleGroups = useMemo(
    () => filterMatchGroupsByQuery(matchResult.groups, query, locale),
    [matchResult.groups, query, locale]
  );

  useEffect(() => {
    if (!open) {
      setQuery('');
      setPendingSingleTool(null);
      setActiveQuickAction(null);
      setActiveZipFile(null);
      setDismissedAutoZip(false);
      setChainedResult(null);
      setSelectedKind(null);
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      if (searchInputRef.current) {
        searchInputRef.current.focus();
      } else {
        dialogRef.current?.focus();
      }
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null && el.tabIndex >= 0);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const activeEl = document.activeElement as HTMLElement | null;

        if (e.shiftKey && (activeEl === first || !dialogRef.current.contains(activeEl))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && activeEl === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open || !displayedKind) {
    return null;
  }

  const launchTool = (item: SmartMatchedTool, chosenFile?: File) => {
    const handoffFiles = buildHandoffFilesForTool(
      displayedFiles,
      item.singleFileOnly,
      chosenFile
    );
    setIncoming(handoffFiles);
    onClose();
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
      const nextKind = files.map((file) => detectEntryKindByPath(file.name)).find((k) => k !== 'zip');
      if (nextKind) setSelectedKind(nextKind);
    }
    onAddFiles?.(files);
  };

  const handleAddMoreFilesChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files ? Array.from(e.target.files) : [];
    if (selected.length > 0) {
      onAddFiles?.(selected);
    }
    e.target.value = '';
  };

  const handleEditZip = (zip: File) => {
    setIncoming([zip]);
    onClose();
    onNavigate('/utilities/zip-editor');
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const delta = e.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (currentIndex + delta + availableGroups.length) % availableGroups.length;
    const nextKind = availableGroups[nextIndex].kind;
    setSelectedKind(nextKind);
    setPendingSingleTool(null);
    setActiveQuickAction(null);
    setActiveZipFile(null);
    const tabs = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabs?.[nextIndex]?.focus();
  };

  const capWarning =
    skippedCount === 1
      ? t('smartDrop.warning.maxFilesOne')
      : skippedCount > 1
        ? t('smartDrop.warning.maxFilesMany').replace('{count}', String(skippedCount))
        : null;
  const inSubView = Boolean(pendingSingleTool || activeQuickAction || currentZipFile);
  const dialogTitle = currentZipFile
    ? t('zipExtract.title')
    : activeQuickAction
      ? t(activeQuickAction.titleKey)
      : pendingSingleTool
        ? t('toolPicker.pickFileTitle').replace(
            '{tool}',
            getLocalizedToolSummary(pendingSingleTool.tool, locale).title
          )
        : t('toolPicker.title');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-[var(--space-4)]"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="sd-picker-enter flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-[var(--radius-xl)] border shadow-xl focus:outline-none sm:max-h-[84dvh] sm:max-w-2xl sm:rounded-[var(--radius-lg)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div
          className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full sm:hidden"
          style={{ backgroundColor: 'var(--color-border)' }}
          aria-hidden="true"
        />

        <div
          className="flex items-center justify-between gap-[var(--space-3)] border-b px-[var(--space-4)] py-[var(--space-3)]"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <h2
            id={titleId}
            className="min-w-0 truncate font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
          >
            {dialogTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('toolPicker.close')}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
            style={{
              color: 'var(--color-text-muted)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <X size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {!inSubView && !chainedResult && (availableGroups.length > 1 || onAddFiles) && (
          <div
            className="flex flex-wrap items-center justify-between gap-[var(--space-2)] border-b px-[var(--space-4)] py-[var(--space-2)]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            {availableGroups.length > 1 && (
              <div
                role="tablist"
                aria-label={t('toolPicker.tabsAriaLabel')}
                className="flex min-w-0 flex-1 items-center gap-[var(--space-2)] overflow-x-auto"
              >
                {availableGroups.map((group, index) => {
                  const isSelected = group.kind === activeKind;
                  return (
                    <button
                      key={group.kind}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => {
                        setSelectedKind(group.kind);
                        setPendingSingleTool(null);
                        setActiveQuickAction(null);
                        setActiveZipFile(null);
                      }}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
                      style={{
                        backgroundColor: isSelected
                          ? 'var(--color-accent-soft)'
                          : 'var(--color-surface)',
                        borderColor: isSelected ? 'var(--color-accent)' : 'var(--color-border)',
                        color: isSelected ? 'var(--color-accent)' : 'var(--color-text)',
                        outlineColor: 'var(--color-accent)',
                      }}
                    >
                      <span>{getKindTabLabel(group.kind, group.count, t)}</span>
                      <span className="tabular-nums opacity-80">{group.count}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {onAddFiles && (
              <>
                <input
                  ref={addMoreInputRef}
                  type="file"
                  multiple
                  onChange={handleAddMoreFilesChange}
                  className="sr-only"
                  tabIndex={-1}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => addMoreInputRef.current?.click()}
                  className="ml-auto inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[var(--radius-md)] border border-dashed px-[var(--space-3)] text-[var(--text-xs)] font-semibold transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-accent)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <Plus size={15} strokeWidth={2} aria-hidden="true" />
                  <span>{t('toolPicker.addMoreFiles')}</span>
                </button>
              </>
            )}
          </div>
        )}

        {!inSubView && (
          <div
            className="flex items-center gap-[var(--space-2)] border-b px-[var(--space-4)] py-[var(--space-2)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <Search
              size={18}
              strokeWidth={1.75}
              className="shrink-0"
              style={{ color: 'var(--color-text-muted)' }}
              aria-hidden="true"
            />
            <label htmlFor={searchInputId} className="sr-only">
              {t('toolPicker.searchLabel')}
            </label>
            <input
              ref={searchInputRef}
              id={searchInputId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('toolPicker.searchPlaceholder')}
              className="min-h-[44px] w-full bg-transparent text-[var(--text-sm)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              style={{ color: 'var(--color-text)' }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t('toolPicker.clearSearch')}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  color: 'var(--color-text-muted)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <X size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-[var(--space-4)]">
          {!inSubView && !chainedResult && capWarning && (
            <div
              role="alert"
              className="mb-[var(--space-3)] flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-warning)',
              }}
            >
              <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">{capWarning}</p>
            </div>
          )}
          {currentZipFile ? (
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
          ) : activeQuickAction ? (
            <ToolPickerQuickActionView
              action={activeQuickAction}
              files={displayedFiles}
              onBack={() => setActiveQuickAction(null)}
              onUseResultInAnotherTool={handleChainQuickActionResult}
              onExtractZip={(zipFile) => {
                setActiveZipFile(zipFile);
                setDismissedAutoZip(false);
              }}
            />
          ) : pendingSingleTool ? (
            <ToolPickerSingleFileStep
              selectedTool={pendingSingleTool}
              files={displayedFiles}
              onBack={() => setPendingSingleTool(null)}
              onSelectFile={(chosen) => launchTool(pendingSingleTool, chosen)}
            />
          ) : (
            <>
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
                onSelectQuickAction={(action) => setActiveQuickAction(action)}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
