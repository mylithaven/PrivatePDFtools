import { useI18n } from '../../../i18n';
import type { PdfToTextOutputMode } from './textFormatting';

export interface PdfToTextSettingsPanelProps {
  showOutputMode: boolean;
  outputMode: PdfToTextOutputMode;
  onOutputModeChange: (mode: PdfToTextOutputMode) => void;
  includePageHeaders: boolean;
  onIncludePageHeadersToggle: () => void;
  showFilename: boolean;
  filename: string;
  onFilenameChange: (value: string) => void;
  disabled: boolean;
}

export function PdfToTextSettingsPanel({
  showOutputMode,
  outputMode,
  onOutputModeChange,
  includePageHeaders,
  onIncludePageHeadersToggle,
  showFilename,
  filename,
  onFilenameChange,
  disabled,
}: PdfToTextSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      {showOutputMode && (
        <div className="space-y-[var(--space-2)]">
          <span
            className="block font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('pdfToText.outputModeLabel')}
          </span>
          <div
            role="group"
            aria-label={t('pdfToText.outputModeLabel')}
            className="grid grid-cols-1 gap-1 rounded-[var(--radius-md)] p-1 sm:grid-cols-2"
            style={{ backgroundColor: 'var(--color-bg)' }}
          >
            {(
              [
                { id: 'per-file', label: t('pdfToText.outputModePerFile') },
                { id: 'combined', label: t('pdfToText.outputModeCombined') },
              ] as const
            ).map((option) => {
              const active = outputMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  disabled={disabled}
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
              {t('pdfToText.outputModeCombinedHint')}
            </p>
          )}
        </div>
      )}

      <div className="flex items-center justify-between gap-[var(--space-3)]">
        <div>
          <p
            className="font-medium"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('pdfToText.includeHeadersTitle')}
          </p>
          <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {t('pdfToText.includeHeadersDesc')}
          </p>
        </div>
        <button
          type="button"
          aria-pressed={includePageHeaders}
          disabled={disabled}
          onClick={onIncludePageHeadersToggle}
          className="min-h-[44px] shrink-0 rounded-[var(--radius-sm)] border px-4 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
          style={{
            backgroundColor: includePageHeaders ? 'var(--color-accent-soft)' : 'var(--color-bg)',
            borderColor: includePageHeaders ? 'var(--color-accent)' : 'var(--color-border)',
            color: includePageHeaders ? 'var(--color-accent)' : 'var(--color-text-muted)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {includePageHeaders ? t('pdfToText.toggleOn') : t('pdfToText.toggleOff')}
        </button>
      </div>

      {showFilename && (
        <div className="space-y-[var(--space-2)]">
          <label
            htmlFor="pdf-to-text-filename"
            className="block font-medium"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('pdfToText.outputFilenameLabel')}
          </label>
          <div className="flex items-center gap-[var(--space-2)]">
            <input
              id="pdf-to-text-filename"
              type="text"
              value={filename}
              disabled={disabled}
              placeholder={t('pdfToText.outputFilenamePlaceholder')}
              onChange={(event) => onFilenameChange(event.target.value)}
              className="min-h-[44px] min-w-0 flex-1 rounded-[var(--radius-md)] border px-[var(--space-3)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            />
            <span
              className="shrink-0 font-medium"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
            >
              .txt
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
