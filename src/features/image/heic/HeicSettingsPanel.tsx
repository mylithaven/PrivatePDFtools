import { TargetSizeControl } from '../../../components/TargetSizeControl';
import { useI18n } from '../../../i18n';
import type { TargetSizeMode, TargetUnit } from '../../../lib/targetSize';
import type { HeicOutputFormat } from '../../../services/heicConverterService';

const FORMAT_OPTIONS: ReadonlyArray<{ id: HeicOutputFormat; label: string }> = [
  { id: 'image/jpeg', label: 'JPG' },
  { id: 'image/png', label: 'PNG' },
  { id: 'image/webp', label: 'WebP' },
];

export interface HeicSettingsPanelProps {
  format: HeicOutputFormat;
  sizeMode: TargetSizeMode;
  quality: number;
  targetValue: string;
  targetUnit: TargetUnit;
  hasAnyHeic: boolean;
  disabled: boolean;
  onFormatChange: (format: HeicOutputFormat) => void;
  onSizeModeChange: (mode: TargetSizeMode) => void;
  onQualityChange: (quality: number) => void;
  onTargetValueChange: (value: string) => void;
  onTargetUnitChange: (unit: TargetUnit) => void;
}

export function HeicSettingsPanel({
  format,
  sizeMode,
  quality,
  targetValue,
  targetUnit,
  hasAnyHeic,
  disabled,
  onFormatChange,
  onSizeModeChange,
  onQualityChange,
  onTargetValueChange,
  onTargetUnitChange,
}: HeicSettingsPanelProps) {
  const { t } = useI18n();
  const isLossy = format === 'image/jpeg' || format === 'image/webp';

  return (
    <div
      className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <fieldset>
        <legend
          className="mb-2 text-[var(--text-xs)] font-semibold uppercase tracking-wide"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {t('imageCompress.outputFormatLabel')}
        </legend>
        <div className="grid grid-cols-3 gap-2">
          {FORMAT_OPTIONS.map((opt) => {
            const active = format === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={disabled}
                aria-pressed={active}
                onClick={() => onFormatChange(opt.id)}
                className="min-h-[44px] rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: active ? 'var(--color-accent)' : 'var(--color-bg)',
                  borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                  color: active ? '#ffffff' : 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {isLossy ? (
        <div className="space-y-[var(--space-3)]">
          <TargetSizeControl
            mode={sizeMode}
            targetValue={targetValue}
            targetUnit={targetUnit}
            disabled={disabled}
            onModeChange={onSizeModeChange}
            onTargetValueChange={onTargetValueChange}
            onTargetUnitChange={onTargetUnitChange}
            qualityControls={
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[var(--text-xs)]">
                  <label
                    htmlFor="heic-quality"
                    className="font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {t('heicConverter.qualityLabel')}
                  </label>
                  <span
                    className="tabular-nums font-semibold"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    {quality}%
                  </span>
                </div>
                <input
                  id="heic-quality"
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={quality}
                  disabled={disabled}
                  onChange={(e) => onQualityChange(Number(e.target.value))}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>
            }
          />
          <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {format === 'image/jpeg'
              ? t('heicConverter.jpgTransparencyHint')
              : t('heicConverter.webpTransparencyHint')}
          </p>
        </div>
      ) : (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('heicConverter.losslessTargetHint')}
        </p>
      )}

      {hasAnyHeic && (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('heicConverter.decoderHint')}
        </p>
      )}

      <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
        {t('heicConverter.limitsHint')}
      </p>
    </div>
  );
}
