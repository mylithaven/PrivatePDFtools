import { FlipHorizontal2, FlipVertical2, RotateCcw, RotateCw } from 'lucide-react';
import { useI18n } from '../../../i18n';

export interface TransformTabPanelProps {
  flipX: boolean;
  flipY: boolean;
  disabled: boolean;
  onRotate: (delta: number) => void;
  onToggleFlipX: () => void;
  onToggleFlipY: () => void;
}

export function TransformTabPanel({
  flipX,
  flipY,
  disabled,
  onRotate,
  onToggleFlipX,
  onToggleFlipY,
}: TransformTabPanelProps) {
  const { t } = useI18n();
  return (
    <div className="grid grid-cols-2 gap-[var(--space-2)] sm:grid-cols-4">
      <button
        type="button"
        onClick={() => onRotate(-90)}
        disabled={disabled}
        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-text)',
          outlineColor: 'var(--color-accent)',
        }}
      >
        <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
        <span>{t('imageEditor.transform.left')}</span>
      </button>
      <button
        type="button"
        onClick={() => onRotate(90)}
        disabled={disabled}
        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-text)',
          outlineColor: 'var(--color-accent)',
        }}
      >
        <RotateCw size={16} strokeWidth={1.75} aria-hidden="true" />
        <span>{t('imageEditor.transform.right')}</span>
      </button>
      <button
        type="button"
        aria-pressed={flipX}
        onClick={onToggleFlipX}
        disabled={disabled}
        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
        style={{
          backgroundColor: flipX ? 'var(--color-accent-soft)' : 'var(--color-bg)',
          borderColor: flipX ? 'var(--color-accent)' : 'var(--color-border)',
          color: flipX ? 'var(--color-accent)' : 'var(--color-text)',
          outlineColor: 'var(--color-accent)',
        }}
      >
        <FlipHorizontal2 size={16} strokeWidth={1.75} aria-hidden="true" />
        <span>{t('imageEditor.transform.flipH')}</span>
      </button>
      <button
        type="button"
        aria-pressed={flipY}
        onClick={onToggleFlipY}
        disabled={disabled}
        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
        style={{
          backgroundColor: flipY ? 'var(--color-accent-soft)' : 'var(--color-bg)',
          borderColor: flipY ? 'var(--color-accent)' : 'var(--color-border)',
          color: flipY ? 'var(--color-accent)' : 'var(--color-text)',
          outlineColor: 'var(--color-accent)',
        }}
      >
        <FlipVertical2 size={16} strokeWidth={1.75} aria-hidden="true" />
        <span>{t('imageEditor.transform.flipV')}</span>
      </button>
    </div>
  );
}
