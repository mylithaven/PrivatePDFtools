import { useI18n, type TranslationKey } from '../../../i18n';
import type { WatermarkOutputFormat } from '../../../services/watermarkImageService';
import { FORMAT_OPTIONS } from './constants';

const FORMAT_LABEL_KEYS: Record<WatermarkOutputFormat, TranslationKey> = {
  original: 'imageWatermark.format.original',
  'image/png': 'imageWatermark.format.png',
  'image/jpeg': 'imageWatermark.format.jpg',
  'image/webp': 'imageWatermark.format.webp',
};

export interface OutputOptionsPanelProps {
  outputFormat: WatermarkOutputFormat;
  quality: number;
  showQuality: boolean;
  disabled: boolean;
  onFormatChange: (format: WatermarkOutputFormat) => void;
  onQualityChange: (quality: number) => void;
}

export function OutputOptionsPanel({
  outputFormat,
  quality,
  showQuality,
  disabled,
  onFormatChange,
  onQualityChange,
}: OutputOptionsPanelProps) {
  const { t } = useI18n();

  return (
    <div
      className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
        {t('imageWatermark.outputFormatLabel')}
      </span>
      <div className="flex flex-wrap gap-[var(--space-2)]">
        {FORMAT_OPTIONS.map((fmt) => {
          const active = outputFormat === fmt.id;
          return (
            <button
              key={fmt.id}
              type="button"
              onClick={() => onFormatChange(fmt.id)}
              disabled={disabled}
              aria-pressed={active}
              className="inline-flex min-h-[38px] items-center rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium"
              style={{
                backgroundColor: active ? 'var(--color-accent)' : 'var(--color-bg)',
                borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                color: active ? '#ffffff' : 'var(--color-text)',
              }}
            >
              {t(FORMAT_LABEL_KEYS[fmt.id])}
            </button>
          );
        })}
      </div>
      {showQuality && (
        <div className="space-y-1">
          <label
            htmlFor="wm-quality"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('imageWatermark.qualityLabel')} <span className="tabular-nums">{quality}%</span>
          </label>
          <input
            id="wm-quality"
            type="range"
            min={50}
            max={100}
            step={1}
            value={quality}
            onChange={(e) => onQualityChange(Number(e.target.value))}
            disabled={disabled}
            className="h-2 w-full max-w-xs cursor-pointer accent-[var(--color-accent)]"
          />
        </div>
      )}
    </div>
  );
}
