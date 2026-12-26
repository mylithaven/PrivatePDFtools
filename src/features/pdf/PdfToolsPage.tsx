import { HubPageLayout } from '../../components/HubPageLayout';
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
    <HubPageLayout hub={hub} onOpenTool={onOpenTool}>
      <ToolGroupList
        groups={PDF_PAGE_GROUPS}
        tools={pdfTools}
        onNavigate={onOpenTool}
        headingLevel="h2"
      />
    </HubPageLayout>
  );
}

export default PdfToolsPage;
