import { useState, type MouseEvent } from 'react';
import { ToolGroupList } from '../../components/ToolGroupList';
import { ToolSearchBar } from '../../components/ToolSearchBar';
import { searchTools } from '../../lib';
import { CONVERT_GROUPS, PDF_GROUPS } from '../../routeMeta';
import { isModifiedLinkClick } from '../../routes';

export interface ToolSectionPageProps {
  onOpenTool: (routePath: string) => void;
}

const PDF_PAGE_GROUPS = [...PDF_GROUPS, ...CONVERT_GROUPS];

export function PdfToolsPage({ onOpenTool }: ToolSectionPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const pdfTools = searchTools(searchQuery, 'pdf');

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
        PDF Tools
      </h1>
      <p
        className="mt-[var(--space-2)]"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
      >
        Simple PDF tools that run locally in your browser with no file uploads. All conversion tools are also collected on{' '}
        <a
          href="/convert"
          onClick={(e) => handleLinkClick(e, '/convert')}
          className="font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
        >
          Convert
        </a>
        .
      </p>

      <div className="mt-[var(--space-5)] max-w-lg">
        <ToolSearchBar
          id="pdf-tool-search"
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder='Find a PDF tool (e.g. "rotate", "word to pdf", "make smaller")…'
          ariaLabel="Search PDF tools"
        />
      </div>

      {pdfTools.length === 0 ? (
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
            No PDF tools matched “{searchQuery.trim()}”.
          </p>
          <p
            className="mt-1.5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            Try everyday words like “combine”, “rotate”, “remove pages”, “word to pdf”, or “smaller”.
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
            Show all PDF tools
          </button>
        </div>
      ) : (
        <div className="mt-[var(--space-8)]">
          <ToolGroupList
            groups={PDF_PAGE_GROUPS}
            tools={pdfTools}
            onNavigate={onOpenTool}
            headingLevel="h2"
          />
        </div>
      )}
    </section>
  );
}

export default PdfToolsPage;
