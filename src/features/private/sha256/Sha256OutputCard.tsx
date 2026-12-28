import { Check, Copy } from 'lucide-react';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';
import type { HashInputMode } from './sha256Helpers';

export interface Sha256OutputCardProps {
  mode: HashInputMode;
  selectedFile: File | null;
  displayedHash: string;
  uppercase: boolean;
  onUppercaseChange: (value: boolean) => void;
  computing: boolean;
  error: string | null;
  awaitingLargeFileConfirm: boolean;
  copied: boolean;
  onCopy: () => void;
}

export function Sha256OutputCard({
  mode,
  selectedFile,
  displayedHash,
  uppercase,
  onUppercaseChange,
  computing,
  error,
  awaitingLargeFileConfirm,
  copied,
  onCopy,
}: Sha256OutputCardProps) {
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
          {t('sha256.outputLabel')}
        </span>
        <label
          className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)]"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <input
            type="checkbox"
            checked={uppercase}
            onChange={(e) => onUppercaseChange(e.target.checked)}
            className="h-3.5 w-3.5 accent-[var(--color-accent)]"
          />
          <span>{t('sha256.uppercase')}</span>
        </label>
      </div>

      {error ? (
        <p
          role="alert"
          className="rounded-[var(--radius-md)] px-3 py-2 text-[var(--text-xs)] font-medium"
          style={{
            backgroundColor: 'var(--color-error-soft)',
            color: 'var(--color-error)',
          }}
        >
          {error}
        </p>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <output
            aria-label={t('sha256.outputAriaLabel')}
            className="min-h-[48px] flex-1 break-all rounded-[var(--radius-md)] border px-[var(--space-3)] py-2.5 font-mono text-[var(--text-xs)] leading-relaxed sm:text-[var(--text-sm)]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: displayedHash ? 'var(--color-text)' : 'var(--color-text-muted)',
            }}
          >
            {computing
              ? t('sha256.computing')
              : displayedHash ||
                (awaitingLargeFileConfirm
                  ? t('sha256.emptyLargeFile')
                  : mode === 'file'
                    ? t('sha256.emptyFile')
                    : t('sha256.emptyText'))}
          </output>

          <button
            type="button"
            disabled={!displayedHash || computing}
            onClick={onCopy}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-md)] px-4 text-[var(--text-sm)] font-semibold text-white transition-opacity disabled:opacity-45"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            {copied ? (
              <Check size={15} aria-hidden="true" />
            ) : (
              <Copy size={15} aria-hidden="true" />
            )}
            <span>{copied ? t('sha256.copied') : t('sha256.copy')}</span>
          </button>
        </div>
      )}

      {mode === 'file' && selectedFile && !error && (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {selectedFile.name} · {formatFileSize(selectedFile.size)}
        </p>
      )}
    </div>
  );
}
