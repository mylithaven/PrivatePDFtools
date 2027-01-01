import { useEffect, useMemo, useState, type DragEvent, type KeyboardEvent } from 'react';
import { AlertCircle, AlertTriangle, Plus, Upload } from 'lucide-react';
import { useI18n } from '../../i18n';
import type { DetectedFileEntry, FileKind, GroupedFileKinds } from '../../lib/fileKinds';
import { formatFileSize } from '../../lib/format';
import type { SmartDropUndoReason } from '../../services/smartDropSession';
import {
  SmartDropChainedQueueBanner,
  type QueuePanelPreviewMode,
} from './SmartDropChainedQueueBanner';
import { SmartDropHintsRow } from './SmartDropHintsRow';
import { SmartDropQueueFileList } from './SmartDropQueueFileList';
import { SmartDropUndoNotice } from './SmartDropUndoNotice';
import type { SmartDropChainedResult } from './SmartDropWorkspace';
import { MAX_HINT_INSPECTION_FILES, type SmartDropHint } from './smartDropHints';
import { formatSmartDropSizeWarning } from './smartDropUtils';
import { getKindTabLabel } from './toolPickerUtils';

export interface SmartDropQueuePanelProps {
  files: File[];
  entries: Array<DetectedFileEntry<File>>;
  grouped: GroupedFileKinds<File> | null;
  activeKind: FileKind | null;
  onSelectKind: (kind: FileKind) => void;
  detecting: boolean;
  hints: SmartDropHint[];
  filenameCues?: SmartDropHint[];
  filenameCuesEnabled?: boolean;
  onToggleFilenameCues?: (enabled: boolean) => void;
  detectingHints: boolean;
  skippedCount: number;
  canUndo?: boolean;
  undoReason?: SmartDropUndoReason | null;
  chainedResult?: SmartDropChainedResult | null;
  onBackToOriginal?: () => void;
  error: string | null;
  isDraggingOverZone: boolean;
  draggedItemCount: number | null;
  onOpenPicker: () => void;
  onClear: () => void;
  onUndo?: () => void;
  onRemoveFile: (index: number) => void;
  onHintClick: (hint: SmartDropHint, targetPathOverride?: string) => void;
  onZoneDragOver: (e: DragEvent<HTMLDivElement>) => void;
  onZoneDragLeave: (e: DragEvent<HTMLDivElement>) => void;
  onZoneDrop: (e: DragEvent<HTMLDivElement>) => void;
}

export function SmartDropQueuePanel({
  files,
  entries,
  grouped,
  activeKind,
  onSelectKind,
  detecting,
  hints,
  filenameCues = [],
  filenameCuesEnabled = false,
  onToggleFilenameCues,
  detectingHints,
  skippedCount,
  canUndo = false,
  undoReason = null,
  chainedResult = null,
  onBackToOriginal,
  error,
  isDraggingOverZone,
  draggedItemCount,
  onOpenPicker,
  onClear,
  onUndo,
  onRemoveFile,
  onHintClick,
  onZoneDragOver,
  onZoneDragLeave,
  onZoneDrop,
}: SmartDropQueuePanelProps) {
  const { t } = useI18n();
  const availableGroups = grouped?.groups ?? [];
  const [queuePreview, setQueuePreview] = useState<QueuePanelPreviewMode>('chained');

  useEffect(() => {
    setQueuePreview('chained');
  }, [chainedResult]);

  const showingChainedPreview = Boolean(
    chainedResult && chainedResult.files.length > 0 && queuePreview === 'chained'
  );
  const activePreviewFiles = showingChainedPreview && chainedResult ? chainedResult.files : files;
  const totalBytes = useMemo(
    () => activePreviewFiles.reduce((sum, f) => sum + f.size, 0),
    [activePreviewFiles]
  );
  const kindByFile = useMemo(() => new Map(entries.map((e) => [e.file, e.result.kind])), [entries]);

  const visibleItems = useMemo(() => {
    if (showingChainedPreview && chainedResult) {
      return chainedResult.files.map((file, index) => ({
        file,
        index,
        kind: chainedResult.kind as FileKind,
        removable: false,
      }));
    }
    const indexed = files.map((file, index) => ({
      file,
      index,
      kind: kindByFile.get(file),
      removable: true,
    }));
    return !activeKind || availableGroups.length <= 1
      ? indexed
      : indexed.filter((item) => item.kind === activeKind);
  }, [activeKind, availableGroups.length, chainedResult, files, kindByFile, showingChainedPreview]);

  const countLabel =
    activePreviewFiles.length === 1
      ? t('smartDrop.page.fileCountOne')
      : t('smartDrop.page.fileCountMany').replace('{count}', String(activePreviewFiles.length));
  const summaryLine =
    detecting && !showingChainedPreview ? t('smartDrop.detecting') : `${countLabel} · ${formatFileSize(totalBytes)}`;

  const sizeWarning = formatSmartDropSizeWarning(files, t);
  const capWarning =
    skippedCount === 1
      ? t('smartDrop.warning.maxFilesOne')
      : skippedCount > 1
        ? t('smartDrop.warning.maxFilesMany').replace('{count}', String(skippedCount))
        : null;

  const dragLabel =
    draggedItemCount === 1
      ? t('smartDrop.dragAddOne')
      : draggedItemCount !== null && draggedItemCount > 1
        ? t('smartDrop.dragAddMany').replace('{count}', String(draggedItemCount))
        : t('smartDrop.page.dropMoreHint');

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const delta = e.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (currentIndex + delta + availableGroups.length) % availableGroups.length;
    onSelectKind(availableGroups[nextIndex].kind);
    const tabs = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabs?.[nextIndex]?.focus();
  };

  const showHintsBlock =
    !showingChainedPreview &&
    (hints.length > 0 ||
      filenameCues.length > 0 ||
      detectingHints ||
      files.length > MAX_HINT_INSPECTION_FILES ||
      Boolean(onToggleFilenameCues));

  return (
    <aside
      aria-label={t('smartDrop.page.queueHeading')}
      className="min-w-0 rounded-[var(--radius-lg)] border p-[var(--space-3)] md:p-[var(--space-4)] lg:sticky lg:top-[calc(var(--nav-height)+var(--space-4))] lg:p-[var(--space-5)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <div className="min-w-0">
          <h2
            className="hidden font-semibold tracking-tight md:block"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
          >
            {showingChainedPreview ? t('smartDrop.chained.queueHeading') : t('smartDrop.page.queueHeading')}
          </h2>
          <p
            className="tabular-nums text-[var(--text-xs)] font-medium md:mt-0.5"
            style={{ color: 'var(--color-text-muted)' }}
          >
            {summaryLine}
          </p>
        </div>

        <div className="flex items-center gap-[var(--space-2)]">
          <button
            type="button"
            onClick={onOpenPicker}
            className="hidden min-h-[40px] shrink-0 items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none md:inline-flex"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <Plus size={14} strokeWidth={2} aria-hidden="true" />
            <span>{t('smartDrop.page.addShort')}</span>
          </button>
          <button
            type="button"
            onClick={onClear}
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none md:min-h-[40px]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {t('smartDrop.clear')}
          </button>
        </div>
      </div>

      {canUndo && onUndo && (
        <SmartDropUndoNotice canUndo={canUndo} undoReason={undoReason} onUndo={onUndo} className="mt-[var(--space-3)]" />
      )}

      {chainedResult && chainedResult.files.length > 0 && onBackToOriginal && (
        <SmartDropChainedQueueBanner
          chainedCount={chainedResult.files.length}
          originalCount={files.length}
          previewMode={queuePreview}
          onChangePreviewMode={setQueuePreview}
          onBackToOriginal={onBackToOriginal}
        />
      )}

      {(error || capWarning || sizeWarning) && !showingChainedPreview && (
        <div className="mt-[var(--space-3)] space-y-[var(--space-2)]">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
              style={{ backgroundColor: 'var(--color-error-soft)', color: 'var(--color-error)' }}
            >
              <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">{error}</p>
            </div>
          )}

          {(capWarning || sizeWarning) && (
            <div
              role="alert"
              className="space-y-1 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-warning)',
              }}
            >
              {capWarning && (
                <div className="flex items-start gap-[var(--space-2)]">
                  <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="leading-snug">{capWarning}</p>
                </div>
              )}
              {sizeWarning && (
                <div className="flex items-start gap-[var(--space-2)]">
                  <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="leading-snug">{sizeWarning.message}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {!showingChainedPreview && availableGroups.length > 1 && (
        <div
          role="tablist"
          aria-label={t('toolPicker.tabsAriaLabel')}
          className="mt-[var(--space-3)] flex items-center gap-[var(--space-2)] overflow-x-auto pb-0.5 lg:grid lg:grid-cols-2 lg:overflow-visible"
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
                onClick={() => onSelectKind(group.kind)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none lg:min-h-[40px]"
                style={{
                  backgroundColor: isSelected ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                  borderColor: isSelected ? 'var(--color-accent)' : 'var(--color-border)',
                  color: isSelected ? 'var(--color-accent)' : 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <span className="truncate">{getKindTabLabel(group.kind, group.count, t)}</span>
                <span className="tabular-nums opacity-80">· {group.count}</span>
              </button>
            );
          })}
        </div>
      )}

      <SmartDropQueueFileList items={visibleItems} onRemoveFile={onRemoveFile} />

      {showHintsBlock && (
        <div className="mt-[var(--space-3)] space-y-[var(--space-2)] border-t pt-[var(--space-3)]" style={{ borderColor: 'var(--color-border)' }}>
          <SmartDropHintsRow
            hints={hints}
            filenameCues={filenameCues}
            detectingHints={detectingHints}
            totalFilesCount={files.length}
            onHintClick={onHintClick}
          />
          {onToggleFilenameCues && (
            <div className="pt-0.5">
              <label
                className="inline-flex min-h-[44px] cursor-pointer select-none items-start gap-2 text-[var(--text-xs)]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <input
                  type="checkbox"
                  checked={filenameCuesEnabled}
                  onChange={(e) => onToggleFilenameCues(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-accent)]"
                />
                <span className="leading-snug">
                  <span className="font-medium" style={{ color: 'var(--color-text)' }}>
                    {t('smartDrop.cues.toggleLabel')}
                  </span>{' '}
                  <span className="opacity-85">· {t('smartDrop.cues.toggleHint')}</span>
                </span>
              </label>
            </div>
          )}
        </div>
      )}

      <div
        role="button"
        tabIndex={0}
        onClick={onOpenPicker}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenPicker();
          }
        }}
        onDragOver={onZoneDragOver}
        onDragLeave={onZoneDragLeave}
        onDrop={onZoneDrop}
        className={`mt-[var(--space-4)] hidden min-h-[54px] w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-center text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 md:flex ${
          isDraggingOverZone ? 'sd-drag' : 'border-dashed transition-colors duration-150 hover:border-[var(--color-accent)]'
        }`}
        style={
          isDraggingOverZone
            ? { outlineColor: 'var(--color-accent)', color: 'var(--color-accent)' }
            : {
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
                outlineColor: 'var(--color-accent)',
              }
        }
      >
        <Upload size={15} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
        <span className="truncate">{isDraggingOverZone ? dragLabel : t('smartDrop.page.dropMoreHint')}</span>
      </div>
    </aside>
  );
}
