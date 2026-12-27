import { useI18n } from '../../../i18n';
import type { RedactDpi } from '../../../services/redactPdfService';
import { DPI_OPTIONS } from './redactGeometry';

export interface DpiSelectorProps {
  dpi: RedactDpi;
  disabled: boolean;
  onDpiChange: (nextDpi: RedactDpi) => void;
}

export function DpiSelector({ dpi, disabled, onDpiChange }: DpiSelectorProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-1.5">
      <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
        {t('redactPdf.dpiLabel')}
      </span>
      <div
        role="group"
        aria-label={t('redactPdf.dpiAriaLabel')}
        className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
        style={{ backgroundColor: 'var(--color-bg)' }}
      >
        {DPI_OPTIONS.map((opt) => {
          const active = dpi === opt;
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              disabled={disabled}
              onClick={() => onDpiChange(opt)}
              className="min-h-[38px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium tabular-nums"
              style={{
                backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
              }}
            >
              {t('redactPdf.dpiOption').replace('{dpi}', String(opt))}
            </button>
          );
        })}
      </div>
    </div>
  );
}
