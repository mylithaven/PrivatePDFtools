import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { BarcodeFormat } from './barcodeLogic';

export interface BarcodeValueFieldProps {
  format: BarcodeFormat;
  value: string;
  localizedError: string | null;
  suggestedValue: string | null;
  localizedStatusNote: string | null;
  hasRenderError: boolean;
  onFormatChange: (nextFormat: BarcodeFormat) => void;
  onValueChange: (nextValue: string) => void;
}

export function BarcodeValueField({
  format,
  value,
  localizedError,
  suggestedValue,
  localizedStatusNote,
  hasRenderError,
  onFormatChange,
  onValueChange,
}: BarcodeValueFieldProps) {
  const { t } = useI18n();

  return (
    <>
      {/* Format switcher */}
      <div
        role="tablist"
        aria-label={t('barcode.formatAriaLabel')}
        className="grid max-w-xs grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        {(
          [
            { id: 'CODE128', label: t('barcode.format.code128') },
            { id: 'EAN13', label: t('barcode.format.ean13') },
          ] as const
        ).map((opt) => {
          const active = format === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onFormatChange(opt.id)}
              className="min-h-[40px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors"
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

      {/* Value input */}
      <div className="space-y-2">
        <label
          htmlFor="barcode-value"
          className="block text-[var(--text-sm)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          {format === 'CODE128'
            ? t('barcode.label.code128')
            : t('barcode.label.ean13')}
        </label>
        <input
          id="barcode-value"
          type="text"
          inputMode={format === 'EAN13' ? 'numeric' : 'text'}
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          autoComplete="off"
          spellCheck={false}
          placeholder={
            format === 'CODE128'
              ? t('barcode.placeholder.code128')
              : t('barcode.placeholder.ean13')
          }
          className="min-h-[46px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] font-mono text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: localizedError ? 'var(--color-error)' : 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />

        {localizedError && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-md)] px-3 py-2 text-[var(--text-xs)] font-medium"
            style={{
              backgroundColor: 'var(--color-error-soft)',
              color: 'var(--color-error)',
            }}
          >
            <span className="inline-flex items-center gap-1.5">
              <AlertCircle size={14} className="shrink-0" aria-hidden="true" />
              <span>{localizedError}</span>
            </span>
            {suggestedValue && (
              <button
                type="button"
                onClick={() => onValueChange(suggestedValue)}
                className="rounded px-2 py-1 font-semibold underline underline-offset-2"
                style={{ color: 'var(--color-error)' }}
              >
                {t('barcode.useSuggested').replace('{value}', suggestedValue)}
              </button>
            )}
          </div>
        )}

        {localizedStatusNote && (
          <p
            className="inline-flex items-center gap-1.5 text-[var(--text-xs)] font-medium"
            style={{ color: '#15803d' }}
          >
            <CheckCircle2 size={14} aria-hidden="true" />
            <span>{localizedStatusNote}</span>
          </p>
        )}

        {hasRenderError && (
          <p
            role="alert"
            className="rounded-[var(--radius-md)] px-3 py-2 text-[var(--text-xs)] font-medium"
            style={{
              backgroundColor: 'var(--color-error-soft)',
              color: 'var(--color-error)',
            }}
          >
            {t('barcode.renderError')}
          </p>
        )}
      </div>
    </>
  );
}
