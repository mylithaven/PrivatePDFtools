import { useI18n } from '../../../i18n';

export interface BarcodeOptionsPanelProps {
  barWidth: number;
  barHeight: number;
  margin: number;
  displayValue: boolean;
  lineColor: string;
  background: string;
  onBarWidthChange: (value: number) => void;
  onBarHeightChange: (value: number) => void;
  onMarginChange: (value: number) => void;
  onDisplayValueChange: (value: boolean) => void;
  onLineColorChange: (value: string) => void;
  onBackgroundChange: (value: string) => void;
}

export function BarcodeOptionsPanel({
  barWidth,
  barHeight,
  margin,
  displayValue,
  lineColor,
  background,
  onBarWidthChange,
  onBarHeightChange,
  onMarginChange,
  onDisplayValueChange,
  onLineColorChange,
  onBackgroundChange,
}: BarcodeOptionsPanelProps) {
  const { t } = useI18n();

  return (
    <div
      className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[var(--text-xs)]">
            <label htmlFor="bc-width" className="font-medium" style={{ color: 'var(--color-text)' }}>
              {t('barcode.barWidth')}
            </label>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {barWidth} px
            </span>
          </div>
          <input
            id="bc-width"
            type="range"
            min={1}
            max={4}
            step={1}
            value={barWidth}
            onChange={(e) => onBarWidthChange(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[var(--text-xs)]">
            <label htmlFor="bc-height" className="font-medium" style={{ color: 'var(--color-text)' }}>
              {t('barcode.barHeight')}
            </label>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {barHeight} px
            </span>
          </div>
          <input
            id="bc-height"
            type="range"
            min={40}
            max={180}
            step={10}
            value={barHeight}
            onChange={(e) => onBarHeightChange(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[var(--text-xs)]">
            <label htmlFor="bc-margin" className="font-medium" style={{ color: 'var(--color-text)' }}>
              {t('barcode.quietMargin')}
            </label>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {margin} px
            </span>
          </div>
          <input
            id="bc-margin"
            type="range"
            min={4}
            max={24}
            step={2}
            value={margin}
            onChange={(e) => onMarginChange(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <label
          className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          <input
            type="checkbox"
            checked={displayValue}
            onChange={(e) => onDisplayValueChange(e.target.checked)}
            className="h-4 w-4 accent-[var(--color-accent)]"
          />
          <span>{t('barcode.showValue')}</span>
        </label>

        <label className="flex items-center gap-2 text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
          <span>{t('barcode.barsColor')}</span>
          <input
            type="color"
            value={lineColor}
            onChange={(e) => onLineColorChange(e.target.value)}
            className="h-7 w-9 cursor-pointer rounded border"
            style={{ borderColor: 'var(--color-border)' }}
          />
        </label>

        <label className="flex items-center gap-2 text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
          <span>{t('barcode.backgroundColor')}</span>
          <input
            type="color"
            value={background}
            onChange={(e) => onBackgroundChange(e.target.value)}
            className="h-7 w-9 cursor-pointer rounded border"
            style={{ borderColor: 'var(--color-border)' }}
          />
        </label>
      </div>
    </div>
  );
}
