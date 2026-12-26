import { RelatedSectionsPanel } from '../../components/RelatedSectionsPanel';
import { ToolGroupList } from '../../components/ToolGroupList';
import { useI18n } from '../../i18n';
import { getHubContent } from '../../lib/hubSeo';
import { CONVERT_GROUPS, PDF_GROUPS, TOOL_ROUTE_META } from '../../routeMeta';

export interface ToolSectionPageProps {
  onOpenTool: (routePath: string) => void;
}

const PDF_PAGE_GROUPS = [...PDF_GROUPS, ...CONVERT_GROUPS];

export function PdfToolsPage({ onOpenTool }: ToolSectionPageProps) {
  const { locale } = useI18n();
  const hub = getHubContent('/pdf', locale);
  const pdfTools = TOOL_ROUTE_META.filter((tool) => tool.category === 'pdf');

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

        <RelatedSectionsPanel hub={hub} onOpenTool={onOpenTool} />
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
