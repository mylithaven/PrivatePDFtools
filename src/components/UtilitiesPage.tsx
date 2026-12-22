import { ToolGroupList } from './ToolGroupList';
import { TOOL_ROUTE_META, QR_GROUPS } from '../routeMeta';

export interface UtilitiesPageProps {
  onOpenTool: (routePath: string) => void;
}

export function UtilitiesPage({ onOpenTool }: UtilitiesPageProps) {
  const tools = TOOL_ROUTE_META.filter((tool) => tool.category === 'qr');

  return (
    <section
      className="mx-auto w-full px-[var(--space-4)] py-[var(--space-8)] md:px-[var(--space-6)]"
      style={{ maxWidth: 'var(--container-max)' }}
    >
      <h1
        className="font-semibold tracking-tight"
        style={{ color: 'var(--color-text)', fontSize: 'var(--text-2xl)' }}
      >
        QR Tools
      </h1>
      <p
        className="mt-[var(--space-2)]"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
      >
        Create QR codes for links, UPI payments, Wi-Fi networks, and vCard contacts—or scan QR codes right in your browser with no uploads or accounts.
      </p>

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
