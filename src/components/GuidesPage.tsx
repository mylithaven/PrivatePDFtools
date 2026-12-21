import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { GUIDE_ENTRIES } from '../guides/guideContent';
import { isModifiedLinkClick } from '../routes';

export interface GuidesPageProps {
  onNavigate: (path: string) => void;
}

export function GuidesPage({ onNavigate }: GuidesPageProps) {
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="mx-auto w-full max-w-4xl px-[var(--space-4)] py-[var(--space-8)] md:px-[var(--space-6)] md:py-[var(--space-12)]">
      <header className="pb-[var(--space-8)]">
        <h1
          className="font-semibold tracking-tight"
          style={{
            color: 'var(--color-text)',
            fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
            lineHeight: 1.12,
            textWrap: 'balance',
          }}
        >
          Guides
        </h1>
        <p
          className="mt-[var(--space-3)] max-w-2xl leading-relaxed"
          style={{
            color: 'var(--color-text-muted)',
            fontSize: 'var(--text-base)',
          }}
        >
          Short, honest walkthroughs for working with PDFs and photos privately in your browser—including what works well and where local tools have limits.
        </p>
      </header>

      <ul className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
        {GUIDE_ENTRIES.map((guide) => (
          <li key={guide.path} className="min-w-0">
            <a
              href={guide.path}
              onClick={(e) => handleLinkClick(e, guide.path)}
              className="group flex h-full min-h-[140px] flex-col justify-between gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)] transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <div>
                <h2
                  className="font-semibold tracking-tight leading-snug"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
                >
                  {guide.title}
                </h2>
                <p
                  className="mt-[var(--space-2)] leading-relaxed"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {guide.summary}
                </p>
              </div>
              <span
                className="inline-flex items-center gap-1.5 font-medium"
                style={{ color: 'var(--color-accent)', fontSize: 'var(--text-sm)' }}
              >
                <span>Read guide</span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default GuidesPage;
