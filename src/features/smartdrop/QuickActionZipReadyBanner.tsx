import type { CSSProperties } from 'react';
import { Archive, Check, File as FileIcon, Loader2 } from 'lucide-react';
import { useI18n } from '../../i18n';

export interface QuickActionZipReadyBannerProps {
  fileCount: number;
  status: 'creating' | 'ready';
}

export function QuickActionZipReadyBanner({
  fileCount,
  status,
}: QuickActionZipReadyBannerProps) {
  const { t } = useI18n();
  const flyCount = Math.min(3, Math.max(0, fileCount));
  const savedLabel =
    fileCount === 1
      ? t('quickActions.zipSavedOne')
      : t('quickActions.zipSavedMany').replace('{count}', String(fileCount));

  return (
    <div className="flex min-h-[52px] items-center justify-between gap-[var(--space-3)] overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] px-[var(--space-3)] py-[var(--space-2)]">
      {status === 'creating' ? (
        <div className="flex items-center gap-2 text-[var(--text-xs)] text-[var(--color-text-muted)]">
          <Loader2
            size={16}
            strokeWidth={1.75}
            className="shrink-0 animate-spin text-[var(--color-accent)] motion-reduce:animate-none"
            aria-hidden="true"
          />
          <span>{t('quickActions.zipCreating')}</span>
        </div>
      ) : (
        <>
          <div className="flex min-w-0 items-center gap-[var(--space-3)]">
            <div
              className="relative flex h-8 w-16 shrink-0 items-center justify-end overflow-hidden pr-1"
              aria-hidden="true"
            >
              {Array.from({ length: flyCount }).map((_, idx) => (
                <span
                  key={idx}
                  className="sd-fly absolute left-5 inline-flex text-[var(--color-accent)]"
                  style={{ '--d': `${idx * 110}ms` } as CSSProperties}
                >
                  <FileIcon size={14} strokeWidth={1.75} />
                </span>
              ))}
              <span className="relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                <Archive size={16} strokeWidth={1.75} />
              </span>
            </div>

            <span
              className="sd-tick inline-flex shrink-0"
              style={{ '--d': '520ms' } as CSSProperties}
              aria-hidden="true"
            >
              <Check size={17} strokeWidth={2.25} />
            </span>

            <p
              className="sd-zip-pop min-w-0 truncate text-[var(--text-xs)] font-semibold text-[var(--color-text)]"
              style={{ '--d': '600ms' } as CSSProperties}
            >
              {savedLabel}
            </p>
          </div>
          <span className="sr-only" aria-live="polite" role="status">
            {t('quickActions.zipReadySr')}
          </span>
        </>
      )}
    </div>
  );
}
