import { RelatedSectionsPanel } from './RelatedSectionsPanel';
import { ToolGroupList } from './ToolGroupList';
import { useI18n } from '../i18n';
import { getHubContent } from '../lib/hubSeo';
import { TOOL_ROUTE_META, QR_GROUPS } from '../routeMeta';

export interface UtilitiesPageProps {
  onOpenTool: (routePath: string) => void;
}

export function UtilitiesPage({ onOpenTool }: UtilitiesPageProps) {
  const { locale } = useI18n();
  const hub = getHubContent('/qr', locale);
  const tools = TOOL_ROUTE_META.filter((tool) => tool.category === 'qr');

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
          groups={QR_GROUPS}
          tools={tools}
          onNavigate={onOpenTool}
          headingLevel="h2"
        />
      </div>
    </section>
  );
}

export default UtilitiesPage;
