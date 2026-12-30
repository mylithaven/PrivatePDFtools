import { useI18n } from '../../../i18n';
import { getAuthBadgeColors } from './emailHeaderDisplay';
import type { AuthMechanismResult, EmailHeaderAnalysis } from './emailHeaderParser';

interface AuthMechanismCardProps {
  label: string;
  items: AuthMechanismResult[];
}

function AuthMechanismCard({ label, items }: AuthMechanismCardProps) {
  const { t } = useI18n();
  const primary = items[0] ?? null;
  const colors = primary ? getAuthBadgeColors(primary.result) : getAuthBadgeColors('none');

  return (
    <div
      className="space-y-2 rounded-[var(--radius-md)] border p-[var(--space-3)]"
      style={{
        backgroundColor: 'var(--color-bg)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
          {label}
        </span>
        <span
          className="rounded-[var(--radius-sm)] px-2 py-0.5 font-mono text-[var(--text-xs)] font-semibold uppercase"
          style={{ backgroundColor: colors.bg, color: colors.color }}
        >
          {primary ? primary.result : t('emailHeader.authNotFound')}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('emailHeader.authNoEntry').replace('{label}', label)}
        </p>
      ) : (
        <div className="space-y-1.5">
          {items.map((item, idx) => {
            const c = getAuthBadgeColors(item.result);
            return (
              <div key={`${item.mechanism}-${idx}`} className="space-y-0.5 text-[var(--text-xs)]">
                <p style={{ color: 'var(--color-text-muted)' }}>
                  {t('emailHeader.authRecordedBy')}{' '}
                  <strong style={{ color: 'var(--color-text)' }}>{item.authServId}</strong>
                  {items.length > 1 && (
                    <span
                      className="ml-1.5 rounded px-1.5 py-0.5 font-mono font-medium uppercase"
                      style={{ backgroundColor: c.bg, color: c.color }}
                    >
                      {item.result}
                    </span>
                  )}
                </p>
                {item.details && (
                  <p className="break-all font-mono" style={{ color: 'var(--color-text-muted)' }}>
                    {item.details}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export interface EmailHeaderAuthSectionProps {
  analysis: EmailHeaderAnalysis;
}

export function EmailHeaderAuthSection({ analysis }: EmailHeaderAuthSectionProps) {
  const { t } = useI18n();

  return (
    <section className="space-y-[var(--space-3)]" aria-labelledby="auth-heading">
      <div>
        <h2 id="auth-heading" className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
          {t('emailHeader.authHeading')}
        </h2>
        <p className="mt-0.5 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('emailHeader.authSubheading')}
        </p>
      </div>

      <div className="grid gap-[var(--space-3)] sm:grid-cols-3">
        <AuthMechanismCard label="SPF" items={analysis.spfSummary} />
        <AuthMechanismCard label="DKIM" items={analysis.dkimSummary} />
        <AuthMechanismCard label="DMARC" items={analysis.dmarcSummary} />
      </div>
    </section>
  );
}
