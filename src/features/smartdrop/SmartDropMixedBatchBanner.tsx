import type { MouseEvent } from 'react';
import { Archive, Lock, ShieldCheck } from 'lucide-react';
import { localizePath, useI18n } from '../../i18n';
import { isModifiedLinkClick } from '../../routes';

export interface SmartDropMixedBatchBannerProps {
  totalFilesCount: number;
  onCreateZipAll: () => void;
  onPrepareAllFiles: () => void;
  onNavigate: (path: string) => void;
}

/**
 * Mixed-batch summary actions strip shown when dropped files span multiple kinds
 * (e.g. PDF + JPG + DOCX), offering one-click whole-batch actions across all files:
 * Create ZIP (inline), Lock all (/private/lock-file), and SHA-256 checksums (/private/sha256).
 */
export function SmartDropMixedBatchBanner({
  totalFilesCount,
  onCreateZipAll,
  onPrepareAllFiles,
  onNavigate,
}: SmartDropMixedBatchBannerProps) {
  const { locale, t } = useI18n();
  const heading = t('quickActions.mixedBatchHeading').replace('{count}', String(totalFilesCount));

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    onPrepareAllFiles();
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      aria-label={heading}
      className="mb-[var(--space-4)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)]"
      style={{
        backgroundColor: 'var(--color-accent-soft)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-[var(--space-3)] gap-y-[var(--space-2)]">
        <p
          className="text-[var(--text-xs)] font-semibold"
          style={{ color: 'var(--color-text)' }}
        >
          {heading}
        </p>

        <div className="flex flex-wrap items-center gap-[var(--space-2)]">
          <button
            type="button"
            onClick={onCreateZipAll}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none md:min-h-[38px]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-accent)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <Archive size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('quickActions.mixedBatchZipAction')}</span>
          </button>

          <a
            href={localizePath('/private/lock-file', locale)}
            onClick={(e) => handleLinkClick(e, '/private/lock-file')}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none md:min-h-[38px]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <Lock size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('quickActions.mixedBatchLockAll')}</span>
          </a>

          <a
            href={localizePath('/private/sha256', locale)}
            onClick={(e) => handleLinkClick(e, '/private/sha256')}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none md:min-h-[38px]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <ShieldCheck size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('quickActions.mixedBatchSha256')}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
