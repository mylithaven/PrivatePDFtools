import { useState, type MouseEvent } from 'react';
import { ChevronRight } from 'lucide-react';
import { ToolSearchBar } from '../../components/ToolSearchBar';
import { searchTools } from '../../lib';
import { isModifiedLinkClick } from '../../routes';

export interface ImageSectionPageProps {
  onOpenTool: (routePath: string) => void;
}

export function ImageToolsPage({ onOpenTool }: ImageSectionPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const imageTools = searchTools(searchQuery, 'image');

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
        Simple image tools that run locally in your browser with no file uploads.
      </p>

      <div className="mt-[var(--space-5)] max-w-lg">
        <ToolSearchBar
          id="image-tool-search"
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder='Find an image tool (e.g. "crop", "make smaller", "remove location")…'
          ariaLabel="Search image tools"
        />
      </div>

      {imageTools.length === 0 ? (
        <div
          className="mt-[var(--space-6)] rounded-[var(--radius-lg)] border p-[var(--space-6)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <p
            className="font-medium"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
          >
            No image tools matched “{searchQuery.trim()}”.
          </p>
          <p
            className="mt-1.5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            Try everyday words like “shrink”, “resize”, “png to jpg”, “crop”, or “copy text”.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-[var(--space-4)] inline-flex min-h-[42px] items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            Show all image tools
          </button>
        </div>
      ) : (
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
      )}
    </section>
  );
}

export default ImageToolsPage;
