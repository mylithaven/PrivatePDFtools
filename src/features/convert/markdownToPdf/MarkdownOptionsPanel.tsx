import { useI18n } from '../../../i18n';
import type {
  MarkdownMarginPreset,
  MarkdownPageSize,
} from '../../../services/markdownToPdfService';

interface MarkdownOptionsPanelProps {
  pageSize: MarkdownPageSize;
  onPageSizeChange: (next: MarkdownPageSize) => void;
  marginPreset: MarkdownMarginPreset;
  onMarginPresetChange: (next: MarkdownMarginPreset) => void;
  fontSize: number;
  onFontSizeChange: (next: number) => void;
  outputFilename: string;
  onOutputFilenameChange: (next: string) => void;
  pageNumbers: boolean;
  onPageNumbersChange: (next: boolean) => void;
  showFilename?: boolean;
  isProcessing: boolean;
}

export function MarkdownOptionsPanel({
  pageSize,
  onPageSizeChange,
  marginPreset,
  onMarginPresetChange,
  fontSize,
  onFontSizeChange,
  outputFilename,
  onOutputFilenameChange,
  pageNumbers,
  onPageNumbersChange,
  showFilename = true,
  isProcessing,
}: MarkdownOptionsPanelProps) {
  const { t } = useI18n();

  return (
    <div
      className="grid gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:grid-cols-2"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="space-y-1.5">
        <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('markdownToPdf.pageSizeLabel')}
        </span>
        <div className="flex flex-wrap gap-2">
          {(['a4', 'letter'] as const).map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => onPageSizeChange(sz)}
              disabled={isProcessing}
              aria-pressed={pageSize === sz}
              className="inline-flex min-h-[38px] items-center rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] font-medium"
              style={{
                backgroundColor: pageSize === sz ? 'var(--color-accent)' : 'var(--color-bg)',
                borderColor: pageSize === sz ? 'var(--color-accent)' : 'var(--color-border)',
                color: pageSize === sz ? '#ffffff' : 'var(--color-text)',
              }}
            >
              {sz === 'a4' ? t('markdownToPdf.pageSize.a4') : t('markdownToPdf.pageSize.letter')}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('markdownToPdf.marginsLabel')}
        </span>
        <div className="flex flex-wrap gap-2">
          {(['narrow', 'normal', 'wide'] as const).map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => onMarginPresetChange(preset)}
              disabled={isProcessing}
              aria-pressed={marginPreset === preset}
              className="inline-flex min-h-[38px] items-center rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] font-medium"
              style={{
                backgroundColor: marginPreset === preset ? 'var(--color-accent)' : 'var(--color-bg)',
                borderColor: marginPreset === preset ? 'var(--color-accent)' : 'var(--color-border)',
                color: marginPreset === preset ? '#ffffff' : 'var(--color-text)',
              }}
            >
              {t(`markdownToPdf.margin.${preset}`)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1">
        <label
          htmlFor="md-font-size"
          className="block text-[var(--text-sm)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          {t('markdownToPdf.fontSizeLabel')}:{' '}
          <span className="tabular-nums">
            {fontSize} {t('markdownToPdf.unitPt')}
          </span>
        </label>
        <input
          id="md-font-size"
          type="range"
          min={9}
          max={14}
          step={1}
          value={fontSize}
          onChange={(e) => onFontSizeChange(Number(e.target.value))}
          disabled={isProcessing}
          className="h-2 w-full max-w-xs cursor-pointer accent-[var(--color-accent)]"
        />
      </div>

      {showFilename && (
        <div className="space-y-1.5">
          <label
            htmlFor="md-filename"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('markdownToPdf.outputFilenameLabel')}
          </label>
          <input
            id="md-filename"
            type="text"
            value={outputFilename}
            onChange={(e) => onOutputFilenameChange(e.target.value)}
            disabled={isProcessing}
            placeholder={t('markdownToPdf.outputFilenamePlaceholder')}
            className="min-h-[38px] w-full max-w-xl rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          />
        </div>
      )}

      <label
        className="flex items-center gap-2 text-[var(--text-sm)] sm:col-span-2"
        style={{ color: 'var(--color-text)' }}
      >
        <input
          type="checkbox"
          checked={pageNumbers}
          onChange={(e) => onPageNumbersChange(e.target.checked)}
          disabled={isProcessing}
          className="h-4 w-4 accent-[var(--color-accent)]"
        />
        <span>{t('markdownToPdf.pageNumbersLabel')}</span>
      </label>
    </div>
  );
}
