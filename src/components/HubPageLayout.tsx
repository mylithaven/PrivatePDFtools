import type { ReactNode } from 'react';
import { RelatedSectionsPanel } from './RelatedSectionsPanel';
import type { LocalizedHubContent } from '../lib/hubSeo';

export interface HubPageLayoutProps {
  hub: LocalizedHubContent;
  onOpenTool: (routePath: string) => void;
  children: ReactNode;
}

export function HubPageLayout({ hub, onOpenTool, children }: HubPageLayoutProps) {
  const hasCrossLinks = Boolean(
    (hub.crossLinkPath && hub.crossLinkLabel) ||
      (hub.secondaryCrossLinkPath && hub.secondaryCrossLinkLabel)
  );

  return (
    <section
      className="mx-auto w-full px-[var(--space-4)] py-[var(--space-8)] md:px-[var(--space-6)]"
      style={{ maxWidth: 'var(--container-max)' }}
    >
      <div
        className={
          hasCrossLinks
            ? 'grid grid-cols-1 gap-y-[var(--space-8)] md:grid-cols-[minmax(0,1fr)_20rem] md:items-start md:gap-x-[var(--space-8)] lg:grid-cols-[minmax(0,1fr)_23rem]'
            : 'grid grid-cols-1 gap-y-[var(--space-8)]'
        }
      >
        <div className="order-1 min-w-0">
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

        <div className={hasCrossLinks ? 'order-2 md:order-3 md:col-span-2' : 'order-2'}>
          {children}
        </div>

        {hasCrossLinks && (
          <div className="order-3 md:order-2">
            <RelatedSectionsPanel hub={hub} onOpenTool={onOpenTool} />
          </div>
        )}
      </div>
    </section>
  );
}
