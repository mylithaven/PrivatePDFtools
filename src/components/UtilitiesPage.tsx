import { useState } from 'react';
import { ToolGroupList } from './ToolGroupList';
import { ToolSearchBar } from './ToolSearchBar';
import { searchTools } from '../lib';
import { UTILITIES_GROUPS } from '../routeMeta';

export interface UtilitiesPageProps {
  onOpenTool: (routePath: string) => void;
}

export function UtilitiesPage({ onOpenTool }: UtilitiesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const tools = searchTools(searchQuery, 'utilities');

  return (
    <section
      className="mx-auto w-full px-[var(--space-4)] py-[var(--space-8)] md:px-[var(--space-6)]"
      style={{ maxWidth: 'var(--container-max)' }}
    >
      <h1
        className="font-semibold tracking-tight"
        style={{ color: 'var(--color-text)', fontSize: 'var(--text-2xl)' }}
      >
        Utilities
      </h1>
      <p
        className="mt-[var(--space-2)]"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
      >
        Everyday offline-ready tools that run directly in your browser with no uploads or accounts.
      </p>

      <div className="mt-[var(--space-5)] max-w-lg">
        <ToolSearchBar
          id="utilities-tool-search"
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder='Find a utility (e.g. "qr code", "scan qr", "url")…'
          ariaLabel="Search utilities"
        />
      </div>

      {tools.length === 0 ? (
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
            No utilities matched “{searchQuery.trim()}”.
          </p>
          <p
            className="mt-1.5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            Try searching for “qr code”, “scan”, or “barcode”.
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
            Show all utilities
          </button>
        </div>
      ) : (
        <div className="mt-[var(--space-8)]">
          <ToolGroupList
            groups={UTILITIES_GROUPS}
            tools={tools}
            onNavigate={onOpenTool}
            headingLevel="h2"
          />
        </div>
      )}
    </section>
  );
}

export default UtilitiesPage;
