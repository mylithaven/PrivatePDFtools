import { Check, Copy } from 'lucide-react';
import { useI18n } from '../../../i18n';

export interface CleanUrlOutputPanelProps {
  cleanedUrl: string;
  removedSummary: string;
  copied: boolean;
  copyError: boolean;
  onCopy: () => void;
}

export function CleanUrlOutputPanel({
  cleanedUrl,
  removedSummary,
  copied,
  copyError,
  onCopy,
}: CleanUrlOutputPanelProps) {
  const { t } = useI18n();

  return (
    <div
      className="space-y-3 rounded-[var(--radius-lg)] border p-[var(--space-5)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className="text-[var(--text-sm)] font-semibold"
          style={{ color: 'var(--color-text)' }}
        >
          {t('cleanUrl.cleanedHeading')}
        </span>
        <span
          className="text-[var(--text-xs)] tabular-nums"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {removedSummary}
        </span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <output
          aria-label={t('cleanUrl.outputAriaLabel')}
          className="min-h-[48px] flex-1 break-all rounded-[var(--radius-md)] border px-[var(--space-3)] py-2.5 font-mono text-[var(--text-xs)] leading-relaxed sm:text-[var(--text-sm)]"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        >
          {cleanedUrl}
        </output>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-md)] px-4 text-[var(--text-sm)] font-semibold text-white"
          style={{ backgroundColor: 'var(--color-accent)' }}
        >
          {copied ? (
            <Check size={15} aria-hidden="true" />
          ) : (
            <Copy size={15} aria-hidden="true" />
          )}
          <span>{copied ? t('cleanUrl.copied') : t('cleanUrl.copy')}</span>
        </button>
      </div>
      {copyError && (
        <p
          role="alert"
          className="text-[var(--text-xs)] font-medium"
          style={{ color: 'var(--color-error)' }}
        >
          {t('cleanUrl.copyFailed')}
        </p>
      )}
    </div>
  );
}
