import { ToolGroupList } from './ToolGroupList';
import { localizePath, useI18n } from '../i18n';
import { getHubContent } from '../lib/hubSeo';
import { TOOL_ROUTE_META, UTILITY_GROUPS } from '../routeMeta';
import { isModifiedLinkClick } from '../routes';

export interface MoreToolsPageProps {
  onOpenTool: (routePath: string) => void;
}

export function MoreToolsPage({ onOpenTool }: MoreToolsPageProps) {
  const { locale } = useI18n();
  const hub = getHubContent('/utilities', locale);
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
        {hub.heading}
      </h1>
      <p
        className="mt-[var(--space-2)] max-w-3xl leading-relaxed"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
      >
        {hub.intro}
      </p>

      <div className="mt-[var(--space-8)]">
        <ToolGroupList
          groups={UTILITY_GROUPS}
          tools={tools}
          onNavigate={onOpenTool}
          headingLevel="h2"
        />
      </div>

      {hub.crossLinkPath && hub.crossLinkLabel && (
        <p
          className="mt-[var(--space-8)] text-[var(--text-sm)]"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {hub.crossLinkBefore}
          <a
            href={localizePath(hub.crossLinkPath, locale)}
            onClick={(e) => {
              if (isModifiedLinkClick(e)) return;
              e.preventDefault();
              onOpenTool(hub.crossLinkPath!);
            }}
            className="font-medium underline underline-offset-2"
            style={{ color: 'var(--color-accent)' }}
          >
            {hub.crossLinkLabel}
          </a>
          {hub.crossLinkAfter}
        </p>
      )}

      {hub.secondaryCrossLinkPath && hub.secondaryCrossLinkLabel && (
        <p
          className="mt-[var(--space-2)] text-[var(--text-sm)]"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {hub.secondaryCrossLinkBefore}
          <a
            href={localizePath(hub.secondaryCrossLinkPath, locale)}
            onClick={(e) => {
              if (isModifiedLinkClick(e)) return;
              e.preventDefault();
              onOpenTool(hub.secondaryCrossLinkPath!);
            }}
            className="font-medium underline underline-offset-2"
            style={{ color: 'var(--color-accent)' }}
          >
            {hub.secondaryCrossLinkLabel}
          </a>
          {hub.secondaryCrossLinkAfter}
        </p>
      )}
    </section>
  );
}

export default MoreToolsPage;
