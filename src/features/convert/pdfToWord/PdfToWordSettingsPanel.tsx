import { useI18n } from '../../../i18n';

export interface PdfToWordSettingsPanelProps {
  pageBreaks: boolean;
  onPageBreaksToggle: () => void;
  includePageLabels: boolean;
  onIncludePageLabelsToggle: () => void;
  filename: string;
  onFilenameChange: (next: string) => void;
  onFilenameBlur: () => void;
  showFilename: boolean;
  disabled: boolean;
}

export function PdfToWordSettingsPanel({
  pageBreaks,
  onPageBreaksToggle,
  includePageLabels,
  onIncludePageLabelsToggle,
  filename,
  onFilenameChange,
  onFilenameBlur,
  showFilename,
  disabled,
}: PdfToWordSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
        <div className="flex items-center justify-between gap-[var(--space-3)]">
          <div>
            <p
              className="font-medium"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {t('pdfToWord.pageBreaksTitle')}
            </p>
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('pdfToWord.pageBreaksHint')}
            </p>
          </div>
          <button
            type="button"
            aria-pressed={pageBreaks}
            disabled={disabled}
            onClick={onPageBreaksToggle}
            className="min-h-[44px] min-w-[56px] shrink-0 rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: pageBreaks ? 'var(--color-accent-soft)' : 'var(--color-bg)',
              borderColor: pageBreaks ? 'var(--color-accent)' : 'var(--color-border)',
              color: pageBreaks ? 'var(--color-accent)' : 'var(--color-text-muted)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {pageBreaks ? t('pdfToWord.toggleOn') : t('pdfToWord.toggleOff')}
          </button>
        </div>

        <div className="flex items-center justify-between gap-[var(--space-3)]">
          <div>
            <p
              className="font-medium"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {t('pdfToWord.includePageLabelsTitle')}
            </p>
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('pdfToWord.includePageLabelsHint')}
            </p>
          </div>
          <button
            type="button"
            aria-pressed={includePageLabels}
            disabled={disabled}
            onClick={onIncludePageLabelsToggle}
            className="min-h-[44px] min-w-[56px] shrink-0 rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: includePageLabels ? 'var(--color-accent-soft)' : 'var(--color-bg)',
              borderColor: includePageLabels ? 'var(--color-accent)' : 'var(--color-border)',
              color: includePageLabels ? 'var(--color-accent)' : 'var(--color-text-muted)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {includePageLabels ? t('pdfToWord.toggleOn') : t('pdfToWord.toggleOff')}
          </button>
        </div>
      </div>

      {showFilename && (
        <div className="space-y-1.5 sm:max-w-sm">
          <label
            htmlFor="pdf-word-filename"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('pdfToWord.outputFilenameLabel')}
          </label>
          <input
            id="pdf-word-filename"
            type="text"
            value={filename}
            disabled={disabled}
            onChange={(e) => onFilenameChange(e.target.value)}
            onBlur={onFilenameBlur}
            placeholder={t('pdfToWord.outputFilenamePlaceholder')}
            className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
        </div>
      )}
    </div>
  );
}
