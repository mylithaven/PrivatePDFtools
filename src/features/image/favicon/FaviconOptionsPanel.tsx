import { useI18n } from '../../../i18n';
import type { FaviconFitMode } from '../../../services/faviconService';
import { BG_SWATCHES, CHECKER_BG_STYLE } from './faviconUiConstants';

interface FaviconOptionsPanelProps {
  fit: FaviconFitMode;
  onFitChange: (next: FaviconFitMode) => void;
  background: string;
  onBackgroundChange: (next: string) => void;
  customColor: string;
  onCustomColorChange: (next: string) => void;
  paddingPercent: number;
  onPaddingPercentChange: (next: number) => void;
  borderRadiusPercent: number;
  onBorderRadiusPercentChange: (next: number) => void;
  isProcessing: boolean;
}

export function FaviconOptionsPanel({
  fit,
  onFitChange,
  background,
  onBackgroundChange,
  customColor,
  onCustomColorChange,
  paddingPercent,
  onPaddingPercentChange,
  borderRadiusPercent,
  onBorderRadiusPercentChange,
  isProcessing,
}: FaviconOptionsPanelProps) {
  const { t } = useI18n();

  return (
    <div
      className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="grid gap-[var(--space-4)] sm:grid-cols-2 lg:grid-cols-1">
        <div className="space-y-1.5">
          <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('favicon.fitModeLabel')}
          </span>
          <div className="flex flex-wrap gap-[var(--space-2)]">
            {(['contain', 'cover'] as const).map((modeOption) => {
              const active = fit === modeOption;
              return (
                <button
                  key={modeOption}
                  type="button"
                  onClick={() => onFitChange(modeOption)}
                  disabled={isProcessing}
                  aria-pressed={active}
                  className="inline-flex min-h-[38px] items-center rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium"
                  style={{
                    backgroundColor: active ? 'var(--color-accent)' : 'var(--color-bg)',
                    borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                    color: active ? '#ffffff' : 'var(--color-text)',
                  }}
                >
                  {modeOption === 'contain' ? t('favicon.fit.contain') : t('favicon.fit.cover')}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('favicon.backgroundLabel')}
          </span>
          <div className="flex flex-wrap items-center gap-[var(--space-2)]">
            {BG_SWATCHES.map((swatch) => {
              const active = background === swatch.id;
              const swatchLabel = t(swatch.labelKey);
              return (
                <button
                  key={swatch.id}
                  type="button"
                  title={swatchLabel}
                  aria-label={swatchLabel}
                  aria-pressed={active}
                  onClick={() => onBackgroundChange(swatch.id)}
                  disabled={isProcessing}
                  className="h-8 w-8 rounded-[var(--radius-sm)] border"
                  style={{
                    ...(swatch.id === 'transparent'
                      ? CHECKER_BG_STYLE
                      : { backgroundColor: swatch.id }),
                    borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                    boxShadow: active ? '0 0 0 2px var(--color-accent)' : undefined,
                  }}
                />
              );
            })}
            <input
              type="color"
              aria-label={t('favicon.bg.customAria')}
              value={customColor}
              onChange={(e) => onCustomColorChange(e.target.value)}
              disabled={isProcessing}
              className="h-8 w-10 cursor-pointer rounded-[var(--radius-sm)] border p-0.5"
              style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-bg)' }}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-[var(--space-4)] sm:grid-cols-2 lg:grid-cols-1">
        {fit === 'contain' && (
          <div className="space-y-1">
            <label
              htmlFor="fav-padding"
              className="block text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('favicon.paddingLabel')}: <span className="tabular-nums">{paddingPercent}%</span>
            </label>
            <input
              id="fav-padding"
              type="range"
              min={0}
              max={25}
              step={1}
              value={paddingPercent}
              onChange={(e) => onPaddingPercentChange(Number(e.target.value))}
              disabled={isProcessing}
              className="h-2 w-full cursor-pointer accent-[var(--color-accent)]"
            />
          </div>
        )}

        <div className="space-y-1">
          <label
            htmlFor="fav-radius"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('favicon.radiusLabel')}: <span className="tabular-nums">{borderRadiusPercent}%</span>
          </label>
          <input
            id="fav-radius"
            type="range"
            min={0}
            max={50}
            step={1}
            value={borderRadiusPercent}
            onChange={(e) => onBorderRadiusPercentChange(Number(e.target.value))}
            disabled={isProcessing}
            className="h-2 w-full cursor-pointer accent-[var(--color-accent)]"
          />
        </div>
      </div>
    </div>
  );
}
