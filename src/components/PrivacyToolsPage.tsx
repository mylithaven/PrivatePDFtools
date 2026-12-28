import { ShieldCheck } from 'lucide-react';
import { HubHighlightStrip } from './HubHighlightStrip';
import { HubPageLayout } from './HubPageLayout';
import { ToolGroupList } from './ToolGroupList';
import { useI18n } from '../i18n';
import { getHubContent } from '../lib/hubSeo';
import { PRIVACY_TOOL_GROUPS, TOOL_ROUTE_META } from '../routeMeta';

export interface PrivacyToolsPageProps {
  onOpenTool: (routePath: string) => void;
}

export function PrivacyToolsPage({ onOpenTool }: PrivacyToolsPageProps) {
  const { locale, t } = useI18n();
  const hub = getHubContent('/private', locale);
  const tools = TOOL_ROUTE_META.filter((tool) => tool.category === 'private');

  return (
    <HubPageLayout hub={hub} onOpenTool={onOpenTool}>
      <HubHighlightStrip icon={ShieldCheck} text={t('hubStrip.private')} />
      <ToolGroupList
        groups={PRIVACY_TOOL_GROUPS}
        tools={tools}
        onNavigate={onOpenTool}
        headingLevel="h2"
      />
    </HubPageLayout>
  );
}

export default PrivacyToolsPage;
