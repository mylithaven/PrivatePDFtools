import { Loader2 } from 'lucide-react';
import { useI18n } from '../i18n';

export function RouteFallback() {
  const { t } = useI18n();

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[40vh] w-full items-center justify-center gap-[var(--space-2)] px-[var(--space-4)]"
      style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
    >
      <Loader2 size={16} strokeWidth={2} className="animate-spin" aria-hidden="true" />
      <span>{t('routeFallback.loading')}</span>
    </div>
  );
}
