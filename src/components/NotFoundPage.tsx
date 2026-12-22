import type { MouseEvent } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '../i18n';

export interface NotFoundPageProps {
  path: string;
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ path, onNavigate }: NotFoundPageProps) {
  const { t } = useI18n();
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, target: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <section
      className="mx-auto flex w-full max-w-2xl flex-col items-start px-[var(--space-4)] py-[var(--space-12)] md:px-[var(--space-6)]"
    >
      <p
        className="font-mono text-[var(--text-xs)] font-semibold uppercase tracking-wider"
        style={{ color: 'var(--color-accent)' }}
      >
        {t('notFound.code')}
      </p>
      <h1
        className="mt-[var(--space-2)] font-semibold tracking-tight"
        style={{
          color: 'var(--color-text)',
          fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
          lineHeight: 1.12,
        }}
      >
        {t('notFound.title')}
      </h1>
      <p
        className="mt-[var(--space-3)] leading-relaxed"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-base)' }}
      >
        {t('notFound.bodyBeforeCode')}{' '}
        <code
          className="rounded px-1.5 py-0.5 font-mono text-[var(--text-sm)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            color: 'var(--color-text)',
          }}
        >
          {path}
        </code>
        {t('notFound.bodyAfterCode')}
      </p>

      <div className="mt-[var(--space-6)] flex flex-wrap items-center gap-[var(--space-3)]">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-5)] text-[var(--text-sm)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('notFound.backHome')}</span>
        </a>
      </div>
    </section>
  );
}

export default NotFoundPage;
