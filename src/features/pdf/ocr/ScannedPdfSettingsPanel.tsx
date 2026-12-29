import { AlertTriangle } from 'lucide-react';
import { useI18n } from '../../../i18n';
import { DPI_OPTIONS, type PdfOcrOutputMode } from './scannedPdfOcrConfig';

export interface ScannedPdfSettingsPanelProps {
  dpi: number;
  queueCount: number;
  hasMultiPagePdf: boolean;
  hasLargePdf: boolean;
  includePageHeaders: boolean;
  outputMode: PdfOcrOutputMode;
  outputFilename: string;
  isProcessing: boolean;
  localizedLangName: string;
  onDpiChange: (nextDpi: number) => void;
  onTogglePageHeaders: () => void;
  onOutputModeChange: (mode: PdfOcrOutputMode) => void;
  onOutputFilenameChange: (name: string) => void;
}

export function ScannedPdfSettingsPanel({
  dpi,
  queueCount,
  hasMultiPagePdf,
  hasLargePdf,
  includePageHeaders,
  outputMode,
  outputFilename,
  isProcessing,
  localizedLangName,
  onDpiChange,
  onTogglePageHeaders,
  onOutputModeChange,
  onOutputFilenameChange,
}: ScannedPdfSettingsPanelProps) {
  const { t } = useI18n();
  const showFilenameInput = queueCount === 1 || outputMode === 'combined';

  return (
    <div className="space-y-[var(--space-4)]">
      {hasLargePdf && (
        <div
          className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-warning)',
            color: 'var(--color-warning)',
          }}
        >
          <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="leading-snug">{t('pdfOcr.largePdfBatchWarning')}</p>
        </div>
      )}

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

      {queueCount > 1 && (
        <div
          className="space-y-[var(--space-2)] border-t pt-[var(--space-4)]"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <span
            className="block font-medium"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('pdfOcr.outputModeLabel')}
          </span>
          <div
            role="group"
            aria-label={t('pdfOcr.outputModeLabel')}
            className="grid grid-cols-1 gap-1 rounded-[var(--radius-md)] p-1 sm:grid-cols-2"
            style={{ backgroundColor: 'var(--color-bg)' }}
          >
            {(
              [
                { id: 'per-file', label: t('pdfOcr.outputModePerFile') },
                { id: 'combined', label: t('pdfOcr.outputModeCombined') },
              ] as const
            ).map((option) => {
              const active = outputMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  disabled={isProcessing}
                  onClick={() => onOutputModeChange(option.id)}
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
          {outputMode === 'combined' && (
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('pdfOcr.outputModeCombinedHint')}
            </p>
          )}
        </div>
      )}

      {showFilenameInput && (
        <div
          className="space-y-[var(--space-1)] border-t pt-[var(--space-4)]"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <label
            htmlFor="pdf-ocr-filename"
            className="block font-medium"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('pdfOcr.outputFilenameLabel')}
          </label>
          <div className="flex items-center gap-2">
            <input
              id="pdf-ocr-filename"
              type="text"
              value={outputFilename}
              onChange={(e) => onOutputFilenameChange(e.target.value)}
              placeholder={t('pdfOcr.outputFilenamePlaceholder')}
              disabled={isProcessing}
              className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            />
            <span
              className="shrink-0 text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text-muted)' }}
            >
              .txt
            </span>
          </div>
        </div>
      )}

      {hasMultiPagePdf && (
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
            className="min-h-[44px] min-w-[64px] rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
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
