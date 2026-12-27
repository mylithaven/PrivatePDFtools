import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { useI18n, type TranslationKey } from '../i18n';

export type ProcessingState = 'idle' | 'processing' | 'success' | 'error';

export interface ProcessingStatusProps {
  state: ProcessingState;
  progress?: number;
  message?: string;
}

const DEFAULT_LABEL_KEYS: Record<Exclude<ProcessingState, 'idle'>, TranslationKey> = {
  processing: 'processing.processing',
  success: 'processing.done',
  error: 'processing.error',
};

export function ProcessingStatus({ state, progress, message }: ProcessingStatusProps) {
  const { t } = useI18n();

  if (state === 'idle') return null;

  const hasDeterminateProgress = typeof progress === 'number' && Number.isFinite(progress);
  const clampedProgress = hasDeterminateProgress
    ? Math.max(0, Math.min(100, Math.round(progress)))
    : undefined;

  const displayMessage = message ?? t(DEFAULT_LABEL_KEYS[state]);

  const stateColor =
    state === 'success'
      ? 'var(--color-success)'
      : state === 'error'
        ? 'var(--color-error)'
        : 'var(--color-accent)';

  const surfaceBg =
    state === 'success'
      ? 'var(--color-success-soft)'
      : state === 'error'
        ? 'var(--color-error-soft)'
        : 'var(--color-surface)';

  return (
    <div
      role={state === 'error' ? 'alert' : 'status'}
      aria-live={state === 'error' ? 'assertive' : 'polite'}
      className="w-full rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)]"
      style={{
        backgroundColor: surfaceBg,
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex items-center justify-between gap-[var(--space-3)]">
        <div className="flex min-w-0 items-center gap-[var(--space-2)]">
          {state === 'processing' && (
            <Loader2
              size={16}
              strokeWidth={2}
              className="shrink-0 animate-spin"
              style={{ color: stateColor }}
              aria-hidden="true"
            />
          )}
          {state === 'success' && (
            <CheckCircle2
              size={16}
              strokeWidth={2}
              className="shrink-0"
              style={{ color: stateColor }}
              aria-hidden="true"
            />
          )}
          {state === 'error' && (
            <AlertCircle
              size={16}
              strokeWidth={2}
              className="shrink-0"
              style={{ color: stateColor }}
              aria-hidden="true"
            />
          )}
          <span
            className="truncate font-medium"
            style={{
              color: state === 'processing' ? 'var(--color-text)' : stateColor,
              fontSize: 'var(--text-sm)',
            }}
          >
            {displayMessage}
          </span>
        </div>

        {clampedProgress !== undefined && (
          <span
            className="shrink-0 font-medium tabular-nums"
            style={{
              color: state === 'processing' ? 'var(--color-text-muted)' : stateColor,
              fontSize: 'var(--text-xs)',
            }}
          >
            {clampedProgress}%
          </span>
        )}
      </div>

      {state !== 'error' && (
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={clampedProgress}
          aria-label={displayMessage}
          className="mt-[var(--space-2)] h-1.5 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.08)' }}
        >
          <div
            className="h-full rounded-full transition-[transform] duration-150 ease-out"
            style={{
              width: hasDeterminateProgress ? '100%' : '45%',
              backgroundColor: stateColor,
              transformOrigin: 'left center',
              transform: hasDeterminateProgress
                ? `scaleX(${(clampedProgress ?? 0) / 100})`
                : undefined,
            }}
          />
        </div>
      )}
    </div>
  );
}
