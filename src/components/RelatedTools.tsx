import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ToolRouteMeta } from '../routeMeta';
import { isModifiedLinkClick } from '../routes';

export interface RelatedToolsProps {
  tools: ToolRouteMeta[];
  onNavigate: (path: string) => void;
}

export function RelatedTools({ tools, onNavigate }: RelatedToolsProps) {
  if (tools.length === 0) {
    return null;
  }

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <nav
      aria-label="Related tools"
      className="mx-auto w-full max-w-2xl px-[var(--space-4)] pb-[var(--space-12)] md:px-[var(--space-6)]"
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
          Related tools
        </h2>
        <ul className="mt-[var(--space-3)] grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
          {tools.map((tool) => (
            <li key={tool.path} className="min-w-0">
              <a
                href={tool.path}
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
                    {tool.title}
                  </span>
                  <span
                    className="mt-0.5 line-clamp-2 block leading-snug"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {tool.description}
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
          ))}
        </ul>
      </div>
    </nav>
  );
}
