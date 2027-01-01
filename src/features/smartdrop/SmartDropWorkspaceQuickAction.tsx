import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { localizePath, useI18n } from '../../i18n';
import { ToolPickerQuickActionView } from './ToolPickerQuickActionView';
import { QUICK_ACTION_FULL_TOOL_PATHS, type QuickActionDefinition } from './quickActionConfig';

export interface SmartDropWorkspaceQuickActionProps {
  action: QuickActionDefinition;
  files: File[];
  initialPresetKb?: number;
  onBack: () => void;
  onUseResultInAnotherTool: (resultKind: 'image' | 'pdf' | 'zip') => void;
  onExtractZip: (zipFile: File) => void;
  onOpenFullTool: (e: MouseEvent<HTMLAnchorElement>, path: string) => void;
}

export function SmartDropWorkspaceQuickAction({
  action,
  files,
  initialPresetKb,
  onBack,
  onUseResultInAnotherTool,
  onExtractZip,
  onOpenFullTool,
}: SmartDropWorkspaceQuickActionProps) {
  const { locale, t } = useI18n();
  const fullToolPath = QUICK_ACTION_FULL_TOOL_PATHS[action.id] ?? null;

  return (
    <div className="space-y-[var(--space-4)]">
      <h2 className="font-semibold tracking-tight" style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}>
        {t(action.titleKey)}
      </h2>
      <ToolPickerQuickActionView
        action={action}
        files={files}
        initialPresetKb={initialPresetKb}
        onBack={onBack}
        onUseResultInAnotherTool={onUseResultInAnotherTool}
        onExtractZip={onExtractZip}
      />
      {fullToolPath && (
        <div className="border-t pt-[var(--space-3)]" style={{ borderColor: 'var(--color-border)' }}>
          <a
            href={localizePath(fullToolPath, locale)}
            onClick={(e) => onOpenFullTool(e, fullToolPath)}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <span>{t('smartDrop.page.openFullTool')}</span>
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
