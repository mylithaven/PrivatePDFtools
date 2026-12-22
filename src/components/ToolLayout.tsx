import type { ReactNode } from 'react';
import { ArrowLeft, Lock, RotateCcw } from 'lucide-react';
import { useI18n } from '../i18n';

export interface ToolLayoutProps {
  title: string;
  description: string;
  dropzone: ReactNode;
  settings?: ReactNode;
  actions?: ReactNode;
  result?: ReactNode;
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
  onReset,
  resetLabel,
  privacyNote,
  onBack,
  backLabel,
}: ToolLayoutProps) {
  const { t } = useI18n();
  const resolvedResetLabel = resetLabel ?? t('toolLayout.reset');
  const resolvedPrivacyNote = privacyNote ?? t('toolLayout.defaultPrivacyNote');
  const resolvedBackLabel = backLabel ?? t('toolLayout.back');
  return (
    <section className="mx-auto w-full max-w-2xl px-[var(--space-4)] py-[var(--space-6)] md:px-[var(--space-6)] md:py-[var(--space-10)]">
      {onBack && (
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
          <span>{resolvedBackLabel}</span>
        </button>
      )}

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
            <span className="whitespace-nowrap">{resolvedResetLabel}</span>
          </button>
        )}
      </header>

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

      {resolvedPrivacyNote && (
        <footer
          className="mt-[var(--space-8)] flex items-center gap-[var(--space-2)] border-t pt-[var(--space-4)]"
          style={{
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-muted)',
            fontSize: 'var(--text-xs)',
          }}
        >
          <Lock size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
          <p className="leading-snug">{resolvedPrivacyNote}</p>
        </footer>
      )}
    </section>
  );
}
