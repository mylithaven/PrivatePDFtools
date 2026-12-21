import { ToolGroupList } from './ToolGroupList';
import { CONVERT_GROUPS, TOOL_ROUTE_META, type ToolGroup, type ToolRouteMeta } from '../routeMeta';

export interface ConvertToolsPageProps {
  onOpenTool: (routePath: string) => void;
}

const IMAGE_CONVERT_GROUP: readonly ToolGroup[] = ['Convert'];

function isConvertTool(tool: ToolRouteMeta): boolean {
  return (
    tool.group === 'To PDF' ||
    tool.group === 'From PDF' ||
    tool.path === '/image/convert' ||
    tool.path === '/image/ocr' ||
    tool.path === '/image/hindi-ocr' ||
    tool.path === '/image/marathi-ocr'
  );
}

export function ConvertToolsPage({ onOpenTool }: ConvertToolsPageProps) {
  const allConvertTools = TOOL_ROUTE_META.filter(isConvertTool);
  const pdfConvertTools = allConvertTools.filter(
    (tool) => tool.group === 'To PDF' || tool.group === 'From PDF'
  );
  const imageConvertTools = allConvertTools.filter((tool) => tool.category === 'image');

  return (
    <section
      className="mx-auto w-full px-[var(--space-4)] py-[var(--space-8)] md:px-[var(--space-6)]"
      style={{ maxWidth: 'var(--container-max)' }}
    >
      <h1
        className="font-semibold tracking-tight"
        style={{ color: 'var(--color-text)', fontSize: 'var(--text-2xl)' }}
      >
        Convert Files
      </h1>
      <p
        className="mt-[var(--space-2)]"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
      >
        Convert images, text, and PDFs directly in your browser with no file uploads.
      </p>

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
            showGroupPrefix={{ Convert: 'Image' }}
          />
        )}
      </div>
    </section>
  );
}

export default ConvertToolsPage;
