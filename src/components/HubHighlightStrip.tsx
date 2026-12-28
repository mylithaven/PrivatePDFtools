import type { LucideIcon } from 'lucide-react';

export interface HubHighlightStripProps {
  icon: LucideIcon;
  text: string;
}

export function HubHighlightStrip({ icon: Icon, text }: HubHighlightStripProps) {
  return (
    <div
      className="mb-[var(--space-6)] flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border border-[var(--color-border)] px-[var(--space-4)] py-[var(--space-2)] sm:items-center"
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      <Icon
        size={16}
        strokeWidth={1.75}
        className="mt-0.5 shrink-0 sm:mt-0"
        style={{ color: 'var(--color-accent)' }}
        aria-hidden="true"
      />
      <p
        className="min-w-0 leading-snug"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
      >
        {text}
      </p>
    </div>
  );
}
