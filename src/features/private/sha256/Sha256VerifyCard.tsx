import { CheckCircle2, ShieldAlert, XCircle } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { Sha256ComparisonState } from './sha256Helpers';

export interface Sha256VerifyCardProps {
  expectedHash: string;
  onExpectedHashChange: (value: string) => void;
  comparison: Sha256ComparisonState;
}

export function Sha256VerifyCard({
  expectedHash,
  onExpectedHashChange,
  comparison,
}: Sha256VerifyCardProps) {
  const { t } = useI18n();

  return (
    <div
      className="space-y-3 rounded-[var(--radius-lg)] border p-[var(--space-5)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <label
        htmlFor="expected-sha256"
        className="block text-[var(--text-sm)] font-semibold"
        style={{ color: 'var(--color-text)' }}
      >
        {t('sha256.verifyLabel')}
      </label>
      <input
        id="expected-sha256"
        type="text"
        value={expectedHash}
        onChange={(e) => onExpectedHashChange(e.target.value)}
        autoComplete="off"
        spellCheck={false}
        placeholder={t('sha256.verifyPlaceholder')}
        className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] font-mono text-[var(--text-xs)] focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-[var(--text-sm)]"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: comparison.hasComparison
            ? comparison.isMatch
              ? '#15803d'
              : 'var(--color-error)'
            : 'var(--color-border)',
          color: 'var(--color-text)',
          outlineColor: 'var(--color-accent)',
        }}
      />

      {comparison.hasComparison && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2 rounded-[var(--radius-md)] px-3 py-2 text-[var(--text-sm)] font-semibold"
          style={{
            backgroundColor: comparison.isMatch
              ? 'rgba(21, 128, 61, 0.12)'
              : 'var(--color-error-soft)',
            color: comparison.isMatch ? '#15803d' : 'var(--color-error)',
          }}
        >
          {comparison.isMatch ? (
            <CheckCircle2 size={18} className="shrink-0" aria-hidden="true" />
          ) : (
            <XCircle size={18} className="shrink-0" aria-hidden="true" />
          )}
          <span>{comparison.isMatch ? t('sha256.match') : t('sha256.noMatch')}</span>
        </div>
      )}

      {comparison.expectedNormalized && !comparison.isValidHex64 && (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-warning)' }}>
          {t('sha256.invalidHex')}
        </p>
      )}

      <div
        role="note"
        className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
        style={{
          backgroundColor: 'var(--color-accent-soft)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-text)',
        }}
      >
        <ShieldAlert
          size={15}
          className="mt-0.5 shrink-0"
          style={{ color: 'var(--color-accent)' }}
          aria-hidden="true"
        />
        <p className="leading-snug">{t('sha256.trustNote')}</p>
      </div>
    </div>
  );
}
