import { ToolGroupList } from './ToolGroupList';
import { PRIVACY_TOOL_GROUPS, TOOL_ROUTE_META } from '../routeMeta';

export interface PrivacyToolsPageProps {
  onOpenTool: (routePath: string) => void;
}

export function PrivacyToolsPage({ onOpenTool }: PrivacyToolsPageProps) {
  const tools = TOOL_ROUTE_META.filter((tool) => tool.category === 'private');

  return (
    <section
      className="mx-auto w-full px-[var(--space-4)] py-[var(--space-8)] md:px-[var(--space-6)]"
      style={{ maxWidth: 'var(--container-max)' }}
    >
      <h1
        className="font-semibold tracking-tight"
        style={{ color: 'var(--color-text)', fontSize: 'var(--text-2xl)' }}
      >
        Privacy Tools
      </h1>
      <p
        className="mt-[var(--space-2)]"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
      >
        Focused privacy utilities that run strictly in browser memory—nothing is saved, logged, or sent anywhere.
      </p>

      <div className="mt-[var(--space-8)]">
        <ToolGroupList
          groups={PRIVACY_TOOL_GROUPS}
          tools={tools}
          onNavigate={onOpenTool}
          headingLevel="h2"
        />
      </div>
    </section>
  );
}

export default PrivacyToolsPage;
