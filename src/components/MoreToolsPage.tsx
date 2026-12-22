import { ToolGroupList } from './ToolGroupList';
import { TOOL_ROUTE_META, UTILITY_GROUPS } from '../routeMeta';

export interface MoreToolsPageProps {
  onOpenTool: (routePath: string) => void;
}

export function MoreToolsPage({ onOpenTool }: MoreToolsPageProps) {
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
        More Tools
      </h1>
      <p
        className="mt-[var(--space-2)]"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
      >
        Everyday local utilities that run inside your browser memory—no uploads, no accounts, and no tracking.
      </p>

      <div className="mt-[var(--space-8)]">
        <ToolGroupList
          groups={UTILITY_GROUPS}
          tools={tools}
          onNavigate={onOpenTool}
          headingLevel="h2"
        />
      </div>

      <p
        className="mt-[var(--space-8)] text-[var(--text-sm)]"
        style={{ color: 'var(--color-text-muted)' }}
      >
        Looking for security utilities? Visit{' '}
        <a
          href="/private"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onOpenTool('/private');
          }}
          className="font-medium underline underline-offset-2"
          style={{ color: 'var(--color-accent)' }}
        >
          Privacy Tools
        </a>{' '}
        for the local Password Generator.
      </p>
    </section>
  );
}

export default MoreToolsPage;
