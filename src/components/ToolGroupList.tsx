import type { MouseEvent } from 'react';
import { ChevronRight } from 'lucide-react';
import { localizePath, useI18n } from '../i18n';
import { getLocalizedGroupLabel, getLocalizedToolSummary } from '../lib/hubSeo';
import type { ToolGroup, ToolRouteMeta } from '../routeMeta';
import { isModifiedLinkClick } from '../routes';

export interface ToolGroupListProps {
  groups: readonly ToolGroup[];
  tools: ToolRouteMeta[];
  onNavigate: (path: string) => void;
  headingLevel?: 'h2' | 'h3';
  showGroupPrefix?: Record<string, string>;
}

export function ToolGroupList({
  groups,
  tools,
  onNavigate,
  headingLevel = 'h3',
  showGroupPrefix,
}: ToolGroupListProps) {
  const { locale } = useI18n();

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onNavigate(path);
  };

  const Heading = headingLevel;

  return (
    <div className="space-y-[var(--space-6)]">
      {groups.map((group) => {
        const items = tools.filter((tool) => tool.group === group);
        if (items.length === 0) return null;

        const groupLabel = getLocalizedGroupLabel(group, locale);
        const label = showGroupPrefix?.[group]
          ? `${showGroupPrefix[group]} · ${groupLabel}`
          : groupLabel;

        return (
          <div key={group}>
            <Heading
              className="mb-[var(--space-3)] font-semibold"
              style={{
                color: 'var(--color-text-muted)',
                fontSize: 'var(--text-sm)',
              }}
            >
              {label}
            </Heading>
            <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2 lg:grid-cols-3">
              {items.map((tool) => {
                const summary = getLocalizedToolSummary(tool, locale);
                const href = localizePath(tool.path, locale);
                return (
                  <a
                    key={tool.path}
                    href={href}
                    onClick={(e) => handleLinkClick(e, tool.path)}
                    className="flex min-h-[78px] w-full items-center justify-between gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)] text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    <div className="min-w-0">
                      <p
                        className="font-semibold"
                        style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
                      >
                        {summary.title}
                      </p>
                      <p
                        className="mt-1 leading-snug"
                        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                      >
                        {summary.description}
                      </p>
                    </div>
                    <ChevronRight
                      size={18}
                      strokeWidth={1.75}
                      className="shrink-0"
                      style={{ color: 'var(--color-text-muted)' }}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
