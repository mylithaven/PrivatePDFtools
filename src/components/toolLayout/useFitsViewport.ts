import { useEffect, useState, type RefObject } from 'react';

const DEFAULT_NAV_HEIGHT_PX = 56;
const DEFAULT_SPACE_4_PX = 16;

export function doesElementFitViewport(
  elementHeight: number,
  viewportHeight: number,
  navHeight: number,
  space4: number
): boolean {
  if (
    !Number.isFinite(elementHeight) ||
    !Number.isFinite(viewportHeight) ||
    !Number.isFinite(navHeight) ||
    !Number.isFinite(space4)
  ) {
    return false;
  }
  const availableHeight = viewportHeight - navHeight - 2 * space4;
  return availableHeight > 0 && elementHeight > 0 && elementHeight <= availableHeight;
}

function readCssLengthPx(name: string, fallback: number): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  if (!raw) return fallback;
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : fallback;
}

/**
 * Returns true only after measuring that `ref`'s height fits inside the
 * viewport below the navbar with vertical breathing room (`2 * --space-4`).
 * Defaults to false on first render and SSR to avoid layout shifts.
 */
export function useFitsViewport(
  ref: RefObject<HTMLElement | null>,
  enabled = true
): boolean {
  const [fits, setFits] = useState(false);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      setFits(false);
      return;
    }

    const el = ref.current;
    if (!el) {
      setFits(false);
      return;
    }

    const measure = () => {
      const height = el.getBoundingClientRect().height;
      const navHeight = readCssLengthPx('--nav-height', DEFAULT_NAV_HEIGHT_PX);
      const space4 = readCssLengthPx('--space-4', DEFAULT_SPACE_4_PX);
      const next = doesElementFitViewport(height, window.innerHeight, navHeight, space4);
      setFits((prev) => (prev === next ? prev : next));
    };

    measure();

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    observer?.observe(el);
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [ref, enabled]);

  return enabled && fits;
}
