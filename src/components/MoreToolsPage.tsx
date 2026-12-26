import { HubPageLayout } from './HubPageLayout';
import { ToolGroupList } from './ToolGroupList';
import { useI18n } from '../i18n';
import { getHubContent } from '../lib/hubSeo';
import { TOOL_ROUTE_META, UTILITY_GROUPS } from '../routeMeta';

export interface MoreToolsPageProps {
  onOpenTool: (routePath: string) => void;
}

export function MoreToolsPage({ onOpenTool }: MoreToolsPageProps) {
  const { locale } = useI18n();
  const hub = getHubContent('/utilities', locale);
  const tools = TOOL_ROUTE_META.filter((tool) => tool.category === 'utilities');

  return (
    <HubPageLayout hub={hub} onOpenTool={onOpenTool}>
      <ToolGroupList
        groups={UTILITY_GROUPS}
        tools={tools}
        onNavigate={onOpenTool}
        headingLevel="h2"
      />
    </HubPageLayout>
  );
}

export default MoreToolsPage;
