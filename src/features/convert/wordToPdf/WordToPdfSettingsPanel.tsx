import { useI18n, type TranslationKey } from '../../../i18n';
import type { WordToPdfPageSize } from '../../../services/wordToPdfService';

const PAGE_SIZES: Array<{ id: WordToPdfPageSize; labelKey: TranslationKey }> = [
  { id: 'a4', labelKey: 'wordToPdf.pageSize.a4' },
  { id: 'letter', labelKey: 'wordToPdf.pageSize.letter' },
];

export interface WordToPdfSettingsPanelProps {
  pageSize: WordToPdfPageSize;
  onPageSizeChange: (next: WordToPdfPageSize) => void;
  marginPt: number;
  onMarginPtChange: (next: number) => void;
  baseFontSize: number;
  onBaseFontSizeChange: (next: number) => void;
  filename: string;
  onFilenameChange: (next: string) => void;
  showFilename: boolean;
  disabled: boolean;
}

export function WordToPdfSettingsPanel({
  pageSize,
  onPageSizeChange,
  marginPt,
  onMarginPtChange,
  baseFontSize,
  onBaseFontSizeChange,
  filename,
  onFilenameChange,
  showFilename,
  disabled,
}: WordToPdfSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-5)]">
      <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
        <div className="space-y-1.5">
          <div className="flex justify-between text-[var(--text-sm)]">
            <label
              htmlFor="word-pdf-font-size"
              className="font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('wordToPdf.bodyFontSizeLabel')}
            </label>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {baseFontSize} {t('wordToPdf.unitPt')}
            </span>
          </div>
          <input
            id="word-pdf-font-size"
            type="range"
            min={9}
            max={14}
            step={0.5}
            value={baseFontSize}
            disabled={disabled}
            onChange={(e) => onBaseFontSizeChange(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-[var(--text-sm)]">
            <label
              htmlFor="word-pdf-margin"
              className="font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('wordToPdf.marginsLabel')}
            </label>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {marginPt} {t('wordToPdf.unitPt')}
            </span>
          </div>
          <input
            id="word-pdf-margin"
            type="range"
            min={24}
            max={90}
            step={6}
            value={marginPt}
            disabled={disabled}
            onChange={(e) => onMarginPtChange(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
        <div className="space-y-1.5">
          <span
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('wordToPdf.pageSizeLabel')}
          </span>
          <div
            role="group"
            aria-label={t('wordToPdf.pageSizeLabel')}
            className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
            style={{ backgroundColor: 'var(--color-bg)' }}
          >
            {PAGE_SIZES.map((option) => {
              const active = pageSize === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  disabled={disabled}
                  onClick={() => onPageSizeChange(option.id)}
                  className="min-h-[44px] rounded-[var(--radius-sm)] px-2 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                  style={{
                    backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                    color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                    boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {t(option.labelKey)}
                </button>
              );
            })}
          </div>
        </div>

        {showFilename && (
          <div className="space-y-1.5">
            <label
              htmlFor="word-pdf-filename"
              className="block text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('wordToPdf.outputFilenameLabel')}
            </label>
            <input
              id="word-pdf-filename"
              type="text"
              value={filename}
              disabled={disabled}
              onChange={(e) => onFilenameChange(e.target.value)}
              placeholder={t('wordToPdf.outputFilenamePlaceholder')}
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

      <p className="text-[var(--text-xs)] leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
        {t('wordToPdf.fontHint')}
      </p>
    </div>
  );
}
