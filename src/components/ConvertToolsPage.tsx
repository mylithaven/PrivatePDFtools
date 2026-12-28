import { HubPageLayout } from './HubPageLayout';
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
    <HubPageLayout hub={hub} onOpenTool={onOpenTool}>
      <div className="space-y-[var(--space-8)]">
        {pdfConvertTools.length > 0 && (
          <ToolGroupList
            groups={CONVERT_GROUPS}
            tools={pdfConvertTools}
            onNavigate={onOpenTool}
            headingLevel="h2"
          />
        )}
        {imageConvertTools.length > 0 && (
          <div
            className={
              pdfConvertTools.length > 0
                ? 'border-t border-[var(--color-border)] pt-[var(--space-8)]'
                : undefined
            }
          >
            <ToolGroupList
              groups={IMAGE_CONVERT_GROUP}
              tools={imageConvertTools.map((tool) => ({ ...tool, group: 'Convert' }))}
              onNavigate={onOpenTool}
              headingLevel="h2"
              showGroupPrefix={{ Convert: imagePrefix }}
            />
          </div>
        )}
      </div>
    </HubPageLayout>
  );
}

export default ConvertToolsPage;
