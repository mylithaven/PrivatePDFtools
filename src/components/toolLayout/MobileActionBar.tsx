import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { MOBILE_ACTION_BAR_CLASS, MOBILE_ACTION_BAR_SPACER_CLASS } from './layoutClasses';

export interface MobileActionBarProps {
  children: ReactNode;
  ariaLabel?: string;
}

interface ActiveMobileBarEntry {
  height: number | null;
}

const activeBars = new Map<string, ActiveMobileBarEntry>();
const listeners = new Set<() => void>();

interface ActiveMobileBarSnapshot {
  active: boolean;
  height: number | null;
}

const INACTIVE_SNAPSHOT: ActiveMobileBarSnapshot = { active: false, height: null };
let cachedSnapshot: ActiveMobileBarSnapshot = INACTIVE_SNAPSHOT;

function recomputeSnapshot() {
  if (activeBars.size === 0) {
    cachedSnapshot = INACTIVE_SNAPSHOT;
    return;
  }
  let maxHeight: number | null = null;
  for (const entry of activeBars.values()) {
    if (entry.height !== null && entry.height > 0) {
      maxHeight = maxHeight === null ? entry.height : Math.max(maxHeight, entry.height);
    }
  }
  cachedSnapshot = { active: true, height: maxHeight };
}

function emitActiveBarsChange() {
  recomputeSnapshot();
  for (const listener of listeners) {
    listener();
  }
}

function subscribeActiveBars(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getActiveBarsSnapshot(): ActiveMobileBarSnapshot {
  return cachedSnapshot;
}

function getActiveBarsServerSnapshot(): ActiveMobileBarSnapshot {
  return INACTIVE_SNAPSHOT;
}

/**
 * Fixed bottom action bar shown only below `lg` for primary tool actions
 * (Save, Apply, Download). Stays below Navbar (z-40) and dialogs (z-50).
 * Renders a matching `lg:hidden` spacer immediately after the bar so surrounding
 * tool layout content is never covered without relying on `:has()`.
 */
export function MobileActionBar({ children, ariaLabel }: MobileActionBarProps) {
  const instanceId = useId();
  const barRef = useRef<HTMLDivElement | null>(null);
  const [measuredHeight, setMeasuredHeight] = useState<number | null>(null);

  useEffect(() => {
    activeBars.set(instanceId, { height: null });
    emitActiveBarsChange();

    const el = barRef.current;
    if (!el) {
      return () => {
        activeBars.delete(instanceId);
        emitActiveBarsChange();
      };
    }

    const updateHeight = () => {
      const nextRaw = Math.ceil(el.getBoundingClientRect().height);
      const next = nextRaw > 0 ? nextRaw : null;
      setMeasuredHeight((prev) => (prev === next ? prev : next));
      const existing = activeBars.get(instanceId);
      if (existing && existing.height !== next) {
        activeBars.set(instanceId, { height: next });
        emitActiveBarsChange();
      }
    };

    updateHeight();

    if (typeof ResizeObserver === 'undefined') {
      return () => {
        activeBars.delete(instanceId);
        emitActiveBarsChange();
      };
    }

    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);

    return () => {
      observer.disconnect();
      activeBars.delete(instanceId);
      emitActiveBarsChange();
    };
  }, [instanceId]);

  const spacerStyle = measuredHeight ? { height: `${measuredHeight}px` } : undefined;

  return (
    <>
      <div
        ref={barRef}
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
      <div
        data-mobile-action-bar-spacer=""
        aria-hidden="true"
        className={MOBILE_ACTION_BAR_SPACER_CLASS}
        style={spacerStyle}
      />
    </>
  );
}

/**
 * Reserves matching bottom clearance below the page footer on `< lg` whenever a
 * MobileActionBar is mounted, without using CSS `:has()`.
 */
export function MobileActionBarPageSpacer() {
  const snapshot = useSyncExternalStore(
    subscribeActiveBars,
    getActiveBarsSnapshot,
    getActiveBarsServerSnapshot
  );

  if (!snapshot.active) {
    return null;
  }

  return (
    <div
      data-mobile-action-bar-page-spacer=""
      aria-hidden="true"
      className={MOBILE_ACTION_BAR_SPACER_CLASS}
      style={snapshot.height ? { height: `${snapshot.height}px` } : undefined}
    />
  );
}
