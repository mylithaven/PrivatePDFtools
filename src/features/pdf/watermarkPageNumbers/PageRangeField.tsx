import { useI18n } from '../../../i18n';
import type { ParsedPageRangeState } from './useWatermarkPageNumbersState';

interface PageRangeFieldProps {
  pageCount: number;
  fileCount?: number;
  rangeMode: 'all' | 'custom';
  onRangeModeChange: (mode: 'all' | 'custom') => void;
  rangeInput: string;
  onRangeInputChange: (value: string) => void;
  parsedRange: ParsedPageRangeState;
  disabled: boolean;
}

export function PageRangeField({
  pageCount,
  fileCount = 1,
  rangeMode,
  onRangeModeChange,
  rangeInput,
  onRangeInputChange,
  parsedRange,
  disabled,
}: PageRangeFieldProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-2)]">
      <span
        className="block font-semibold"
        style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
      >
        {t('watermarkPdf.pagesToUpdate')}
      </span>
      <div
        role="group"
        aria-label={t('watermarkPdf.pagesToUpdate')}
        className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
        style={{ backgroundColor: 'var(--color-bg)' }}
      >
        {([
          {
            id: 'all',
            label:
              fileCount > 1
                ? t('watermarkPdf.allPagesMulti')
                : t('watermarkPdf.allPages').replace('{count}', String(pageCount)),
          },
          { id: 'custom', label: t('watermarkPdf.customRange') },
        ] as const).map((option) => {
          const active = rangeMode === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              disabled={disabled}
              onClick={() => onRangeModeChange(option.id)}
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

      {rangeMode === 'custom' && (
        <div className="space-y-1 pt-1">
          <input
            type="text"
            value={rangeInput}
            onChange={(e) => onRangeInputChange(e.target.value)}
            disabled={disabled}
            placeholder={t('watermarkPdf.customRangePlaceholder')}
            aria-label={t('watermarkPdf.customRangeAria')}
            className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: parsedRange.error ? 'var(--color-error)' : 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
          {parsedRange.error ? (
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
              {parsedRange.error}
            </p>
          ) : (
            parsedRange.pages && (
              <p
                className="tabular-nums text-[var(--text-xs)]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {(parsedRange.pages.length === 1
                  ? t('watermarkPdf.appliesOne')
                  : t('watermarkPdf.appliesMany')
                ).replace('{count}', String(parsedRange.pages.length))}
              </p>
            )
          )}
        </div>
      )}
    </div>
  );
}
