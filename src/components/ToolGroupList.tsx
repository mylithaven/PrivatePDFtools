import type { MouseEvent } from 'react';
import { ChevronRight } from 'lucide-react';
import { localizePath, useI18n } from '../i18n';
import { getLocalizedGroupLabel, getLocalizedToolSummary } from '../lib/hubSeo';
import type { ToolGroup, ToolRouteMeta } from '../routeMeta';
import { isModifiedLinkClick } from '../routes';
import { getToolCardIcon } from './toolIcons';

export interface ToolGroupListProps {
  groups: readonly ToolGroup[];
  tools: ToolRouteMeta[];
  onNavigate: (path: string) => void;
  headingLevel?: 'h2' | 'h3';
  showGroupPrefix?: Record<string, string>;
  showGroupHeadings?: boolean;
  preserveOrder?: boolean;
  pairedOnDesktop?: boolean;
}

export function ToolGroupList({
  groups,
  tools,
  onNavigate,
  headingLevel = 'h3',
  showGroupPrefix,
  showGroupHeadings = true,
  preserveOrder = false,
  pairedOnDesktop = false,
}: ToolGroupListProps) {
  const { locale } = useI18n();
  const gridClass = pairedOnDesktop
    ? 'grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-2'
    : 'grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4';

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onNavigate(path);
  };

  const renderCard = (tool: ToolRouteMeta) => {
    const summary = getLocalizedToolSummary(tool, locale);
    const href = localizePath(tool.path, locale);
    const Icon = getToolCardIcon(tool.path, tool.group);
    return (
      <a
        key={tool.path}
        href={href}
        onClick={(e) => handleLinkClick(e, tool.path)}
        className="group flex min-h-[78px] w-full items-center justify-between gap-[var(--space-3)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-[var(--space-4)] text-left transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-accent)] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{
          backgroundColor: 'var(--color-surface)',
          outlineColor: 'var(--color-accent)',
        }}
      >
        <div className="flex min-w-0 flex-1 items-center gap-[var(--space-3)]">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              color: 'var(--color-accent)',
            }}
            aria-hidden="true"
          >
            <Icon size={16} strokeWidth={1.75} />
          </span>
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
        </div>
        <ChevronRight
          size={18}
          strokeWidth={1.75}
          className="shrink-0 text-[var(--color-text-muted)] transition-colors duration-150 group-hover:text-[var(--color-accent)]"
          aria-hidden="true"
        />
      </a>
    );
  };

  if (!showGroupHeadings) {
    const orderedItems = preserveOrder
      ? tools
      : groups.flatMap((group) => tools.filter((tool) => tool.group === group));
    if (orderedItems.length === 0) return null;
    return <div className={gridClass}>{orderedItems.map(renderCard)}</div>;
  }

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
              <span className="ml-1.5 tabular-nums opacity-75">· {items.length}</span>
            </Heading>
            <div className={gridClass}>{items.map(renderCard)}</div>
          </div>
        );
      })}
    </div>
  );
}
