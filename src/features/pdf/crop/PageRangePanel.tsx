import { useI18n } from '../../../i18n';

export interface PageRangePanelProps {
  applyMode: 'all' | 'range';
  rangeInput: string;
  outputFilename: string;
  totalPages: number;
  isProcessing: boolean;
  onApplyModeChange: (mode: 'all' | 'range') => void;
  onRangeInputChange: (value: string) => void;
  onOutputFilenameChange: (value: string) => void;
}

export function PageRangePanel({
  applyMode,
  rangeInput,
  outputFilename,
  totalPages,
  isProcessing,
  onApplyModeChange,
  onRangeInputChange,
  onOutputFilenameChange,
}: PageRangePanelProps) {
  const { t } = useI18n();

  return (
    <div
      className="grid grid-cols-1 gap-[var(--space-4)] border-t pt-[var(--space-5)] sm:grid-cols-2"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <div className="space-y-2">
        <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('cropPdf.applyToLabel')}
        </span>
        <div
          role="group"
          aria-label={t('cropPdf.applyToAria')}
          className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          {(
            [
              {
                id: 'all',
                label:
                  totalPages > 0
                    ? t('cropPdf.modeAllWithCount').replace('{count}', String(totalPages))
                    : t('cropPdf.modeAll'),
              },
              { id: 'range', label: t('cropPdf.modeRange') },
            ] as const
          ).map((opt) => {
            const active = applyMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                disabled={isProcessing}
                onClick={() => onApplyModeChange(opt.id)}
                className="min-h-[38px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium"
                style={{
                  backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                  color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                  boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        {applyMode === 'range' && (
          <input
            type="text"
            value={rangeInput}
            disabled={isProcessing}
            onChange={(e) => onRangeInputChange(e.target.value)}
            placeholder={t('cropPdf.rangePlaceholder').replace('{total}', String(totalPages))}
            aria-label={t('cropPdf.rangeAria')}
            className="min-h-[42px] w-full max-w-xl rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="crop-pdf-filename"
          className="block text-[var(--text-sm)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          {t('cropPdf.outputFilenameLabel')}
        </label>
        <input
          id="crop-pdf-filename"
          type="text"
          value={outputFilename}
          disabled={isProcessing}
          onChange={(e) => onOutputFilenameChange(e.target.value)}
          placeholder={t('cropPdf.outputFilenamePlaceholder')}
          className="min-h-[42px] w-full max-w-xl rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
      </div>
    </div>
  );
}
