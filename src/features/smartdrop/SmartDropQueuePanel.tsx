import { useMemo, type DragEvent, type KeyboardEvent } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  FileArchive,
  File as FileIcon,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Plus,
  Upload,
  X,
} from 'lucide-react';
import { useI18n } from '../../i18n';
import type { DetectedFileEntry, FileKind, GroupedFileKinds } from '../../lib/fileKinds';
import { formatFileSize } from '../../lib/format';
import type { SmartDropUndoReason } from '../../services/smartDropSession';
import { SmartDropHintsRow } from './SmartDropHintsRow';
import { SmartDropUndoNotice } from './SmartDropUndoNotice';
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
  detectingHints: boolean;
  skippedCount: number;
  canUndo?: boolean;
  undoReason?: SmartDropUndoReason | null;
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

function getKindIcon(kind: FileKind | undefined) {
  switch (kind) {
    case 'image':
      return ImageIcon;
    case 'zip':
      return FileArchive;
    case 'xlsx':
      return FileSpreadsheet;
    case 'pdf':
    case 'docx':
    case 'pptx':
    case 'text':
      return FileText;
    default:
      return FileIcon;
  }
}

/**
 * Responsive file-queue panel for /smartdrop:
 * - Desktop (lg+): sticky left column with vertical file list and mini drop strip
 * - Tablet (md): stacked top card with wrapping file chips
 * - Phone (<md): compact summary + horizontally scrollable chips + pill kind tabs
 */
export function SmartDropQueuePanel({
  files,
  entries,
  grouped,
  activeKind,
  onSelectKind,
  detecting,
  hints,
  detectingHints,
  skippedCount,
  canUndo = false,
  undoReason = null,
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

  const totalBytes = useMemo(() => files.reduce((sum, f) => sum + f.size, 0), [files]);
  const kindByFile = useMemo(() => new Map(entries.map((e) => [e.file, e.result.kind])), [entries]);

  const visibleItems = useMemo(() => {
    const indexed = files.map((file, index) => ({ file, index, kind: kindByFile.get(file) }));
    return !activeKind || availableGroups.length <= 1
      ? indexed
      : indexed.filter((item) => item.kind === activeKind);
  }, [activeKind, availableGroups.length, files, kindByFile]);

  const countLabel =
    files.length === 1
      ? t('smartDrop.page.fileCountOne')
      : t('smartDrop.page.fileCountMany').replace('{count}', String(files.length));
  const summaryLine = detecting
    ? t('smartDrop.detecting')
    : `${countLabel} · ${formatFileSize(totalBytes)}`;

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

  return (
    <aside
      aria-label={t('smartDrop.page.queueHeading')}
      className="min-w-0 rounded-[var(--radius-lg)] border p-[var(--space-3)] md:p-[var(--space-4)] lg:sticky lg:top-[calc(var(--nav-height)+var(--space-4))] lg:p-[var(--space-5)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <div className="min-w-0">
          <h2
            className="hidden font-semibold tracking-tight md:block"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
          >
            {t('smartDrop.page.queueHeading')}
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

      {/* 1-step in-memory Undo notice */}
      {canUndo && onUndo && (
        <SmartDropUndoNotice
          canUndo={canUndo}
          undoReason={undoReason}
          onUndo={onUndo}
          className="mt-[var(--space-3)]"
        />
      )}

      {/* Warnings & errors */}
      {(error || capWarning || sizeWarning) && (
        <div className="mt-[var(--space-3)] space-y-[var(--space-2)]">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                color: 'var(--color-error)',
              }}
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

      {/* Kind tabs */}
      {availableGroups.length > 1 && (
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
                  backgroundColor: isSelected
                    ? 'var(--color-accent-soft)'
                    : 'var(--color-bg)',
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

      {/* File chips (phone horizontal scroll / tablet wrap) & vertical list (desktop) */}
      <ul
        className="mt-[var(--space-3)] flex flex-nowrap gap-[var(--space-2)] overflow-x-auto pb-1 md:max-h-[160px] md:flex-wrap md:overflow-y-auto md:pb-0 lg:max-h-[340px] lg:flex-col lg:flex-nowrap lg:gap-0 lg:divide-y lg:overflow-x-hidden lg:pr-0.5"
        style={{ borderColor: 'var(--color-border)' }}
      >
        {visibleItems.map(({ file, index, kind }) => {
          const Icon = getKindIcon(kind);
          return (
            <li
              key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
              className="flex min-w-0 shrink-0 items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border pl-[var(--space-2)] pr-0.5 md:max-w-full lg:w-full lg:rounded-none lg:border-0 lg:bg-transparent lg:py-1.5 lg:pl-0 lg:pr-0"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
              }}
            >
              <Icon
                size={15}
                strokeWidth={1.75}
                className="shrink-0"
                style={{ color: 'var(--color-accent)' }}
                aria-hidden="true"
              />
              <span
                className="max-w-[140px] truncate text-[var(--text-xs)] font-medium sm:max-w-[180px] lg:max-w-none lg:flex-1"
                style={{ color: 'var(--color-text)' }}
                title={file.name}
              >
                {file.name}
              </span>
              <span
                className="shrink-0 tabular-nums text-[11px]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {formatFileSize(file.size)}
              </span>
              <button
                type="button"
                onClick={() => onRemoveFile(index)}
                aria-label={`${t('smartDrop.removeFilePrefix')}${file.name}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 lg:h-9 lg:w-9"
                style={{
                  color: 'var(--color-text-muted)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <X size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      {/* Local smart hints */}
      {(hints.length > 0 || detectingHints || files.length > MAX_HINT_INSPECTION_FILES) && (
        <div className="mt-[var(--space-3)] border-t pt-[var(--space-3)]" style={{ borderColor: 'var(--color-border)' }}>
          <SmartDropHintsRow
            hints={hints}
            detectingHints={detectingHints}
            totalFilesCount={files.length}
            onHintClick={onHintClick}
          />
        </div>
      )}

      {/* Slim dashed mini drop strip (tablet & desktop) */}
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
          isDraggingOverZone
            ? 'sd-drag'
            : 'border-dashed transition-colors duration-150 hover:border-[var(--color-accent)]'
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
