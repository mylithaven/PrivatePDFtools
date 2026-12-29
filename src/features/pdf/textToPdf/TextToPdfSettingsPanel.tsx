import { useI18n } from '../../../i18n';
import type { TextToPdfPageSize } from '../../../services/pdfService';

const PAGE_SIZES: Array<{ id: TextToPdfPageSize; label: string }> = [
  { id: 'a4', label: 'A4' },
  { id: 'letter', label: 'Letter' },
];

export interface TextToPdfSettingsPanelProps {
  fontSize: number;
  onFontSizeChange: (next: number) => void;
  marginPt: number;
  onMarginPtChange: (next: number) => void;
  pageSize: TextToPdfPageSize;
  onPageSizeChange: (next: TextToPdfPageSize) => void;
  filename: string;
  onFilenameChange: (next: string) => void;
  showFilename: boolean;
  disabled: boolean;
}

export function TextToPdfSettingsPanel({
  fontSize,
  onFontSizeChange,
  marginPt,
  onMarginPtChange,
  pageSize,
  onPageSizeChange,
  filename,
  onFilenameChange,
  showFilename,
  disabled,
}: TextToPdfSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-5)]">
      <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
        <div className="space-y-1.5">
          <div className="flex justify-between text-[var(--text-sm)]">
            <label htmlFor="txt-pdf-size" className="font-medium" style={{ color: 'var(--color-text)' }}>
              {t('textToPdf.fontSizeLabel')}
            </label>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {fontSize} pt
            </span>
          </div>
          <input
            id="txt-pdf-size"
            type="range"
            min={8}
            max={28}
            step={1}
            value={fontSize}
            disabled={disabled}
            onChange={(e) => onFontSizeChange(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-[var(--text-sm)]">
            <label htmlFor="txt-pdf-margin" className="font-medium" style={{ color: 'var(--color-text)' }}>
              {t('textToPdf.marginsLabel')}
            </label>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {marginPt} pt
            </span>
          </div>
          <input
            id="txt-pdf-margin"
            type="range"
            min={18}
            max={108}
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
            {t('textToPdf.pageSizeLabel')}
          </span>
          <div
            role="group"
            aria-label={t('textToPdf.pageSizeAria')}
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
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {showFilename && (
          <div className="space-y-1.5">
            <label
              htmlFor="txt-pdf-filename"
              className="block text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('textToPdf.outputFilenameLabel')}
            </label>
            <input
              id="txt-pdf-filename"
              type="text"
              value={filename}
              disabled={disabled}
              onChange={(e) => onFilenameChange(e.target.value)}
              placeholder={t('textToPdf.outputFilenamePlaceholder')}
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
    </div>
  );
}
