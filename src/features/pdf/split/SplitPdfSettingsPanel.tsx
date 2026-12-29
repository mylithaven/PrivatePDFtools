import { useI18n } from '../../../i18n';
import type { SplitMode } from './useSplitPdfState';

export interface SplitPdfSettingsPanelProps {
  pageCount: number;
  mode: SplitMode;
  onModeChange: (next: SplitMode) => void;
  rangeInput: string;
  onRangeInputChange: (next: string) => void;
  rangeError: string | null;
  rangeGroupCount: number | null;
  isProcessing: boolean;
}

export function SplitPdfSettingsPanel({
  pageCount,
  mode,
  onModeChange,
  rangeInput,
  onRangeInputChange,
  rangeError,
  rangeGroupCount,
  isProcessing,
}: SplitPdfSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <div
        role="group"
        aria-label={t('splitPdf.modeAriaLabel')}
        className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
        style={{ backgroundColor: 'var(--color-bg)' }}
      >
        {(
          [
            { id: 'range', label: t('splitPdf.modeRange') },
            { id: 'every', label: t('splitPdf.modeEvery') },
          ] as const
        ).map((option) => {
          const active = mode === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              disabled={isProcessing}
              onClick={() => onModeChange(option.id)}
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

      {mode === 'range' ? (
        <div className="space-y-[var(--space-2)]">
          <label
            htmlFor="split-ranges"
            className="block font-medium"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('splitPdf.rangesLabel')}
          </label>
          <input
            id="split-ranges"
            type="text"
            value={rangeInput}
            onChange={(e) => onRangeInputChange(e.target.value)}
            disabled={isProcessing}
            placeholder={t('splitPdf.rangesPlaceholder')}
            className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: rangeError ? 'var(--color-error)' : 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
          {rangeError ? (
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
              {rangeError}
            </p>
          ) : rangeGroupCount !== null ? (
            <p
              className="tabular-nums text-[var(--text-xs)]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {t('splitPdf.rangeCreatesPrefix')} {rangeGroupCount}{' '}
              {rangeGroupCount === 1
                ? t('splitPdf.rangeFileSingular')
                : t('splitPdf.rangeFilePlural')}
              {rangeGroupCount > 1 ? ` ${t('splitPdf.rangeZipSuffix')}` : ''}
            </p>
          ) : (
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('splitPdf.rangesHintPrefix')} 1–{pageCount}.
            </p>
          )}
        </div>
      ) : (
        <p
          className="tabular-nums text-[var(--text-sm)]"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {t('splitPdf.everyPrefix')} {pageCount}{' '}
          {pageCount === 1 ? t('splitPdf.pageSingular') : t('splitPdf.pagePlural')}{' '}
          {t('splitPdf.everyInto')} {pageCount}{' '}
          {pageCount === 1
            ? t('splitPdf.everySeparateSingular')
            : t('splitPdf.everySeparatePlural')}
          {pageCount > 1 ? t('splitPdf.everyZipSuffix') : '.'}
        </p>
      )}
    </div>
  );
}
