import type { ReactNode } from 'react';
import { Eye } from 'lucide-react';
import { useI18n } from '../../i18n';

export interface ToolEmptyPreviewProps {
  message?: string;
  icon?: ReactNode;
  className?: string;
}

/**
 * Placeholder shown in the main pane of workspace and split tools until a file
 * or input is provided. Uses existing design tokens and t() copy.
 */
export function ToolEmptyPreview({ message, icon, className }: ToolEmptyPreviewProps) {
  const { t } = useI18n();
  const label = message ?? t('toolLayout.emptyPreview');

  return (
    <div
      data-tool-empty-preview=""
      className={`flex min-h-[240px] w-full min-w-0 flex-col items-center justify-center gap-[var(--space-3)] rounded-[var(--radius-lg)] border border-dashed px-[var(--space-6)] py-[var(--space-10)] text-center${className ? ` ${className}` : ''}`}
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <span
        className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-full)]"
        style={{
          backgroundColor: 'var(--color-bg)',
          color: 'var(--color-text-muted)',
        }}
        aria-hidden="true"
      >
        {icon ?? <Eye size={24} strokeWidth={1.6} aria-hidden="true" />}
      </span>
      <p
        className="max-w-xs leading-relaxed"
        style={{
          color: 'var(--color-text-muted)',
          fontSize: 'var(--text-sm)',
        }}
      >
        {label}
      </p>
    </div>
  );
}
