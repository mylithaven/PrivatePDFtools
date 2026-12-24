import { ToolGroupList } from '../../components/ToolGroupList';
import { useI18n } from '../../i18n';
import { getHubContent } from '../../lib/hubSeo';
import { IMAGE_GROUPS, TOOL_ROUTE_META } from '../../routeMeta';

export interface ImageSectionPageProps {
  onOpenTool: (routePath: string) => void;
}

export function ImageToolsPage({ onOpenTool }: ImageSectionPageProps) {
  const { locale } = useI18n();
  const hub = getHubContent('/image', locale);
  const imageTools = TOOL_ROUTE_META.filter((tool) => tool.category === 'image');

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

      <div className="mt-[var(--space-8)]">
        <ToolGroupList
          groups={IMAGE_GROUPS}
          tools={imageTools}
          onNavigate={onOpenTool}
          headingLevel="h2"
        />
      </div>
    </section>
  );
}

export default ImageToolsPage;
