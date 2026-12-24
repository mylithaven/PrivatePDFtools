import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

const CHUNK_RELOAD_FLAG = 'private-toolkit-chunk-reload';
const CACHE_PREFIX = 'private-toolkit-';

function getSessionFlag(): boolean {
  try {
    return window.sessionStorage.getItem(CHUNK_RELOAD_FLAG) === '1';
  } catch {
    return false;
  }
}

function setSessionFlag(): boolean {
  try {
    window.sessionStorage.setItem(CHUNK_RELOAD_FLAG, '1');
    return true;
  } catch {
    // If sessionStorage is blocked, avoid automatic reload loops.
    return false;
  }
}

export function clearChunkReloadFlag(): void {
  try {
    window.sessionStorage.removeItem(CHUNK_RELOAD_FLAG);
  } catch {
    // Ignore storage cleanup failures.
  }
}

/**
 * Reloads the page at most once per chunk-load failure sequence.
 * Guarded by sessionStorage so a persistently broken asset never loops.
 */
export function reloadOnceForChunkError(): boolean {
  if (typeof window === 'undefined' || getSessionFlag()) {
    return false;
  }
  if (!setSessionFlag()) {
    return false;
  }
  window.location.reload();
  return true;
}

/**
 * Wraps React.lazy so a failed dynamic import triggers one guarded page reload
 * before bubbling up to ErrorBoundary if it still fails.
 */
export function lazyWithReload<P extends object = Record<string, never>>(
  importer: () => Promise<{ default: ComponentType<P> }>
): LazyExoticComponent<ComponentType<P>> {
  return lazy(() =>
    importer()
      .then((mod) => {
        clearChunkReloadFlag();
        return mod;
      })
      .catch((error: unknown) => {
        if (reloadOnceForChunkError()) {
          return new Promise<{ default: ComponentType<P> }>(() => {});
        }
        throw error;
      })
  );
}

/**
 * Unregisters service workers, deletes app caches ("private-toolkit-*"),
 * resets the reload guard, and reloads the page.
 */
export async function clearSwAndCachesAndReload(): Promise<void> {
  try {
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((registration) => registration.unregister()));
    }
  } catch {
    // Ignore service worker cleanup failures in restricted contexts.
  }

  try {
    if (typeof window !== 'undefined' && 'caches' in window) {
      const keys = await window.caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX))
          .map((key) => window.caches.delete(key))
      );
    }
  } catch {
    // Ignore cache cleanup failures in restricted contexts.
  }

  clearChunkReloadFlag();
  if (typeof window !== 'undefined') {
    window.location.reload();
  }
}
