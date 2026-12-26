import { ChevronRight, Code2, Shield } from 'lucide-react';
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
  const hasCrossLinks = Boolean(
    (hub.crossLinkPath && hub.crossLinkLabel) ||
      (hub.secondaryCrossLinkPath && hub.secondaryCrossLinkLabel)
  );
  const relatedSectionsLabel =
    locale === 'hi'
      ? 'संबंधित टूल सेक्शन'
      : locale === 'mr'
        ? 'संबंधित टूल विभाग'
        : 'Related tool sections';

  return (
    <section
      className="mx-auto w-full px-[var(--space-4)] py-[var(--space-8)] md:px-[var(--space-6)]"
      style={{ maxWidth: 'var(--container-max)' }}
    >
      <div className="flex flex-col gap-[var(--space-6)] lg:flex-row lg:items-start lg:justify-between lg:gap-[var(--space-8)]">
        <div className="min-w-0 flex-1">
          <h1
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-2xl)' }}
          >
            {hub.heading}
          </h1>
          <p
            className="mt-[var(--space-2)] max-w-2xl leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {hub.intro}
          </p>
        </div>

        {hasCrossLinks && (
          <aside
            aria-label={relatedSectionsLabel}
            className="w-full shrink-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] lg:w-[23rem]"
          >
            <div className="divide-y divide-[var(--color-border)]">
              {hub.crossLinkPath && hub.crossLinkLabel && (
                <a
                  href={localizePath(hub.crossLinkPath, locale)}
                  onClick={(e) => {
                    if (isModifiedLinkClick(e)) return;
                    e.preventDefault();
                    onOpenTool(hub.crossLinkPath!);
                  }}
                  className="group flex items-start gap-[var(--space-3)] px-[var(--space-4)] py-[var(--space-3)] transition-colors duration-150 hover:bg-[var(--color-bg)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                  >
                    <Code2 size={16} strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0 flex-1 text-[var(--text-xs)] leading-relaxed text-[var(--color-text-muted)]">
                    {hub.crossLinkBefore}
                    <span className="font-semibold text-[var(--color-accent)] underline underline-offset-2">
                      {hub.crossLinkLabel}
                    </span>
                    {hub.crossLinkAfter}
                  </span>
                  <ChevronRight
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[var(--color-text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--color-accent)]"
                  />
                </a>
              )}

              {hub.secondaryCrossLinkPath && hub.secondaryCrossLinkLabel && (
                <a
                  href={localizePath(hub.secondaryCrossLinkPath, locale)}
                  onClick={(e) => {
                    if (isModifiedLinkClick(e)) return;
                    e.preventDefault();
                    onOpenTool(hub.secondaryCrossLinkPath!);
                  }}
                  className="group flex items-start gap-[var(--space-3)] px-[var(--space-4)] py-[var(--space-3)] transition-colors duration-150 hover:bg-[var(--color-bg)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-success-soft)] text-[var(--color-success)]"
                  >
                    <Shield size={16} strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0 flex-1 text-[var(--text-xs)] leading-relaxed text-[var(--color-text-muted)]">
                    {hub.secondaryCrossLinkBefore}
                    <span className="font-semibold text-[var(--color-success)] underline underline-offset-2">
                      {hub.secondaryCrossLinkLabel}
                    </span>
                    {hub.secondaryCrossLinkAfter}
                  </span>
                  <ChevronRight
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[var(--color-text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--color-success)]"
                  />
                </a>
              )}
            </div>
          </aside>
        )}
      </div>

      <div className="mt-[var(--space-8)]">
        <ToolGroupList
          groups={UTILITY_GROUPS}
          tools={tools}
          onNavigate={onOpenTool}
          headingLevel="h2"
        />
      </div>
    </section>
  );
}

export default MoreToolsPage;
