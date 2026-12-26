import type { MouseEvent } from 'react';
import {
  ArrowLeftRight,
  ChevronRight,
  Code2,
  FileText,
  Image as ImageIcon,
  QrCode,
  Shield,
  Wrench,
} from 'lucide-react';
import { localizePath, useI18n } from '../i18n';
import type { HubPath, LocalizedHubContent } from '../lib/hubSeo';
import { isModifiedLinkClick } from '../routes';

export interface RelatedSectionsPanelProps {
  hub: LocalizedHubContent;
  onOpenTool: (routePath: string) => void;
}

interface CrossLinkEntry {
  path: HubPath;
  label: string;
  before?: string;
  after?: string;
}

function getHubBadgeMeta(path: HubPath) {
  switch (path) {
    case '/private':
      return {
        Icon: Shield,
        iconBoxClass: 'bg-[var(--color-success-soft)] text-[var(--color-success)]',
        labelClass: 'text-[var(--color-success)]',
        chevronClass: 'group-hover:text-[var(--color-success)]',
      };
    case '/pdf':
      return {
        Icon: FileText,
        iconBoxClass: 'bg-[var(--color-accent-soft)] text-[var(--color-accent)]',
        labelClass: 'text-[var(--color-accent)]',
        chevronClass: 'group-hover:text-[var(--color-accent)]',
      };
    case '/convert':
      return {
        Icon: ArrowLeftRight,
        iconBoxClass: 'bg-[var(--color-accent-soft)] text-[var(--color-accent)]',
        labelClass: 'text-[var(--color-accent)]',
        chevronClass: 'group-hover:text-[var(--color-accent)]',
      };
    case '/image':
      return {
        Icon: ImageIcon,
        iconBoxClass: 'bg-[var(--color-accent-soft)] text-[var(--color-accent)]',
        labelClass: 'text-[var(--color-accent)]',
        chevronClass: 'group-hover:text-[var(--color-accent)]',
      };
    case '/qr':
      return {
        Icon: QrCode,
        iconBoxClass: 'bg-[var(--color-accent-soft)] text-[var(--color-accent)]',
        labelClass: 'text-[var(--color-accent)]',
        chevronClass: 'group-hover:text-[var(--color-accent)]',
      };
    case '/developer':
      return {
        Icon: Code2,
        iconBoxClass: 'bg-[var(--color-accent-soft)] text-[var(--color-accent)]',
        labelClass: 'text-[var(--color-accent)]',
        chevronClass: 'group-hover:text-[var(--color-accent)]',
      };
    case '/utilities':
    default:
      return {
        Icon: Wrench,
        iconBoxClass: 'bg-[var(--color-accent-soft)] text-[var(--color-accent)]',
        labelClass: 'text-[var(--color-accent)]',
        chevronClass: 'group-hover:text-[var(--color-accent)]',
      };
  }
}

export function RelatedSectionsPanel({ hub, onOpenTool }: RelatedSectionsPanelProps) {
  const { locale } = useI18n();
  const entries: CrossLinkEntry[] = [];

  if (hub.crossLinkPath && hub.crossLinkLabel) {
    entries.push({
      path: hub.crossLinkPath,
      label: hub.crossLinkLabel,
      before: hub.crossLinkBefore,
      after: hub.crossLinkAfter,
    });
  }
  if (hub.secondaryCrossLinkPath && hub.secondaryCrossLinkLabel) {
    entries.push({
      path: hub.secondaryCrossLinkPath,
      label: hub.secondaryCrossLinkLabel,
      before: hub.secondaryCrossLinkBefore,
      after: hub.secondaryCrossLinkAfter,
    });
  }

  if (entries.length === 0) {
    return null;
  }

  const relatedSectionsLabel =
    locale === 'hi'
      ? 'संबंधित टूल सेक्शन'
      : locale === 'mr'
        ? 'संबंधित टूल विभाग'
        : 'Related tool sections';

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onOpenTool(path);
  };

  return (
    <aside
      aria-label={relatedSectionsLabel}
      className="w-full shrink-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] lg:w-[23rem]"
    >
      <div className="divide-y divide-[var(--color-border)]">
        {entries.map((entry) => {
          const { Icon, iconBoxClass, labelClass, chevronClass } = getHubBadgeMeta(entry.path);
          return (
            <a
              key={entry.path}
              href={localizePath(entry.path, locale)}
              onClick={(e) => handleLinkClick(e, entry.path)}
              className="group flex items-start gap-[var(--space-3)] px-[var(--space-4)] py-[var(--space-3)] transition-colors duration-150 hover:bg-[var(--color-bg)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-accent)]"
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] ${iconBoxClass}`}
              >
                <Icon size={16} strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1 text-[var(--text-xs)] leading-relaxed text-[var(--color-text-muted)]">
                {entry.before}
                <span className={`font-semibold underline underline-offset-2 ${labelClass}`}>
                  {entry.label}
                </span>
                {entry.after}
              </span>
              <ChevronRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className={`mt-1 shrink-0 text-[var(--color-text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 ${chevronClass}`}
              />
            </a>
          );
        })}
      </div>
    </aside>
  );
}
