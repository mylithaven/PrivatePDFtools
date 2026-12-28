import { useI18n, type TranslationKey } from '../../../i18n';

const DPI_OPTIONS: ReadonlyArray<{ value: number; label: string; hintKey: TranslationKey }> = [
  { value: 72, label: '72 DPI', hintKey: 'compressPdf.dpiHint.72' },
  { value: 100, label: '100 DPI', hintKey: 'compressPdf.dpiHint.100' },
  { value: 120, label: '120 DPI', hintKey: 'compressPdf.dpiHint.120' },
  { value: 150, label: '150 DPI', hintKey: 'compressPdf.dpiHint.150' },
  { value: 200, label: '200 DPI', hintKey: 'compressPdf.dpiHint.200' },
];

export type CompressPdfMode = 'quality' | 'target';
export type CompressPdfDownloadMode = 'zip' | 'separate';

export interface CompressPdfSettingsProps {
  fileCount: number;
  mode: CompressPdfMode;
  dpi: number;
  quality: number;
  targetValue: string;
  targetUnit: 'kb' | 'mb';
  downloadMode: CompressPdfDownloadMode;
  disabled: boolean;
  onModeChange: (mode: CompressPdfMode) => void;
  onDpiChange: (dpi: number) => void;
  onQualityChange: (quality: number) => void;
  onTargetValueChange: (value: string) => void;
  onTargetUnitChange: (unit: 'kb' | 'mb') => void;
  onDownloadModeChange: (mode: CompressPdfDownloadMode) => void;
}

export function CompressPdfSettings({
  fileCount,
  mode,
  dpi,
  quality,
  targetValue,
  targetUnit,
  downloadMode,
  disabled,
  onModeChange,
  onDpiChange,
  onQualityChange,
  onTargetValueChange,
  onTargetUnitChange,
  onDownloadModeChange,
}: CompressPdfSettingsProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-5)]">
      <div className="space-y-[var(--space-2)]">
        <span
          className="block font-semibold"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('compressPdf.modeLabel')}
        </span>
        <div
          role="group"
          aria-label={t('compressPdf.modeLabel')}
          className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          {([
            { id: 'quality', label: t('compressPdf.modeQuality') },
            { id: 'target', label: t('compressPdf.modeTarget') },
          ] as const).map((option) => {
            const active = mode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                disabled={disabled}
                onClick={() => onModeChange(option.id)}
                className="min-h-[40px] rounded-[var(--radius-sm)] px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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

      {mode === 'quality' ? (
        <>
          <div className="space-y-[var(--space-2)]">
            <span
              className="block font-semibold"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {t('compressPdf.dpiLabel')}
            </span>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
              {DPI_OPTIONS.map((option) => {
                const active = dpi === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    disabled={disabled}
                    onClick={() => onDpiChange(option.value)}
                    className="flex min-h-[48px] flex-col items-center justify-center rounded-[var(--radius-sm)] border px-2 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                      borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                      color: active ? 'var(--color-accent)' : 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    <span className="text-[var(--text-xs)] font-semibold tabular-nums">
                      {option.label}
                    </span>
                    <span
                      className="text-[11px]"
                      style={{
                        color: active ? 'var(--color-accent)' : 'var(--color-text-muted)',
                      }}
                    >
                      {t(option.hintKey)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-[var(--text-sm)]">
              <label
                htmlFor="compress-pdf-quality"
                className="font-semibold"
                style={{ color: 'var(--color-text)' }}
              >
                {t('compressPdf.qualityLabel')}
              </label>
              <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                {quality}%
              </span>
            </div>
            <input
              id="compress-pdf-quality"
              type="range"
              min={20}
              max={95}
              step={5}
              value={quality}
              disabled={disabled}
              onChange={(e) => onQualityChange(Number(e.target.value))}
              className="w-full accent-[var(--color-accent)]"
            />
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('compressPdf.memoryHint')}
            </p>
          </div>
        </>
      ) : (
        <div className="space-y-[var(--space-2)]">
          <label
            htmlFor="compress-pdf-target"
            className="block font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('compressPdf.targetLabel')}
          </label>
          <div className="flex gap-[var(--space-2)]">
            <input
              id="compress-pdf-target"
              type="number"
              min={1}
              step="any"
              inputMode="decimal"
              value={targetValue}
              disabled={disabled}
              onChange={(e) => onTargetValueChange(e.target.value)}
              placeholder="500"
              className="min-h-[44px] min-w-0 flex-1 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            />
            <div
              role="group"
              aria-label={t('compressPdf.targetUnitAriaLabel')}
              className="grid shrink-0 grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
              style={{ backgroundColor: 'var(--color-bg)' }}
            >
              {(['kb', 'mb'] as const).map((unit) => {
                const active = targetUnit === unit;
                return (
                  <button
                    key={unit}
                    type="button"
                    aria-pressed={active}
                    disabled={disabled}
                    onClick={() => onTargetUnitChange(unit)}
                    className="min-h-[36px] rounded-[var(--radius-sm)] px-3 text-[var(--text-xs)] font-semibold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                      color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                      boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {unit}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {t('compressPdf.targetHint')}
          </p>
        </div>
      )}

      {fileCount > 1 && (
        <div className="space-y-[var(--space-2)]">
          <span
            className="block font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('compressPdf.downloadModeLabel')}
          </span>
          <div
            role="group"
            aria-label={t('compressPdf.downloadModeLabel')}
            className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
            style={{ backgroundColor: 'var(--color-bg)' }}
          >
            {([
              { id: 'zip', label: t('compressPdf.downloadModeZip') },
              { id: 'separate', label: t('compressPdf.downloadModeSeparate') },
            ] as const).map((option) => {
              const active = downloadMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  disabled={disabled}
                  onClick={() => onDownloadModeChange(option.id)}
                  className="min-h-[40px] rounded-[var(--radius-sm)] px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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
      )}
    </div>
  );
}
