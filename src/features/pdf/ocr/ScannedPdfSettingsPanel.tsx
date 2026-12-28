import { useI18n } from '../../../i18n';
import { DPI_OPTIONS } from './scannedPdfOcrConfig';

export interface ScannedPdfSettingsPanelProps {
  dpi: number;
  pageCount: number;
  includePageHeaders: boolean;
  isProcessing: boolean;
  localizedLangName: string;
  onDpiChange: (nextDpi: number) => void;
  onTogglePageHeaders: () => void;
}

export function ScannedPdfSettingsPanel({
  dpi,
  pageCount,
  includePageHeaders,
  isProcessing,
  localizedLangName,
  onDpiChange,
  onTogglePageHeaders,
}: ScannedPdfSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="space-y-[var(--space-2)]">
        <span
          className="block font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('pdfOcr.resolutionLabel')}
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          {DPI_OPTIONS.map((option) => {
            const active = dpi === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                disabled={isProcessing}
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
        <p className="text-[var(--text-xs)] leading-snug" style={{ color: 'var(--color-text-muted)' }}>
          {t('pdfOcr.workerHint').replace('{lang}', localizedLangName)}
        </p>
      </div>

      {pageCount > 1 && (
        <div
          className="flex items-center justify-between gap-[var(--space-3)] border-t pt-[var(--space-4)]"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <div>
            <p
              className="font-medium"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {t('pdfOcr.includeHeadersTitle')}
            </p>
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('pdfOcr.includeHeadersHint')}
            </p>
          </div>
          <button
            type="button"
            aria-pressed={includePageHeaders}
            onClick={onTogglePageHeaders}
            className="min-h-[36px] rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: includePageHeaders ? 'var(--color-accent-soft)' : 'var(--color-bg)',
              borderColor: includePageHeaders ? 'var(--color-accent)' : 'var(--color-border)',
              color: includePageHeaders ? 'var(--color-accent)' : 'var(--color-text-muted)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {includePageHeaders ? t('pdfOcr.toggleOn') : t('pdfOcr.toggleOff')}
          </button>
        </div>
      )}
    </div>
  );
}
