import { HubPageLayout } from '../../components/HubPageLayout';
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
    <HubPageLayout hub={hub} onOpenTool={onOpenTool}>
      <ToolGroupList
        groups={IMAGE_GROUPS}
        tools={imageTools}
        onNavigate={onOpenTool}
        headingLevel="h2"
      />
    </HubPageLayout>
  );
}

export default ImageToolsPage;
