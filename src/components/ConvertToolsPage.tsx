import { RelatedSectionsPanel } from './RelatedSectionsPanel';
import { ToolGroupList } from './ToolGroupList';
import { useI18n } from '../i18n';
import { getHubContent, isConvertHubTool } from '../lib/hubSeo';
import { CONVERT_GROUPS, TOOL_ROUTE_META, type ToolGroup } from '../routeMeta';

export interface ConvertToolsPageProps {
  onOpenTool: (routePath: string) => void;
}

const IMAGE_CONVERT_GROUP: readonly ToolGroup[] = ['Convert'];

export function ConvertToolsPage({ onOpenTool }: ConvertToolsPageProps) {
  const { locale } = useI18n();
  const hub = getHubContent('/convert', locale);
  const allConvertTools = TOOL_ROUTE_META.filter(isConvertHubTool);
  const pdfConvertTools = allConvertTools.filter(
    (tool) => tool.group === 'To PDF' || tool.group === 'From PDF'
  );
  const imageConvertTools = allConvertTools.filter((tool) => tool.category === 'image');
  const imagePrefix = locale === 'en' ? 'Image' : locale === 'hi' ? 'फ़ोटो' : 'फोटो';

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
            showGroupPrefix={{ Convert: imagePrefix }}
          />
        )}
      </div>
    </section>
  );
}

export default ConvertToolsPage;
