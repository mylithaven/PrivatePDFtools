import { QrCode } from 'lucide-react';
import { HubHighlightStrip } from './HubHighlightStrip';
import { HubPageLayout } from './HubPageLayout';
import { ToolGroupList } from './ToolGroupList';
import { useI18n } from '../i18n';
import { getHubContent } from '../lib/hubSeo';
import { TOOL_ROUTE_META, QR_GROUPS } from '../routeMeta';

export interface UtilitiesPageProps {
  onOpenTool: (routePath: string) => void;
}

export function UtilitiesPage({ onOpenTool }: UtilitiesPageProps) {
  const { locale, t } = useI18n();
  const hub = getHubContent('/qr', locale);
  const tools = TOOL_ROUTE_META.filter((tool) => tool.category === 'qr');

  return (
    <HubPageLayout hub={hub} onOpenTool={onOpenTool}>
      <HubHighlightStrip icon={QrCode} text={t('hubStrip.qr')} />
      <ToolGroupList
        groups={QR_GROUPS}
        tools={tools}
        onNavigate={onOpenTool}
        headingLevel="h2"
      />
    </HubPageLayout>
  );
}

export default UtilitiesPage;
