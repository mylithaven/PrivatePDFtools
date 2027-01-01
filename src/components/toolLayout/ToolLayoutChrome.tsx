import type { ReactNode } from 'react';
import { ArrowLeft, Lock, RotateCcw } from 'lucide-react';

export interface ToolLayoutBackButtonProps {
  onBack: () => void;
  label: string;
}

export function ToolLayoutBackButton({ onBack, label }: ToolLayoutBackButtonProps) {
  return (
    <button
      type="button"
      onClick={onBack}
      className="mb-[var(--space-4)] inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] pr-2 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{
        color: 'var(--color-text-muted)',
        outlineColor: 'var(--color-accent)',
      }}
    >
      <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

export interface ToolLayoutHeaderProps {
  title: string;
  description: string;
  onReset?: () => void;
  resetLabel: string;
}

export function ToolLayoutHeader({
  title,
  description,
  onReset,
  resetLabel,
}: ToolLayoutHeaderProps) {
  return (
    <header className="mb-[var(--space-6)] flex items-start justify-between gap-[var(--space-4)]">
      <div className="min-w-0">
        <h1
          className="font-semibold tracking-tight"
          style={{
            color: 'var(--color-text)',
            fontSize: 'var(--text-2xl)',
            lineHeight: 1.2,
            textWrap: 'balance',
          }}
        >
          {title}
        </h1>
        <p
          className="mt-[var(--space-2)] leading-relaxed"
          style={{
            color: 'var(--color-text-muted)',
            fontSize: 'var(--text-sm)',
          }}
        >
          {description}
        </p>
      </div>

      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <RotateCcw size={15} strokeWidth={1.75} aria-hidden="true" />
          <span className="whitespace-nowrap">{resetLabel}</span>
        </button>
      )}
    </header>
  );
}

export interface ToolLayoutSingleStackProps {
  dropzone: ReactNode;
  settings?: ReactNode;
  actions?: ReactNode;
  result?: ReactNode;
}

export function ToolLayoutSingleStack({
  dropzone,
  settings,
  actions,
  result,
}: ToolLayoutSingleStackProps) {
  return (
    <div className="min-w-0 space-y-[var(--space-6)]">
      <div className="min-w-0">{dropzone}</div>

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

      {result && (
        <div
          className="min-w-0 space-y-[var(--space-3)] border-t pt-[var(--space-6)]"
          style={{ borderColor: 'var(--color-border)' }}
        >
          {result}
        </div>
      )}
    </div>
  );
}

export interface ToolLayoutFooterProps {
  privacyNote: string;
}

export function ToolLayoutFooter({ privacyNote }: ToolLayoutFooterProps) {
  return (
    <footer
      className="mt-[var(--space-8)] flex items-center gap-[var(--space-2)] border-t pt-[var(--space-4)]"
      style={{
        borderColor: 'var(--color-border)',
        color: 'var(--color-text-muted)',
        fontSize: 'var(--text-xs)',
      }}
    >
      <Lock size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
      <p className="leading-snug">{privacyNote}</p>
    </footer>
  );
}
