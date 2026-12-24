import type { MouseEvent } from 'react';
import { ToolGroupList } from '../../components/ToolGroupList';
import { localizePath, useI18n } from '../../i18n';
import { getHubContent } from '../../lib/hubSeo';
import { CONVERT_GROUPS, PDF_GROUPS, TOOL_ROUTE_META } from '../../routeMeta';
import { isModifiedLinkClick } from '../../routes';

export interface ToolSectionPageProps {
  onOpenTool: (routePath: string) => void;
}

const PDF_PAGE_GROUPS = [...PDF_GROUPS, ...CONVERT_GROUPS];

export function PdfToolsPage({ onOpenTool }: ToolSectionPageProps) {
  const { locale } = useI18n();
  const hub = getHubContent('/pdf', locale);
  const pdfTools = TOOL_ROUTE_META.filter((tool) => tool.category === 'pdf');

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
        {hub.heading}
      </h1>
      <p
        className="mt-[var(--space-2)] max-w-3xl leading-relaxed"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
      >
        {hub.intro}
      </p>
      {hub.crossLinkPath && hub.crossLinkLabel && (
        <p
          className="mt-[var(--space-2)]"
          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
        >
          {hub.crossLinkBefore}
          <a
            href={localizePath(hub.crossLinkPath, locale)}
            onClick={(e) => handleLinkClick(e, hub.crossLinkPath!)}
            className="font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
          >
            {hub.crossLinkLabel}
          </a>
          {hub.crossLinkAfter}
        </p>
      )}

      <div className="mt-[var(--space-8)]">
        <ToolGroupList
          groups={PDF_PAGE_GROUPS}
          tools={pdfTools}
          onNavigate={onOpenTool}
          headingLevel="h2"
        />
      </div>
    </section>
  );
}

export default PdfToolsPage;
