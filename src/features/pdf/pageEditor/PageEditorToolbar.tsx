import { ArrowLeftRight, RotateCcw, RotateCw } from 'lucide-react';
import { useI18n } from '../../../i18n';

export interface PageEditorToolbarProps {
  pageCount: number;
  isProcessing: boolean;
  onRotateAll: (delta: number) => void;
  onReverseOrder: () => void;
  onRestoreOriginal: () => void;
}

export function PageEditorToolbar({
  pageCount,
  isProcessing,
  onRotateAll,
  onReverseOrder,
  onRestoreOriginal,
}: PageEditorToolbarProps) {
  const { t } = useI18n();

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-2)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <span
        className="px-1.5 tabular-nums"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
      >
        {(pageCount === 1
          ? t('pageEditor.pageCountOne')
          : t('pageEditor.pageCountMany')
        ).replace('{count}', String(pageCount))}
      </span>
      <div className="flex flex-wrap items-center gap-1">
        <button
          type="button"
          onClick={() => onRotateAll(-90)}
          disabled={isProcessing || pageCount === 0}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
          style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
        >
          <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
          <span className="whitespace-nowrap">{t('pageEditor.rotateAllLeft')}</span>
        </button>
        <button
          type="button"
          onClick={() => onRotateAll(90)}
          disabled={isProcessing || pageCount === 0}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
          style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
        >
          <RotateCw size={14} strokeWidth={1.75} aria-hidden="true" />
          <span className="whitespace-nowrap">{t('pageEditor.rotateAllRight')}</span>
        </button>
        <button
          type="button"
          onClick={onReverseOrder}
          disabled={isProcessing || pageCount < 2}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
          style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
        >
          <ArrowLeftRight size={14} strokeWidth={1.75} aria-hidden="true" />
          <span className="whitespace-nowrap">{t('pageEditor.reverse')}</span>
        </button>
        <button
          type="button"
          onClick={onRestoreOriginal}
          disabled={isProcessing}
          className="inline-flex min-h-[40px] items-center rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
          style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
        >
          <span className="whitespace-nowrap">{t('pageEditor.restore')}</span>
        </button>
      </div>
    </div>
  );
}
