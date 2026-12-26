import type { MouseEvent } from 'react';
import { ArrowLeftRight, ChevronRight } from 'lucide-react';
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
  const relatedSectionsLabel =
    locale === 'hi'
      ? 'संबंधित टूल सेक्शन'
      : locale === 'mr'
        ? 'संबंधित टूल विभाग'
        : 'Related tool sections';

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
      <div className="flex flex-col gap-[var(--space-6)] lg:flex-row lg:items-start lg:justify-between lg:gap-[var(--space-8)]">
        <div className="min-w-0 flex-1">
          <h1
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-2xl)' }}
          >
            {hub.heading}
          </h1>
          <p
            className="mt-[var(--space-2)] max-w-2xl leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {hub.intro}
          </p>
        </div>

        {hub.crossLinkPath && hub.crossLinkLabel && (
          <aside
            aria-label={relatedSectionsLabel}
            className="w-full shrink-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] lg:w-[23rem]"
          >
            <div className="divide-y divide-[var(--color-border)]">
              <a
                href={localizePath(hub.crossLinkPath, locale)}
                onClick={(e) => handleLinkClick(e, hub.crossLinkPath!)}
                className="group flex items-start gap-[var(--space-3)] px-[var(--space-4)] py-[var(--space-3)] transition-colors duration-150 hover:bg-[var(--color-bg)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                >
                  <ArrowLeftRight size={16} strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1 text-[var(--text-xs)] leading-relaxed text-[var(--color-text-muted)]">
                  {hub.crossLinkBefore}
                  <span className="font-semibold text-[var(--color-accent)] underline underline-offset-2">
                    {hub.crossLinkLabel}
                  </span>
                  {hub.crossLinkAfter}
                </span>
                <ChevronRight
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[var(--color-text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--color-accent)]"
                />
              </a>
            </div>
          </aside>
        )}
      </div>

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
