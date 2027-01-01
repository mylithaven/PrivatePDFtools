import { RotateCcw } from 'lucide-react';
import { useI18n } from '../../i18n';
import type { SmartDropUndoReason } from '../../services/smartDropSession';

export interface SmartDropUndoNoticeProps {
  canUndo: boolean;
  undoReason: SmartDropUndoReason | null;
  onUndo: () => void;
  className?: string;
}

/**
 * Compact 1-step in-memory Undo notice shown inside both SmartDropQueuePanel
 * (after removing files or duplicates) and SmartDropEmptyState (after Clear).
 */
export function SmartDropUndoNotice({
  canUndo,
  undoReason,
  onUndo,
  className = '',
}: SmartDropUndoNoticeProps) {
  const { t } = useI18n();
  if (!canUndo) return null;

  const message =
    undoReason === 'clear'
      ? t('smartDrop.undo.clearedNote')
      : t('smartDrop.undo.removedNote');

  return (
    <div
      role="status"
      className={`flex flex-wrap items-center justify-between gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-1.5 text-[var(--text-xs)] ${className}`}
      style={{
        backgroundColor: 'var(--color-bg)',
        borderColor: 'var(--color-border)',
        color: 'var(--color-text-muted)',
      }}
    >
      <span className="leading-snug">{message}</span>
      <button
        type="button"
        onClick={onUndo}
        className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] font-semibold transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none md:min-h-[36px]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-accent)',
          outlineColor: 'var(--color-accent)',
        }}
      >
        <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
        <span>{t('smartDrop.undo.button')}</span>
      </button>
    </div>
  );
}
