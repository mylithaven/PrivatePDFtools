import { useI18n } from '../../../i18n';
import type { StripMetadataFormat } from '../../../services/exifService';

const FORMAT_OPTIONS: ReadonlyArray<{ id: StripMetadataFormat; label: string }> = [
  { id: 'image/jpeg', label: 'JPG' },
  { id: 'image/png', label: 'PNG' },
  { id: 'image/webp', label: 'WebP' },
];

export interface MetadataSettingsPanelProps {
  outputFormat: StripMetadataFormat;
  quality: number;
  disabled: boolean;
  onFormatChange: (format: StripMetadataFormat) => void;
  onQualityChange: (quality: number) => void;
}

export function MetadataSettingsPanel({
  outputFormat,
  quality,
  disabled,
  onFormatChange,
  onQualityChange,
}: MetadataSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="space-y-[var(--space-2)]">
        <span
          className="block font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('imageMetadata.outputFormatLabel')}
        </span>
        <div
          role="group"
          aria-label={t('imageMetadata.outputFormatAriaLabel')}
          className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          {FORMAT_OPTIONS.map((option) => {
            const active = outputFormat === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                disabled={disabled}
                onClick={() => onFormatChange(option.id)}
                className="min-h-[44px] rounded-[var(--radius-sm)] px-2 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                  color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                  boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {outputFormat !== 'image/png' && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[var(--text-sm)]">
            <label htmlFor="meta-quality" className="font-medium" style={{ color: 'var(--color-text)' }}>
              {t('imageMetadata.qualityLabel')}
            </label>
            <span className="tabular-nums text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {quality}%
            </span>
          </div>
          <input
            id="meta-quality"
            type="range"
            min={60}
            max={100}
            step={2}
            value={quality}
            disabled={disabled}
            onChange={(e) => onQualityChange(Number(e.target.value))}
            className="min-h-[44px] w-full cursor-pointer accent-[var(--color-accent)]"
          />
        </div>
      )}

      <p className="text-[var(--text-xs)] leading-snug" style={{ color: 'var(--color-text-muted)' }}>
        {t('imageMetadata.howItWorks')}
      </p>
    </div>
  );
}
