import { Lock, Unlock } from 'lucide-react';
import { TargetSizeControl } from '../../../components/TargetSizeControl';
import { useI18n } from '../../../i18n';
import type { TargetSizeMode, TargetUnit } from '../../../lib/targetSize';
import { RESIZE_PRESETS, type ResizeFormat, type ResizeMode } from './resizeHelpers';

export interface ImageResizeSettingsProps {
  mode: ResizeMode;
  keepAspect: boolean;
  targetWidth: string;
  targetHeight: string;
  percentage: number;
  selectedPresetId: string;
  format: ResizeFormat;
  sizeMode: TargetSizeMode;
  quality: number;
  targetValue: string;
  targetUnit: TargetUnit;
  refOrigW: number | null;
  refOrigH: number | null;
  disabled: boolean;
  onModeChange: (mode: ResizeMode) => void;
  onKeepAspectToggle: () => void;
  onWidthChange: (value: string) => void;
  onHeightChange: (value: string) => void;
  onPercentageChange: (value: number) => void;
  onPresetChange: (id: string) => void;
  onFormatChange: (format: ResizeFormat) => void;
  onSizeModeChange: (mode: TargetSizeMode) => void;
  onQualityChange: (quality: number) => void;
  onTargetValueChange: (value: string) => void;
  onTargetUnitChange: (unit: TargetUnit) => void;
}

export function ImageResizeSettings({
  mode,
  keepAspect,
  targetWidth,
  targetHeight,
  percentage,
  selectedPresetId,
  format,
  sizeMode,
  quality,
  targetValue,
  targetUnit,
  refOrigW,
  refOrigH,
  disabled,
  onModeChange,
  onKeepAspectToggle,
  onWidthChange,
  onHeightChange,
  onPercentageChange,
  onPresetChange,
  onFormatChange,
  onSizeModeChange,
  onQualityChange,
  onTargetValueChange,
  onTargetUnitChange,
}: ImageResizeSettingsProps) {
  const { t } = useI18n();
  const isLossyFormat = format === 'image/jpeg' || format === 'image/webp';
  const percentPreview =
    refOrigW && refOrigH
      ? `${Math.max(1, Math.round(refOrigW * (percentage / 100)))}×${Math.max(1, Math.round(refOrigH * (percentage / 100)))} px`
      : null;

  return (
    <div className="space-y-[var(--space-4)]">
      <div
        role="group"
        aria-label={t('imageResize.modeAriaLabel')}
        className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
        style={{ backgroundColor: 'var(--color-bg)' }}
      >
        {(
          [
            { id: 'dimensions', label: t('imageResize.modePixels') },
            { id: 'percent', label: t('imageResize.modePercent') },
            { id: 'presets', label: t('imageResize.modePresets') },
          ] as const
        ).map((option) => {
          const active = mode === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              disabled={disabled}
              onClick={() => onModeChange(option.id)}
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

      {mode === 'dimensions' && (
        <div className="space-y-[var(--space-3)]">
          <div className="grid grid-cols-2 gap-[var(--space-3)]">
            <div className="space-y-1">
              <label
                htmlFor="resize-width"
                className="block font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
              >
                {t('imageResize.widthLabel')}
              </label>
              <input
                id="resize-width"
                type="number"
                min={1}
                max={16000}
                inputMode="numeric"
                value={targetWidth}
                disabled={disabled}
                onChange={(e) => onWidthChange(e.target.value)}
                className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>
            <div className="space-y-1">
              <label
                htmlFor="resize-height"
                className="block font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
              >
                {t('imageResize.heightLabel')}
              </label>
              <input
                id="resize-height"
                type="number"
                min={1}
                max={16000}
                inputMode="numeric"
                value={targetHeight}
                disabled={disabled}
                onChange={(e) => onHeightChange(e.target.value)}
                className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>
          </div>

          <button
            type="button"
            aria-pressed={keepAspect}
            disabled={disabled}
            onClick={onKeepAspectToggle}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] px-1 text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              color: keepAspect ? 'var(--color-accent)' : 'var(--color-text-muted)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {keepAspect ? (
              <Lock size={15} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Unlock size={15} strokeWidth={1.75} aria-hidden="true" />
            )}
            <span>{t('imageResize.keepAspect')}</span>
          </button>
        </div>
      )}

      {mode === 'percent' && (
        <div className="space-y-[var(--space-2)]">
          <div className="flex items-center justify-between">
            <label
              htmlFor="resize-percent"
              className="font-medium"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {t('imageResize.scaleLabel')}
            </label>
            <span
              className="tabular-nums font-medium"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
            >
              {percentage}%{percentPreview ? ` · ${percentPreview}` : ''}
            </span>
          </div>
          <input
            id="resize-percent"
            type="range"
            min={10}
            max={200}
            step={5}
            value={percentage}
            disabled={disabled}
            onChange={(e) => onPercentageChange(Number(e.target.value))}
            className="min-h-[44px] w-full cursor-pointer accent-[var(--color-accent)]"
          />
        </div>
      )}

      {mode === 'presets' && (
        <div className="grid grid-cols-2 gap-[var(--space-2)] sm:grid-cols-3">
          {RESIZE_PRESETS.map((preset) => {
            const active = selectedPresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                disabled={disabled}
                onClick={() => onPresetChange(preset.id)}
                className="flex min-h-[60px] flex-col items-start justify-center rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                  borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <span
                  className="font-semibold"
                  style={{
                    color: active ? 'var(--color-accent)' : 'var(--color-text)',
                    fontSize: 'var(--text-sm)',
                  }}
                >
                  {t(preset.labelKey)}
                </span>
                <span
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {preset.width}×{preset.height}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div
        className="space-y-[var(--space-4)] border-t pt-[var(--space-4)]"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div className="space-y-[var(--space-2)]">
          <span
            className="block font-medium"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('imageResize.outputFormatLabel')}
          </span>
          <div
            role="group"
            aria-label={t('imageResize.outputFormatLabel')}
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
                    htmlFor="resize-quality"
                    className="font-medium"
                    style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                  >
                    {t('imageResize.qualityLabel')}
                  </label>
                  <span
                    className="font-medium tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {quality}%
                  </span>
                </div>
                <input
                  id="resize-quality"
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
            {t('imageResize.losslessTargetHint')}
          </p>
        )}
      </div>
    </div>
  );
}
