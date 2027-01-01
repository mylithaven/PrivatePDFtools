import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { localizePath, useI18n } from '../i18n';
import { getLocalizedToolSummary } from '../lib/hubSeo';
import type { ToolRouteMeta } from '../routeMeta';
import { isModifiedLinkClick } from '../routes';

export interface RelatedToolsProps {
  tools: ToolRouteMeta[];
  onNavigate: (path: string) => void;
  embedded?: boolean;
  compactRail?: boolean;
}

export function RelatedTools({
  tools,
  onNavigate,
  embedded = false,
  compactRail = false,
}: RelatedToolsProps) {
  const { locale, t } = useI18n();

  if (tools.length === 0) {
    return null;
  }

  const heading = t('relatedTools.heading');

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <nav
      aria-label={heading}
      className={
        embedded
          ? 'w-full min-w-0'
          : 'mx-auto w-full max-w-2xl px-[var(--space-4)] pb-[var(--space-12)] md:px-[var(--space-6)]'
      }
    >
      <div
        className="rounded-[var(--radius-lg)] border p-[var(--space-5)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <h2
          className="font-semibold tracking-tight"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
        >
          {heading}
        </h2>
        <ul
          className={
            compactRail
              ? 'mt-[var(--space-3)] grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2 lg:grid-cols-1'
              : 'mt-[var(--space-3)] grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2'
          }
        >
          {tools.map((tool) => {
            const summary = getLocalizedToolSummary(tool, locale);
            return (
              <li key={tool.path} className="min-w-0">
                <a
                  href={localizePath(tool.path, locale)}
                  onClick={(e) => handleClick(e, tool.path)}
                  className="group flex h-full min-h-[60px] items-start justify-between gap-3 rounded-[var(--radius-md)] border p-[var(--space-3)] transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--color-surface-elevated)',
                    borderColor: 'var(--color-border)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <span className="min-w-0 flex-1">
                    <span
                      className="block font-medium leading-snug"
                      style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                    >
                      {summary.title}
                    </span>
                    <span
                      className="mt-0.5 line-clamp-2 block leading-snug"
                      style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                    >
                      {summary.description}
                    </span>
                  </span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                  style={{ color: 'var(--color-text-muted)' }}
                />
              </a>
            </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
