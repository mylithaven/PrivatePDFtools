import { TargetSizeControl } from '../../../components/TargetSizeControl';
import { useI18n } from '../../../i18n';
import type { TargetSizeMode, TargetUnit } from '../../../lib/targetSize';
import type { CompressImageFormat } from '../../../services/imageService';

export interface ImageCompressSettingsProps {
  format: CompressImageFormat;
  mode: TargetSizeMode;
  quality: number;
  targetValue: string;
  targetUnit: TargetUnit;
  disabled: boolean;
  onFormatChange: (format: CompressImageFormat) => void;
  onModeChange: (mode: TargetSizeMode) => void;
  onQualityChange: (quality: number) => void;
  onTargetValueChange: (value: string) => void;
  onTargetUnitChange: (unit: TargetUnit) => void;
}

export function ImageCompressSettings({
  format,
  mode,
  quality,
  targetValue,
  targetUnit,
  disabled,
  onFormatChange,
  onModeChange,
  onQualityChange,
  onTargetValueChange,
  onTargetUnitChange,
}: ImageCompressSettingsProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="space-y-[var(--space-2)]">
        <span
          className="block font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('imageCompress.outputFormatLabel')}
        </span>
        <div
          role="group"
          aria-label={t('imageCompress.outputFormatLabel')}
          className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          {(
            [
              { id: 'image/jpeg', label: 'JPG' },
              { id: 'image/webp', label: 'WebP' },
            ] as const
          ).map((option) => {
            const active = format === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                disabled={disabled}
                onClick={() => onFormatChange(option.id)}
                className="min-h-[44px] rounded-[var(--radius-sm)] px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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

      <TargetSizeControl
        mode={mode}
        targetValue={targetValue}
        targetUnit={targetUnit}
        disabled={disabled}
        modeLabel={t('imageCompress.compressionModeLabel')}
        qualityModeLabel={t('imageCompress.modeQuality')}
        targetModeLabel={t('imageCompress.modeTarget')}
        targetLabel={t('imageCompress.targetLabel')}
        targetHint={t('imageCompress.targetHint')}
        placeholder="200"
        onModeChange={onModeChange}
        onTargetValueChange={onTargetValueChange}
        onTargetUnitChange={onTargetUnitChange}
        qualityControls={
          <div className="space-y-[var(--space-2)]">
            <div className="flex items-center justify-between">
              <label
                htmlFor="compress-quality"
                className="font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                {t('imageCompress.qualityLabel')}
              </label>
              <span
                className="font-medium tabular-nums"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
              >
                {quality}%
              </span>
            </div>
            <input
              id="compress-quality"
              type="range"
              min={10}
              max={100}
              step={2}
              value={quality}
              disabled={disabled}
              onChange={(e) => onQualityChange(Number(e.target.value))}
              className="min-h-[44px] w-full cursor-pointer accent-[var(--color-accent)]"
            />
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('imageCompress.qualityHint')}
            </p>
          </div>
        }
      />
    </div>
  );
}
