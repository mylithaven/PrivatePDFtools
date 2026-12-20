import type { MouseEvent } from 'react';
import { ChevronRight } from 'lucide-react';
import { TOOL_ROUTES, isModifiedLinkClick } from '../../routes';

export interface ImageSectionPageProps {
  onOpenTool: (routePath: string) => void;
}

export function ImageToolsPage({ onOpenTool }: ImageSectionPageProps) {
  const imageTools = TOOL_ROUTES.filter((route) => route.category === 'image');

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onOpenTool(path);
  };

  return (
    <section
      className="mx-auto w-full px-[var(--space-4)] py-[var(--space-8)] md:px-[var(--space-6)]"
      style={{ maxWidth: 'var(--container-max)' }}
    >
      <h1
        className="font-semibold tracking-tight"
        style={{ color: 'var(--color-text)', fontSize: 'var(--text-2xl)' }}
      >
        Image Tools
      </h1>
      <p
        className="mt-[var(--space-2)]"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
      >
        Tools for working with images locally in your browser.
      </p>

      <div className="mt-[var(--space-6)] grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2 lg:grid-cols-3">
        {imageTools.map((tool) => (
          <a
            key={tool.path}
            href={tool.path}
            onClick={(e) => handleLinkClick(e, tool.path)}
            className="flex min-h-[72px] w-full items-center justify-between gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)] text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <div className="min-w-0">
              <p
                className="font-semibold"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
              >
                {tool.title}
              </p>
              <p
                className="mt-1 leading-snug"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
              >
                {tool.description}
              </p>
            </div>
            <ChevronRight
              size={18}
              strokeWidth={1.75}
              className="shrink-0"
              style={{ color: 'var(--color-text-muted)' }}
              aria-hidden="true"
            />
          </a>
        ))}
      </div>
    </section>
  );
}

export default ImageToolsPage;
