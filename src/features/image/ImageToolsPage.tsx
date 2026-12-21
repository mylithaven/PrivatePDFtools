import { useState } from 'react';
import { ToolGroupList } from '../../components/ToolGroupList';
import { ToolSearchBar } from '../../components/ToolSearchBar';
import { searchTools } from '../../lib';
import { IMAGE_GROUPS } from '../../routeMeta';

export interface ImageSectionPageProps {
  onOpenTool: (routePath: string) => void;
}

export function ImageToolsPage({ onOpenTool }: ImageSectionPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const imageTools = searchTools(searchQuery, 'image');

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
        <div className="mt-[var(--space-8)]">
          <ToolGroupList
            groups={IMAGE_GROUPS}
            tools={imageTools}
            onNavigate={onOpenTool}
            headingLevel="h2"
          />
        </div>
      )}
    </section>
  );
}

export default ImageToolsPage;
