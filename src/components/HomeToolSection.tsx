import type { MouseEvent } from 'react';
import type { ToolGroup } from '../routeMeta';
import type { ToolRoute } from '../routes';
import { ToolGroupList } from './ToolGroupList';
import { localizePath, useI18n } from '../i18n';
import { isModifiedLinkClick } from '../routes';

export interface HomeToolSectionConfig {
  headingId: string;
  title: string;
  count: number;
  hubPath: string;
  groups: readonly ToolGroup[];
  tools: ToolRoute[];
}

export interface HomeToolSectionProps {
  section: HomeToolSectionConfig;
  isSecondInPair?: boolean;
  onNavigate: (path: string) => void;
}

export function HomeToolSection({
  section,
  isSecondInPair = false,
  onNavigate,
}: HomeToolSectionProps) {
  const { locale, t } = useI18n();
  const hubHref = localizePath(section.hubPath, locale);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onNavigate(section.hubPath);
  };

  return (
    <section
      aria-labelledby={section.headingId}
      className={
        isSecondInPair
          ? 'min-w-0 border-t pt-[var(--space-6)] xl:border-t-0 xl:pt-0'
          : 'min-w-0'
      }
      style={isSecondInPair ? { borderColor: 'var(--color-border)' } : undefined}
    >
      <div className="mb-[var(--space-4)] flex items-baseline justify-between gap-[var(--space-4)]">
        <h2
          id={section.headingId}
          className="font-semibold tracking-tight"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
        >
          {section.title}
          <span
            className="ml-2 font-normal tabular-nums"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            · {section.count}
          </span>
        </h2>
        <a
          href={hubHref}
          onClick={handleLinkClick}
          className="shrink-0 whitespace-nowrap text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
        >
          {t('home.sections.viewAll')}
        </a>
      </div>

      <ToolGroupList
        groups={section.groups}
        tools={section.tools}
        onNavigate={onNavigate}
        showGroupHeadings={false}
        preserveOrder
        pairedOnDesktop
      />
    </section>
  );
}
