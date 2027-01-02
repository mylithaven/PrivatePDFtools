import { useRef, type ReactNode } from 'react';
import { useI18n } from '../i18n';
import {
  getToolLayoutContainerClass,
  getToolLayoutWorkspaceRailClass,
  getToolLayoutWorkspaceRailSplitClass,
  TOOL_LAYOUT_SPLIT_GRID_CLASS,
  TOOL_LAYOUT_WORKSPACE_GRID_CLASS,
} from './toolLayout/layoutClasses';
import {
  ToolLayoutBackButton,
  ToolLayoutFooter,
  ToolLayoutHeader,
  ToolLayoutSingleStack,
} from './toolLayout/ToolLayoutChrome';
import { MobileActionBar } from './toolLayout/MobileActionBar';
import { ToolEmptyPreview, type ToolEmptyPreviewProps } from './toolLayout/ToolEmptyPreview';
import { useFitsViewport } from './toolLayout/useFitsViewport';
import {
  ToolLayoutModeProvider,
  useToolLayoutMode,
  type ToolLayoutModeProviderProps,
} from './toolLayout/useToolLayoutMode';

export {
  ToolEmptyPreview,
  ToolLayoutModeProvider,
  useToolLayoutMode,
  type ToolEmptyPreviewProps,
  type ToolLayoutModeProviderProps,
};
export type { ToolLayoutMode } from '../routeMeta/types';

export interface ToolLayoutProps {
  title: string;
  description: string;
  dropzone?: ReactNode;
  settings?: ReactNode;
  actions?: ReactNode;
  result?: ReactNode;
  rail?: ReactNode;
  railBelow?: ReactNode;
  main?: ReactNode;
  railSticky?: boolean;
  left?: ReactNode;
  right?: ReactNode;
  banner?: ReactNode;
  mobileActions?: ReactNode;
  onReset?: () => void;
  resetLabel?: string;
  privacyNote?: string;
  onBack?: () => void;
  backLabel?: string;
}

export function ToolLayout({
  title,
  description,
  dropzone,
  settings,
  actions,
  result,
  rail,
  railBelow,
  main,
  railSticky = false,
  left,
  right,
  banner,
  mobileActions,
  onReset,
  resetLabel,
  privacyNote,
  onBack,
  backLabel,
}: ToolLayoutProps) {
  const { t } = useI18n();
  const mode = useToolLayoutMode();
  const railRef = useRef<HTMLDivElement>(null);
  const railFitsViewport = useFitsViewport(railRef, mode === 'workspace' && railSticky);
  const effectiveRailSticky = railSticky && railFitsViewport;
  const resolvedResetLabel = resetLabel ?? t('toolLayout.reset');
  const resolvedPrivacyNote = privacyNote ?? t('toolLayout.defaultPrivacyNote');
  const resolvedBackLabel = backLabel ?? t('toolLayout.back');

  const renderFallbackControls = () => (
    <div className="min-w-0 space-y-[var(--space-6)]">
      {dropzone && <div className="min-w-0">{dropzone}</div>}
      {settings && (
        <div
          className="min-w-0 rounded-[var(--radius-lg)] border p-[var(--space-4)] md:p-[var(--space-5)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          {settings}
        </div>
      )}
      {actions && (
        <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center">
          {actions}
        </div>
      )}
    </div>
  );

  const renderBody = () => {
    if (mode === 'workspace') {
      const hasExplicitSlots =
        rail !== undefined || railBelow !== undefined || main !== undefined;
      const railContent = hasExplicitSlots ? rail : renderFallbackControls();
      const mainContent = hasExplicitSlots ? main : result;
      if (railBelow !== undefined) {
        return (
          <div className={TOOL_LAYOUT_WORKSPACE_GRID_CLASS}>
            <div ref={railRef} className={getToolLayoutWorkspaceRailSplitClass(effectiveRailSticky)}>
              <div className="order-1 min-w-0 lg:order-none">{railContent}</div>
              {railBelow ? (
                <div className="order-3 min-w-0 lg:order-none lg:mt-[var(--space-4)]">
                  {railBelow}
                </div>
              ) : null}
            </div>
            <div className="order-2 min-w-0 lg:order-none">{mainContent}</div>
          </div>
        );
      }
      return (
        <div className={TOOL_LAYOUT_WORKSPACE_GRID_CLASS}>
          <div ref={railRef} className={getToolLayoutWorkspaceRailClass(effectiveRailSticky)}>
            {railContent}
          </div>
          <div className="min-w-0">{mainContent}</div>
        </div>
      );
    }

    if (mode === 'split') {
      const hasExplicitSlots = left !== undefined || right !== undefined;
      const leftContent = hasExplicitSlots ? left : renderFallbackControls();
      const rightContent = hasExplicitSlots ? right : result;
      return (
        <div className={TOOL_LAYOUT_SPLIT_GRID_CLASS}>
          <div className="min-w-0">{leftContent}</div>
          <div className="min-w-0">{rightContent}</div>
        </div>
      );
    }

    return (
      <ToolLayoutSingleStack
        dropzone={dropzone}
        settings={settings}
        actions={actions}
        result={result}
      />
    );
  };

  return (
    <section className={getToolLayoutContainerClass(mode)}>
      {onBack && <ToolLayoutBackButton onBack={onBack} label={resolvedBackLabel} />}

      <ToolLayoutHeader
        title={title}
        description={description}
        onReset={onReset}
        resetLabel={resolvedResetLabel}
      />

      {banner ? <div className="mb-[var(--space-6)] min-w-0">{banner}</div> : null}

      {renderBody()}

      {resolvedPrivacyNote && <ToolLayoutFooter privacyNote={resolvedPrivacyNote} />}

      {mobileActions ? <MobileActionBar>{mobileActions}</MobileActionBar> : null}
    </section>
  );
}
