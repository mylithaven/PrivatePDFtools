import { AlertTriangle } from 'lucide-react';
import { TargetSizeControl } from '../../../components/TargetSizeControl';
import { useI18n } from '../../../i18n';
import type { TargetSizeMode, TargetUnit } from '../../../lib/targetSize';
import { formatSupportsTransparency, type ConvertImageFormat } from '../../../services/imageService';
import { CONVERT_FORMAT_OPTIONS } from './useImageConvert';

export interface ImageConvertSettingsProps {
  format: ConvertImageFormat;
  selectedFormatLabel: string;
  sizeMode: TargetSizeMode;
  quality: number;
  targetValue: string;
  targetUnit: TargetUnit;
  hasAnyTransparency: boolean;
  disabled: boolean;
  onFormatChange: (format: ConvertImageFormat) => void;
  onSizeModeChange: (mode: TargetSizeMode) => void;
  onQualityChange: (quality: number) => void;
  onTargetValueChange: (value: string) => void;
  onTargetUnitChange: (unit: TargetUnit) => void;
}

export function ImageConvertSettings({
  format,
  selectedFormatLabel,
  sizeMode,
  quality,
  targetValue,
  targetUnit,
  hasAnyTransparency,
  disabled,
  onFormatChange,
  onSizeModeChange,
  onQualityChange,
  onTargetValueChange,
  onTargetUnitChange,
}: ImageConvertSettingsProps) {
  const { t } = useI18n();
  const isLossyFormat = format === 'image/jpeg' || format === 'image/webp';
  const willLoseTransparency = hasAnyTransparency && !formatSupportsTransparency(format);

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="space-y-[var(--space-2)]">
        <span
          className="block font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('imageConvert.convertToLabel')}
        </span>
        <div
          role="group"
          aria-label={t('imageConvert.outputFormatAriaLabel')}
          className="grid grid-cols-4 gap-1 rounded-[var(--radius-md)] p-1"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          {CONVERT_FORMAT_OPTIONS.map((option) => {
            const active = format === option.id;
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

      {willLoseTransparency && (
        <div
          role="alert"
          className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-3)] py-[var(--space-2)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            color: 'var(--color-warning)',
            fontSize: 'var(--text-xs)',
          }}
        >
          <AlertTriangle
            size={16}
            strokeWidth={1.75}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p className="leading-snug">
            {t('imageConvert.transparencyWarning').replace('{format}', selectedFormatLabel)}
          </p>
        </div>
      )}

      {isLossyFormat ? (
        <TargetSizeControl
          mode={sizeMode}
          targetValue={targetValue}
          targetUnit={targetUnit}
          disabled={disabled}
          placeholder="200"
          onModeChange={onSizeModeChange}
          onTargetValueChange={onTargetValueChange}
          onTargetUnitChange={onTargetUnitChange}
          qualityControls={
            <div className="space-y-[var(--space-2)]">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="convert-quality"
                  className="font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {t('imageConvert.qualityLabel')}
                </label>
                <span
                  className="font-medium tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {quality}%
                </span>
              </div>
              <input
                id="convert-quality"
                type="range"
                min={20}
                max={100}
                step={2}
                value={quality}
                disabled={disabled}
                onChange={(e) => onQualityChange(Number(e.target.value))}
                className="min-h-[44px] w-full cursor-pointer accent-[var(--color-accent)]"
              />
            </div>
          }
        />
      ) : (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('imageConvert.losslessTargetHint')}
        </p>
      )}
    </div>
  );
}
