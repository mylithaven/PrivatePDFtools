import { TargetSizeControl } from '../../../components/TargetSizeControl';
import { useI18n, type TranslationKey } from '../../../i18n';
import type { TargetSizeMode, TargetUnit } from '../../../lib/targetSize';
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
  sizeMode: TargetSizeMode;
  quality: number;
  targetValue: string;
  targetUnit: TargetUnit;
  disabled: boolean;
  onFormatChange: (format: WatermarkOutputFormat) => void;
  onSizeModeChange: (mode: TargetSizeMode) => void;
  onQualityChange: (quality: number) => void;
  onTargetValueChange: (value: string) => void;
  onTargetUnitChange: (unit: TargetUnit) => void;
}

export function OutputOptionsPanel({
  outputFormat,
  sizeMode,
  quality,
  targetValue,
  targetUnit,
  disabled,
  onFormatChange,
  onSizeModeChange,
  onQualityChange,
  onTargetValueChange,
  onTargetUnitChange,
}: OutputOptionsPanelProps) {
  const { t } = useI18n();
  const isLossy = outputFormat === 'image/jpeg' || outputFormat === 'image/webp';

  return (
    <div
      className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="space-y-[var(--space-2)]">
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
                className="inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: active ? 'var(--color-accent)' : 'var(--color-bg)',
                  borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                  color: active ? '#ffffff' : 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t(FORMAT_LABEL_KEYS[fmt.id])}
              </button>
            );
          })}
        </div>
      </div>

      {isLossy ? (
        <TargetSizeControl
          mode={sizeMode}
          targetValue={targetValue}
          targetUnit={targetUnit}
          disabled={disabled}
          onModeChange={onSizeModeChange}
          onTargetValueChange={onTargetValueChange}
          onTargetUnitChange={onTargetUnitChange}
          qualityControls={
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
          }
        />
      ) : (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('imageWatermark.losslessOrOriginalHint')}
        </p>
      )}
    </div>
  );
}
