import type { ToolLayoutMode, ToolRouteMeta } from '../../routeMeta/types';
import { stripLocalePrefix } from '../../i18n/seo';

export const DEFAULT_TOOL_LAYOUT_MODE: ToolLayoutMode = 'single';

export const TOOL_LAYOUT_CONTAINER_SINGLE_CLASS =
  'mx-auto w-full max-w-2xl px-[var(--space-4)] py-[var(--space-6)] md:px-[var(--space-6)] md:py-[var(--space-10)]';

export const TOOL_LAYOUT_CONTAINER_WIDE_CLASS =
  'mx-auto w-full max-w-[var(--container-max)] px-[var(--space-4)] py-[var(--space-6)] md:px-[var(--space-6)] md:py-[var(--space-10)]';

export const TOOL_LAYOUT_WORKSPACE_GRID_CLASS =
  'grid min-w-0 grid-cols-1 gap-[var(--space-6)] lg:grid-cols-[minmax(300px,380px)_minmax(0,1fr)] lg:items-start lg:gap-[var(--space-5)]';

export const TOOL_LAYOUT_SPLIT_GRID_CLASS =
  'grid min-w-0 grid-cols-1 gap-[var(--space-6)] lg:grid-cols-2 lg:items-start';

export const TOOL_LAYOUT_RAIL_STICKY_CLASS =
  'min-w-0 lg:sticky lg:top-[calc(var(--nav-height)+var(--space-4))] lg:max-h-[calc(100vh-var(--nav-height)-var(--space-8))] lg:overflow-y-auto';

export const TOOL_LAYOUT_RAIL_SPLIT_CLASS = 'contents lg:block lg:min-w-0';

export const TOOL_LAYOUT_RAIL_SPLIT_STICKY_CLASS =
  'contents lg:block lg:min-w-0 lg:sticky lg:top-[calc(var(--nav-height)+var(--space-4))] lg:max-h-[calc(100vh-var(--nav-height)-var(--space-8))] lg:overflow-y-auto';

export const TOOL_FOOTER_CONTAINER_CLASS =
  'mx-auto w-full max-w-[var(--container-max)] px-[var(--space-4)] pb-[var(--space-12)] md:px-[var(--space-6)]';

export const TOOL_FOOTER_GRID_CLASS =
  'grid min-w-0 grid-cols-1 gap-[var(--space-8)] lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-start';

export const MOBILE_ACTION_BAR_CLASS =
  'fixed inset-x-0 bottom-0 z-30 border-t px-[var(--space-4)] pt-[var(--space-3)] pb-[calc(var(--space-3)+env(safe-area-inset-bottom,0px))] backdrop-blur-md transition-opacity duration-150 motion-reduce:transition-none md:px-[var(--space-6)] lg:hidden';

export const MOBILE_ACTION_BAR_PAGE_PADDING_CLASS =
  'has-[[data-mobile-action-bar]]:pb-[calc(var(--space-12)+var(--space-8)+env(safe-area-inset-bottom,0px))] lg:has-[[data-mobile-action-bar]]:pb-0';

/**
 * Shared page thumbnail grid density: 2 cols below 480 px, 3 from 480 px,
 * 4 from md, and 5 from xl.
 */
export const PAGE_THUMBNAIL_GRID_CLASS =
  'grid min-w-0 grid-cols-2 gap-[var(--space-3)] min-[480px]:grid-cols-3 md:grid-cols-4 xl:grid-cols-5';

export function resolveToolLayoutMode(mode?: ToolLayoutMode): ToolLayoutMode {
  return mode ?? DEFAULT_TOOL_LAYOUT_MODE;
}

export function isWideToolLayoutMode(mode: ToolLayoutMode): boolean {
  return mode !== 'single';
}

export function getToolLayoutContainerClass(mode: ToolLayoutMode): string {
  return mode === 'single'
    ? TOOL_LAYOUT_CONTAINER_SINGLE_CLASS
    : TOOL_LAYOUT_CONTAINER_WIDE_CLASS;
}

export function getToolLayoutWorkspaceRailClass(railSticky: boolean): string {
  return railSticky ? TOOL_LAYOUT_RAIL_STICKY_CLASS : 'min-w-0';
}

export function getToolLayoutWorkspaceRailSplitClass(railSticky: boolean): string {
  return railSticky ? TOOL_LAYOUT_RAIL_SPLIT_STICKY_CLASS : TOOL_LAYOUT_RAIL_SPLIT_CLASS;
}

export function getToolLayoutModeForPath(
  path: string,
  routes: readonly Pick<ToolRouteMeta, 'path' | 'layout'>[]
): ToolLayoutMode {
  const barePath = stripLocalePrefix(path);
  const matched = routes.find((route) => route.path === barePath);
  return resolveToolLayoutMode(matched?.layout);
}
