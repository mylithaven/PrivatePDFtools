import { useState } from 'react';
import { ToolGroupList } from './ToolGroupList';
import { ToolSearchBar } from './ToolSearchBar';
import { searchTools } from '../lib';
import { CONVERT_GROUPS, type ToolGroup, type ToolRouteMeta } from '../routeMeta';

export interface ConvertToolsPageProps {
  onOpenTool: (routePath: string) => void;
}

const IMAGE_CONVERT_GROUP: readonly ToolGroup[] = ['Convert'];

function isConvertTool(tool: ToolRouteMeta): boolean {
  return (
    tool.group === 'To PDF' ||
    tool.group === 'From PDF' ||
    tool.path === '/image/convert' ||
    tool.path === '/image/ocr'
  );
}

export function ConvertToolsPage({ onOpenTool }: ConvertToolsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const allMatches = searchTools(searchQuery).filter(isConvertTool);
  const pdfConvertTools = allMatches.filter(
    (tool) => tool.group === 'To PDF' || tool.group === 'From PDF'
  );
  const imageConvertTools = allMatches.filter((tool) => tool.category === 'image');

  return (
    <section
      className="mx-auto w-full px-[var(--space-4)] py-[var(--space-8)] md:px-[var(--space-6)]"
      style={{ maxWidth: 'var(--container-max)' }}
    >
      <h1
        className="font-semibold tracking-tight"
        style={{ color: 'var(--color-text)', fontSize: 'var(--text-2xl)' }}
      >
        Convert Files
      </h1>
      <p
        className="mt-[var(--space-2)]"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
      >
        Convert images, text, and PDFs directly in your browser with no file uploads.
      </p>

      <div className="mt-[var(--space-5)] max-w-lg">
        <ToolSearchBar
          id="convert-tool-search"
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder='Find a converter (e.g. "jpg to pdf", "pdf to text", "png to jpg")…'
          ariaLabel="Search conversion tools"
        />
      </div>

      {allMatches.length === 0 ? (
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
            No conversion tools matched “{searchQuery.trim()}”.
          </p>
          <p
            className="mt-1.5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            Try everyday words like “jpg to pdf”, “pdf to image”, “txt”, “ocr”, or “png to jpg”.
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
            Show all conversion tools
          </button>
        </div>
      ) : (
        <div className="mt-[var(--space-8)] space-y-[var(--space-8)]">
          {pdfConvertTools.length > 0 && (
            <ToolGroupList
              groups={CONVERT_GROUPS}
              tools={pdfConvertTools}
              onNavigate={onOpenTool}
              headingLevel="h2"
            />
          )}
          {imageConvertTools.length > 0 && (
            <ToolGroupList
              groups={IMAGE_CONVERT_GROUP}
              tools={imageConvertTools.map((tool) => ({ ...tool, group: 'Convert' }))}
              onNavigate={onOpenTool}
              headingLevel="h2"
              showGroupPrefix={{ Convert: 'Image' }}
            />
          )}
        </div>
      )}
    </section>
  );
}

export default ConvertToolsPage;
