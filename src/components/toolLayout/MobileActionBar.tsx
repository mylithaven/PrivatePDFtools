import type { ReactNode } from 'react';
import { MOBILE_ACTION_BAR_CLASS, MOBILE_ACTION_BAR_PAGE_PADDING_CLASS } from './layoutClasses';

export { MOBILE_ACTION_BAR_PAGE_PADDING_CLASS };

export interface MobileActionBarProps {
  children: ReactNode;
  ariaLabel?: string;
}

/**
 * Fixed bottom action bar shown only below `lg` for primary tool actions
 * (Save, Apply, Download). Stays below Navbar (z-40) and dialogs (z-50).
 */
export function MobileActionBar({ children, ariaLabel }: MobileActionBarProps) {
  return (
    <div
      data-mobile-action-bar=""
      role={ariaLabel ? 'region' : undefined}
      aria-label={ariaLabel}
      className={MOBILE_ACTION_BAR_CLASS}
      style={{
        backgroundColor: 'var(--color-surface-elevated)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="mx-auto flex w-full max-w-[var(--container-max)] flex-wrap items-center justify-end gap-[var(--space-3)]">
        {children}
      </div>
    </div>
  );
}
