import { createContext, useContext, type ReactNode } from 'react';
import type { ToolLayoutMode } from '../../routeMeta/types';
import { DEFAULT_TOOL_LAYOUT_MODE, resolveToolLayoutMode } from './layoutClasses';

const ToolLayoutModeContext = createContext<ToolLayoutMode>(DEFAULT_TOOL_LAYOUT_MODE);

export interface ToolLayoutModeProviderProps {
  mode?: ToolLayoutMode;
  children: ReactNode;
}

export function ToolLayoutModeProvider({ mode, children }: ToolLayoutModeProviderProps) {
  return (
    <ToolLayoutModeContext.Provider value={resolveToolLayoutMode(mode)}>
      {children}
    </ToolLayoutModeContext.Provider>
  );
}

/**
 * Reads the layout mode declared in ToolRouteMeta for the current tool route.
 * Always resolves deterministically from first render (defaults to 'single').
 */
export function useToolLayoutMode(): ToolLayoutMode {
  return useContext(ToolLayoutModeContext);
}
