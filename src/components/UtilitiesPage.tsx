import { ToolGroupList } from './ToolGroupList';
import { TOOL_ROUTE_META, UTILITIES_GROUPS } from '../routeMeta';

export interface UtilitiesPageProps {
  onOpenTool: (routePath: string) => void;
}

export function UtilitiesPage({ onOpenTool }: UtilitiesPageProps) {
  const tools = TOOL_ROUTE_META.filter((tool) => tool.category === 'utilities');

  return (
    <section
      className="mx-auto w-full px-[var(--space-4)] py-[var(--space-8)] md:px-[var(--space-6)]"
      style={{ maxWidth: 'var(--container-max)' }}
    >
      <h1
        className="font-semibold tracking-tight"
        style={{ color: 'var(--color-text)', fontSize: 'var(--text-2xl)' }}
      >
        Utilities
      </h1>
      <p
        className="mt-[var(--space-2)]"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
      >
        Everyday offline-ready tools that run directly in your browser with no uploads or accounts.
      </p>

      <div className="mt-[var(--space-8)]">
        <ToolGroupList
          groups={UTILITIES_GROUPS}
          tools={tools}
          onNavigate={onOpenTool}
          headingLevel="h2"
        />
      </div>
    </section>
  );
}

export default UtilitiesPage;
