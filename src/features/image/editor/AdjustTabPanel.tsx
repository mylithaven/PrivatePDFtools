import { useI18n } from '../../../i18n';

export interface AdjustTabPanelProps {
  brightness: number;
  contrast: number;
  grayscale: boolean;
  disabled: boolean;
  onBrightnessChange: (value: number) => void;
  onContrastChange: (value: number) => void;
  onToggleGrayscale: () => void;
}

export function AdjustTabPanel({
  brightness,
  contrast,
  grayscale,
  disabled,
  onBrightnessChange,
  onContrastChange,
  onToggleGrayscale,
}: AdjustTabPanelProps) {
  const { t } = useI18n();
  return (
    <div className="space-y-[var(--space-4)]">
      <div className="space-y-1">
        <div className="flex justify-between text-[var(--text-sm)]">
          <label
            htmlFor="edit-brightness"
            className="font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('imageEditor.adjust.brightness')}
          </label>
          <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
            {brightness}%
          </span>
        </div>
        <input
          id="edit-brightness"
          type="range"
          min={50}
          max={150}
          value={brightness}
          disabled={disabled}
          onChange={(e) => onBrightnessChange(Number(e.target.value))}
          className="w-full accent-[var(--color-accent)]"
        />
      </div>

      <div className="space-y-1">
        <div className="flex justify-between text-[var(--text-sm)]">
          <label
            htmlFor="edit-contrast"
            className="font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('imageEditor.adjust.contrast')}
          </label>
          <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
            {contrast}%
          </span>
        </div>
        <input
          id="edit-contrast"
          type="range"
          min={50}
          max={150}
          value={contrast}
          disabled={disabled}
          onChange={(e) => onContrastChange(Number(e.target.value))}
          className="w-full accent-[var(--color-accent)]"
        />
      </div>

      <button
        type="button"
        aria-pressed={grayscale}
        disabled={disabled}
        onClick={onToggleGrayscale}
        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
        style={{
          backgroundColor: grayscale ? 'var(--color-accent-soft)' : 'var(--color-bg)',
          borderColor: grayscale ? 'var(--color-accent)' : 'var(--color-border)',
          color: grayscale ? 'var(--color-accent)' : 'var(--color-text)',
          outlineColor: 'var(--color-accent)',
        }}
      >
        {grayscale ? t('imageEditor.adjust.grayscaleOn') : t('imageEditor.adjust.grayscaleOff')}
      </button>
    </div>
  );
}
