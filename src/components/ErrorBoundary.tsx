import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { useI18n } from '../i18n';
import { clearSwAndCachesAndReload } from '../lib/chunkReload';

export interface ErrorBoundaryProps {
  children: ReactNode;
  resetKey?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  reloading: boolean;
}

function ErrorFallbackView({
  reloading,
  onReload,
}: {
  reloading: boolean;
  onReload: () => void;
}) {
  const { t } = useI18n();

  return (
    <div className="mx-auto flex min-h-[50vh] w-full max-w-lg items-center justify-center px-[var(--space-4)] py-[var(--space-12)]">
      <div
        role="alert"
        className="w-full rounded-[var(--radius-lg)] border p-[var(--space-6)] text-center"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div
          className="mx-auto flex h-11 w-11 items-center justify-center rounded-full"
          style={{
            backgroundColor: 'var(--color-error-soft)',
            color: 'var(--color-error)',
          }}
        >
          <AlertCircle size={22} strokeWidth={1.75} aria-hidden="true" />
        </div>
        <h1
          className="mt-[var(--space-4)] font-semibold tracking-tight"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
        >
          {t('errorBoundary.title')}
        </h1>
        <p
          className="mt-[var(--space-2)] leading-relaxed"
          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
        >
          {t('errorBoundary.body')}
        </p>
        <button
          type="button"
          onClick={onReload}
          disabled={reloading}
          className="mt-[var(--space-5)] inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-5)] font-medium transition-opacity duration-150 hover:opacity-90 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <RefreshCw
            size={15}
            strokeWidth={1.75}
            aria-hidden="true"
            className={reloading ? 'animate-spin' : undefined}
          />
          <span>{reloading ? t('errorBoundary.reloading') : t('errorBoundary.reload')}</span>
        </button>
      </div>
    </div>
  );
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    reloading: false,
  };

  static getDerivedStateFromError(): Partial<ErrorBoundaryState> {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, reloading: false });
    }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Intentionally silent in UI; fallback screen offers clean cache reset & reload.
  }

  private handleReload = (): void => {
    this.setState({ reloading: true });
    void clearSwAndCachesAndReload();
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return <ErrorFallbackView reloading={this.state.reloading} onReload={this.handleReload} />;
  }
}
