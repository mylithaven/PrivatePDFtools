import { TargetSizeControl } from '../../../components/TargetSizeControl';
import { useI18n } from '../../../i18n';
import type { TargetSizeMode, TargetUnit } from '../../../lib/targetSize';
import type { PdfImageFormat } from '../../../services/pdfService';

const DPI_OPTIONS = [72, 150, 200, 300] as const;

export interface PdfToImagesSettingsPanelProps {
  format: PdfImageFormat;
  dpi: number;
  sizeMode: TargetSizeMode;
  quality: number;
  targetValue: string;
  targetUnit: TargetUnit;
  disabled: boolean;
  onFormatChange: (format: PdfImageFormat) => void;
  onDpiChange: (dpi: number) => void;
  onSizeModeChange: (mode: TargetSizeMode) => void;
  onQualityChange: (quality: number) => void;
  onTargetValueChange: (value: string) => void;
  onTargetUnitChange: (unit: TargetUnit) => void;
}

export function PdfToImagesSettingsPanel({
  format,
  dpi,
  sizeMode,
  quality,
  targetValue,
  targetUnit,
  disabled,
  onFormatChange,
  onDpiChange,
  onSizeModeChange,
  onQualityChange,
  onTargetValueChange,
  onTargetUnitChange,
}: PdfToImagesSettingsPanelProps) {
  const { t } = useI18n();
  const formatLabel =
    format === 'image/png' ? 'PNG' : format === 'image/webp' ? 'WebP' : 'JPG';

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="space-y-[var(--space-2)]">
        <span
          className="block font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('pdfToImages.imageFormatLabel')}
        </span>
        <div
          role="group"
          aria-label={t('pdfToImages.imageFormatLabel')}
          className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          {(
            [
              { id: 'image/jpeg', label: 'JPG' },
              { id: 'image/png', label: 'PNG' },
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

      <div className="space-y-[var(--space-2)]">
        <span
          className="block font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('pdfToImages.dpiLabel')}
        </span>
        <div
          role="group"
          aria-label={t('pdfToImages.dpiAriaLabel')}
          className="grid grid-cols-4 gap-1 rounded-[var(--radius-md)] p-1"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          {DPI_OPTIONS.map((option) => {
            const active = dpi === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                disabled={disabled}
                onClick={() => onDpiChange(option)}
                className="min-h-[44px] rounded-[var(--radius-sm)] px-2 text-[var(--text-sm)] font-medium tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                  color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                  boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {option}
              </button>
            );
          })}
        </div>
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('pdfToImages.dpiHint')}
        </p>
      </div>

      {format === 'image/png' ? (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('pdfToImages.pngLosslessNote')}
        </p>
      ) : (
        <TargetSizeControl
          mode={sizeMode}
          targetValue={targetValue}
          targetUnit={targetUnit}
          disabled={disabled}
          targetLabel={t('pdfToImages.targetLabel')}
          targetHint={t('pdfToImages.targetHint').replace('{format}', formatLabel)}
          placeholder="200"
          onModeChange={onSizeModeChange}
          onTargetValueChange={onTargetValueChange}
          onTargetUnitChange={onTargetUnitChange}
          qualityControls={
            <div className="space-y-[var(--space-2)]">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="pdf-to-img-quality"
                  className="font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {t('pdfToImages.qualityLabel').replace('{format}', formatLabel)}
                </label>
                <span
                  className="tabular-nums font-medium"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {quality}%
                </span>
              </div>
              <input
                id="pdf-to-img-quality"
                type="range"
                min={40}
                max={100}
                step={2}
                value={quality}
                disabled={disabled}
                onChange={(e) => onQualityChange(Number(e.target.value))}
                className="w-full accent-[var(--color-accent)]"
              />
            </div>
          }
        />
      )}
    </div>
  );
}
