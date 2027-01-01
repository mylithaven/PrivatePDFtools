import { useCallback, useRef, useState, type ChangeEvent, type MouseEvent } from 'react';
import { ArrowLeft, Lock, Plus, ShieldCheck, Upload } from 'lucide-react';
import { localizePath, useI18n } from '../../i18n';
import type { FileKind } from '../../lib/fileKinds';
import { isModifiedLinkClick } from '../../routes';
import { clear as clearHandoffStore, setIncoming } from '../../services/handoffStore';
import type { QuickActionId } from './quickActionNaming';
import { getQuickActionTargetForHint, type SmartDropHint } from './smartDropHints';
import { SmartDropEmptyState } from './SmartDropEmptyState';
import { SmartDropQueuePanel } from './SmartDropQueuePanel';
import {
  SmartDropWorkspace,
  type SmartDropChainedResult,
  type SmartDropQuickActionRequest,
  type SmartDropSubViewInfo,
} from './SmartDropWorkspace';
import { useSmartDropZone } from './useSmartDropZone';
import '../../styles/motion-hero.css';

export interface SmartDropPageProps {
  onNavigate: (path: string) => void;
}

/**
 * Dedicated lazy-loaded /smartdrop workspace page.
 * Keeps files strictly in browser memory via smartDropSession (zero storage).
 */
export default function SmartDropPage({ onNavigate }: SmartDropPageProps) {
  const { locale, t } = useI18n();
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedKind, setSelectedKind] = useState<FileKind | null>(null);
  const [subView, setSubView] = useState<SmartDropSubViewInfo>({ active: false });
  const [chainedResult, setChainedResult] = useState<SmartDropChainedResult | null>(null);
  const [quickActionRequest, setQuickActionRequest] =
    useState<SmartDropQuickActionRequest | null>(null);
  const quickActionSeqRef = useRef(0);

  const {
    files,
    entries,
    grouped,
    detecting,
    hints,
    filenameCues,
    filenameCuesEnabled,
    toggleFilenameCues,
    detectingHints,
    pdfPageCounts,
    imageDimensions,
    skippedCount,
    canUndo,
    undoReason,
    error,
    isDraggingOverZone,
    draggedItemCount,
    isPageDragging,
    addFiles,
    removeFile,
    removeIndices,
    clearFiles,
    undoLastChange,
    handleZoneDragOver,
    handleZoneDragLeave,
    handleZoneDrop,
  } = useSmartDropZone({ persistSession: true });

  const availableGroups = grouped?.groups ?? [];
  const activeKind: FileKind | null =
    selectedKind && availableGroups.some((g) => g.kind === selectedKind)
      ? selectedKind
      : (availableGroups[0]?.kind ?? null);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onNavigate(path);
  };

  const openPicker = () => {
    inputRef.current?.click();
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files ? Array.from(e.target.files) : [];
    if (selected.length > 0) {
      addFiles(selected);
    }
    e.target.value = '';
  };

  const handleHintClick = useCallback(
    (hint: SmartDropHint, targetPathOverride?: string) => {
      if (hint.id === 'duplicate-files' && hint.duplicateIndices?.length) {
        removeIndices(hint.duplicateIndices);
        return;
      }
      if (!targetPathOverride) {
        const inlineTarget = getQuickActionTargetForHint(hint.id);
        if (inlineTarget && hint.matchedFiles.length > 0 && grouped) {
          setSelectedKind(inlineTarget.kind);
          quickActionSeqRef.current += 1;
          setQuickActionRequest({
            requestId: quickActionSeqRef.current,
            actionId: inlineTarget.actionId as QuickActionId,
            kind: inlineTarget.kind,
            files: hint.matchedFiles,
            presetTargetKb: inlineTarget.presetTargetKb,
          });
          return;
        }
      }
      const dest = targetPathOverride ?? hint.targetPath;
      if (!dest) return;
      setIncoming(hint.matchedFiles);
      onNavigate(dest);
    },
    [grouped, onNavigate, removeIndices]
  );

  const handleClear = useCallback(() => {
    setSelectedKind(null);
    setSubView({ active: false });
    setChainedResult(null);
    setQuickActionRequest(null);
    clearFiles();
  }, [clearFiles]);

  const handleBackToOriginal = useCallback(() => {
    clearHandoffStore();
    setChainedResult(null);
  }, []);

  const dragLabel =
    draggedItemCount === 1
      ? t('smartDrop.dragAddOne')
      : draggedItemCount !== null && draggedItemCount > 1
        ? t('smartDrop.dragAddMany').replace('{count}', String(draggedItemCount))
        : t('smartDrop.dragAddFiles');

  const hasFiles = files.length > 0;

  return (
    <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--space-4)] py-[var(--space-4)] sm:px-[var(--space-6)] md:py-[var(--space-6)]">
      <input
        ref={inputRef}
        type="file"
        multiple
        onChange={handleInputChange}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      />

      {!hasFiles ? (
        <SmartDropEmptyState
          isDraggingOverZone={isDraggingOverZone}
          dragLabel={dragLabel}
          error={error}
          canUndo={canUndo}
          undoReason={undoReason}
          onUndo={undoLastChange}
          onOpenPicker={openPicker}
          onNavigate={onNavigate}
          onZoneDragOver={handleZoneDragOver}
          onZoneDragLeave={handleZoneDragLeave}
          onZoneDrop={handleZoneDrop}
        />
      ) : (
        <>
          <div className="mb-[var(--space-3)] flex items-center justify-between gap-[var(--space-2)] md:hidden">
            <a
              href={localizePath('/', locale)}
              onClick={(e) => handleLinkClick(e, '/')}
              aria-label={t('smartDrop.page.goHome')}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] border focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <ArrowLeft size={18} strokeWidth={1.75} aria-hidden="true" />
            </a>

            <span
              className="min-w-0 flex-1 truncate text-center font-bold tracking-tight"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
              aria-hidden="true"
            >
              {t('smartDrop.page.heading')}
            </span>

            <button
              type="button"
              onClick={openPicker}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-[var(--radius-md)] px-[var(--space-3)] text-[var(--text-xs)] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <Plus size={15} strokeWidth={2} aria-hidden="true" />
              <span>{t('smartDrop.page.addShort')}</span>
            </button>
          </div>

          <h1 className="sr-only">{t('smartDrop.page.heading')}</h1>

          <div className="mb-[var(--space-4)] hidden items-center justify-between gap-[var(--space-3)] md:flex">
            <nav
              aria-label={t('smartDrop.page.breadcrumbHome')}
              className="flex min-w-0 items-center gap-2 text-[var(--text-xs)]"
            >
              <a
                href={localizePath('/', locale)}
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-flex shrink-0 items-center gap-1.5 underline-offset-2 hover:underline"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>{t('smartDrop.page.breadcrumbHome')}</span>
              </a>
              <span style={{ color: 'var(--color-text-muted)' }} aria-hidden="true">
                /
              </span>
              <span
                className={`shrink-0 ${subView.active ? '' : 'font-semibold'}`}
                style={{ color: subView.active ? 'var(--color-text-muted)' : 'var(--color-text)' }}
              >
                {t('smartDrop.page.heading')}
              </span>
              {subView.active && subView.title && (
                <>
                  <span style={{ color: 'var(--color-text-muted)' }} aria-hidden="true">
                    /
                  </span>
                  <span className="truncate font-semibold" style={{ color: 'var(--color-text)' }}>
                    {subView.title}
                  </span>
                </>
              )}
            </nav>

            <p
              className="inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] py-1.5 text-[var(--text-xs)] font-medium"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <Lock size={13} strokeWidth={1.75} style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
              <span>{t('smartDrop.stayInTab')}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[var(--space-4)] lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)] lg:items-start lg:gap-[var(--space-5)]">
            <div className={subView.active ? 'hidden md:block' : 'block'}>
              <SmartDropQueuePanel
                files={files}
                entries={entries}
                grouped={grouped}
                activeKind={activeKind}
                onSelectKind={setSelectedKind}
                detecting={detecting}
                hints={hints}
                filenameCues={filenameCues}
                filenameCuesEnabled={filenameCuesEnabled}
                onToggleFilenameCues={toggleFilenameCues}
                detectingHints={detectingHints}
                skippedCount={skippedCount}
                canUndo={canUndo}
                undoReason={undoReason}
                chainedResult={chainedResult}
                onBackToOriginal={handleBackToOriginal}
                error={error}
                isDraggingOverZone={isDraggingOverZone}
                draggedItemCount={draggedItemCount}
                onOpenPicker={openPicker}
                onClear={handleClear}
                onUndo={undoLastChange}
                onRemoveFile={removeFile}
                onHintClick={handleHintClick}
                onZoneDragOver={handleZoneDragOver}
                onZoneDragLeave={handleZoneDragLeave}
                onZoneDrop={handleZoneDrop}
              />
            </div>

            {grouped && activeKind && !detecting ? (
              <SmartDropWorkspace
                grouped={grouped}
                activeKind={activeKind}
                hints={hints}
                pdfPageCounts={pdfPageCounts}
                imageDimensions={imageDimensions}
                quickActionRequest={quickActionRequest}
                chainedResult={chainedResult}
                onChainedResultChange={setChainedResult}
                onSelectKind={setSelectedKind}
                onAddFiles={addFiles}
                onNavigate={onNavigate}
                onSubViewChange={setSubView}
              />
            ) : (
              <div
                role="status"
                className="flex min-h-[160px] items-center justify-center rounded-[var(--radius-lg)] border p-[var(--space-6)] text-[var(--text-sm)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-muted)',
                }}
              >
                {t('smartDrop.detecting')}
              </div>
            )}
          </div>

          {!subView.active && (
            <p
              className="mt-[var(--space-4)] flex items-center justify-center gap-1.5 text-[var(--text-xs)] md:hidden"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <ShieldCheck size={14} strokeWidth={1.75} style={{ color: 'var(--color-success)' }} aria-hidden="true" />
              <span>{t('smartDrop.page.privacyShort')}</span>
            </p>
          )}
        </>
      )}

      {isPageDragging && (
        <div
          aria-live="polite"
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-[var(--space-6)]"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.36)',
            backdropFilter: 'blur(3px)',
          }}
        >
          <div
            className="flex max-w-md flex-col items-center rounded-[var(--radius-xl)] border-2 border-dashed px-[var(--space-8)] py-[var(--space-8)] text-center"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-accent)',
            }}
          >
            <span
              className="mb-[var(--space-3)] flex h-12 w-12 items-center justify-center rounded-full"
              style={{
                backgroundColor: 'var(--color-accent-soft)',
                color: 'var(--color-accent)',
              }}
              aria-hidden="true"
            >
              <Upload size={22} strokeWidth={1.75} />
            </span>
            <p className="font-semibold" style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}>
              {t('smartDrop.overlay.title')}
            </p>
            <p className="mt-1" style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
              {t('smartDrop.overlay.hint')}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
