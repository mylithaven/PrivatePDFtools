import { useI18n } from '../../../i18n';
import type { WatermarkPosition } from '../../../services/pdfService';
import { WATERMARK_POSITIONS } from './constants';

interface WatermarkSettingsPanelProps {
  enabled: boolean;
  onToggle: () => void;
  text: string;
  onTextChange: (value: string) => void;
  opacity: number;
  onOpacityChange: (value: number) => void;
  size: number;
  onSizeChange: (value: number) => void;
  rotation: number;
  onRotationChange: (value: number) => void;
  position: WatermarkPosition;
  onPositionChange: (position: WatermarkPosition) => void;
  disabled: boolean;
}

export function WatermarkSettingsPanel({
  enabled,
  onToggle,
  text,
  onTextChange,
  opacity,
  onOpacityChange,
  size,
  onSizeChange,
  rotation,
  onRotationChange,
  position,
  onPositionChange,
  disabled,
}: WatermarkSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <div
      className="space-y-[var(--space-3)] border-t pt-[var(--space-5)]"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <div className="flex items-center justify-between gap-[var(--space-3)]">
        <span
          className="font-semibold"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('watermarkPdf.textWatermarkTitle')}
        </span>
        <button
          type="button"
          aria-pressed={enabled}
          disabled={disabled}
          onClick={onToggle}
          className="min-h-[44px] rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: enabled ? 'var(--color-accent-soft)' : 'var(--color-bg)',
            borderColor: enabled ? 'var(--color-accent)' : 'var(--color-border)',
            color: enabled ? 'var(--color-accent)' : 'var(--color-text-muted)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {enabled ? t('watermarkPdf.toggleOn') : t('watermarkPdf.toggleOff')}
        </button>
      </div>

      {enabled && (
        <div className="space-y-[var(--space-3)]">
          <div className="space-y-1">
            <label
              htmlFor="wm-text"
              className="block text-[var(--text-xs)] font-medium"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {t('watermarkPdf.watermarkTextLabel')}
            </label>
            <input
              id="wm-text"
              type="text"
              value={text}
              onChange={(e) => onTextChange(e.target.value)}
              disabled={disabled}
              placeholder={t('watermarkPdf.watermarkTextPlaceholder')}
              className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            />
          </div>

          <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-3">
            <div className="space-y-1">
              <div className="flex justify-between text-[var(--text-xs)]">
                <label htmlFor="wm-opacity" style={{ color: 'var(--color-text)' }}>
                  {t('watermarkPdf.opacityLabel')}
                </label>
                <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {opacity}%
                </span>
              </div>
              <input
                id="wm-opacity"
                type="range"
                min={5}
                max={100}
                step={5}
                value={opacity}
                disabled={disabled}
                onChange={(e) => onOpacityChange(Number(e.target.value))}
                className="w-full accent-[var(--color-accent)]"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[var(--text-xs)]">
                <label htmlFor="wm-size" style={{ color: 'var(--color-text)' }}>
                  {t('watermarkPdf.sizeLabel')}
                </label>
                <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {size} pt
                </span>
              </div>
              <input
                id="wm-size"
                type="range"
                min={12}
                max={120}
                step={2}
                value={size}
                disabled={disabled}
                onChange={(e) => onSizeChange(Number(e.target.value))}
                className="w-full accent-[var(--color-accent)]"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[var(--text-xs)]">
                <label htmlFor="wm-rotation" style={{ color: 'var(--color-text)' }}>
                  {t('watermarkPdf.rotationLabel')}
                </label>
                <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {rotation}°
                </span>
              </div>
              <input
                id="wm-rotation"
                type="range"
                min={-90}
                max={90}
                step={5}
                value={rotation}
                disabled={disabled}
                onChange={(e) => onRotationChange(Number(e.target.value))}
                className="w-full accent-[var(--color-accent)]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <span
              className="block text-[var(--text-xs)] font-medium"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {t('watermarkPdf.positionLabel')}
            </span>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {WATERMARK_POSITIONS.map((option) => {
                const active = position === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    disabled={disabled}
                    onClick={() => onPositionChange(option.id)}
                    className="min-h-[44px] rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                      borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                      color: active ? 'var(--color-accent)' : 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {t(option.labelKey)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
