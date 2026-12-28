import { Check, Copy, RefreshCw } from 'lucide-react';
import { useI18n } from '../../../i18n';

export interface PasswordOutputCardProps {
  generated: string;
  error: string | null;
  copied: boolean;
  entropyBits: number;
  strength: { label: string; color: string };
  onRegenerate: () => void;
  onCopy: () => void;
}

export function PasswordOutputCard({
  generated,
  error,
  copied,
  entropyBits,
  strength,
  onRegenerate,
  onCopy,
}: PasswordOutputCardProps) {
  const { t } = useI18n();

  return (
    <div
      className="space-y-3 rounded-[var(--radius-lg)] border p-[var(--space-5)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <output
          aria-label={t('passwordGen.outputAriaLabel')}
          className="min-h-[52px] flex-1 overflow-x-auto break-all rounded-[var(--radius-md)] border px-[var(--space-4)] py-3 font-mono text-[var(--text-base)] font-medium tracking-wide"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: error ? '#b45309' : 'var(--color-text)',
          }}
        >
          {error ?? generated}
        </output>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onRegenerate}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3.5 text-[var(--text-sm)] font-medium transition-colors"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <RefreshCw size={15} aria-hidden="true" />
            <span>{t('passwordGen.new')}</span>
          </button>
          <button
            type="button"
            disabled={!generated}
            onClick={onCopy}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] px-4 text-[var(--text-sm)] font-semibold text-white transition-opacity disabled:opacity-50"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            <span>{copied ? t('passwordGen.copied') : t('passwordGen.copy')}</span>
          </button>
        </div>
      </div>

      {entropyBits > 0 && !error && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-[var(--text-xs)]">
          <span className="font-medium" style={{ color: strength.color }}>
            {strength.label}
          </span>
          <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
            {t('passwordGen.entropyBits').replace('{bits}', String(entropyBits))}
          </span>
        </div>
      )}
    </div>
  );
}
