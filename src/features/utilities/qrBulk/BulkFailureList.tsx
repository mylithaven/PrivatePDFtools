import { useI18n } from '../../../i18n';
import type { BulkLineFailure } from './useBulkQrGenerator';

export function BulkFailureList({ failures }: { failures: readonly BulkLineFailure[] }) {
  const { t } = useI18n();
  if (failures.length === 0) return null;

  return (
    <ul
      role="alert"
      className="max-h-40 space-y-1 overflow-y-auto rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
      style={{
        backgroundColor: 'var(--color-error-soft)',
        borderColor: 'var(--color-error)',
        color: 'var(--color-error)',
      }}
    >
      {failures.map((f) => (
        <li key={f.lineNumber}>
          <strong>{t('qrBulk.lineErrorPrefix').replace('{line}', String(f.lineNumber))}</strong>{' '}
          {f.reason}
        </li>
      ))}
    </ul>
  );
}
