import { useI18n } from '../../../i18n';
import { TEXT_COLOR_SWATCHES } from './constants';

export interface TextWatermarkPanelProps {
  text: string;
  color: string;
  disabled: boolean;
  onTextChange: (value: string) => void;
  onColorChange: (value: string) => void;
}

export function TextWatermarkPanel({
  text,
  color,
  disabled,
  onTextChange,
  onColorChange,
}: TextWatermarkPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-3)]">
      <div className="space-y-1.5">
        <label
          htmlFor="wm-text"
          className="block text-[var(--text-sm)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          {t('imageWatermark.textLabel')}
        </label>
        <input
          id="wm-text"
          type="text"
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          disabled={disabled}
          placeholder={t('imageWatermark.textPlaceholder')}
          className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
      </div>

      <div className="flex flex-wrap items-center gap-[var(--space-2)]">
        <span className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('imageWatermark.colorLabel')}
        </span>
        <input
          type="color"
          aria-label={t('imageWatermark.colorAriaLabel')}
          value={color}
          onChange={(e) => onColorChange(e.target.value)}
          disabled={disabled}
          className="h-9 w-11 cursor-pointer rounded-[var(--radius-sm)] border p-0.5"
          style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-bg)' }}
        />
        {TEXT_COLOR_SWATCHES.map((swatch) => (
          <button
            key={swatch}
            type="button"
            aria-label={t('imageWatermark.swatchAriaLabel').replace('{swatch}', swatch)}
            onClick={() => onColorChange(swatch)}
            disabled={disabled}
            className="h-7 w-7 rounded-full border transition-transform hover:scale-105"
            style={{
              backgroundColor: swatch,
              borderColor:
                color.toLowerCase() === swatch ? 'var(--color-accent)' : 'var(--color-border)',
              boxShadow:
                color.toLowerCase() === swatch ? '0 0 0 2px var(--color-accent)' : undefined,
            }}
          />
        ))}
      </div>
    </div>
  );
}
