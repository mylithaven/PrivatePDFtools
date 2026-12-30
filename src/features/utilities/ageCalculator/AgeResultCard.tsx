import { AlertCircle, CheckCircle2, XCircle } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { AgeResult } from './ageCalculatorLogic';

export interface AgeEligibilityDisplay {
  status: 'pass' | 'fail' | 'invalid';
  message: string;
}

export interface AgeResultCardProps {
  result: AgeResult;
  eligibility: AgeEligibilityDisplay | null;
}

export function AgeResultCard({ result, eligibility }: AgeResultCardProps) {
  const { t } = useI18n();

  return (
    <div
      className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="grid grid-cols-3 gap-[var(--space-3)] text-center">
        {[
          { label: t('ageCalc.result.years'), value: result.years },
          { label: t('ageCalc.result.months'), value: result.months },
          { label: t('ageCalc.result.days'), value: result.days },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-[var(--radius-md)] border px-3 py-4"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div
              className="text-2xl font-semibold tabular-nums sm:text-3xl"
              style={{ color: 'var(--color-accent)' }}
            >
              {item.value}
            </div>
            <div
              className="mt-1 text-[var(--text-xs)] font-medium"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <div
        className="flex flex-wrap gap-x-5 gap-y-1 text-[var(--text-xs)] tabular-nums"
        style={{ color: 'var(--color-text-muted)' }}
      >
        <span>
          {t('ageCalc.totalMonths').replace('{count}', result.totalMonths.toLocaleString())}
        </span>
        <span>
          {(result.remainingDaysAfterWeeks === 1
            ? t('ageCalc.totalWeeksOne')
            : t('ageCalc.totalWeeksMany')
          )
            .replace('{weeks}', result.totalWeeks.toLocaleString())
            .replace('{days}', String(result.remainingDaysAfterWeeks))}
        </span>
        <span>
          {t('ageCalc.totalDays').replace('{count}', result.totalDays.toLocaleString())}
        </span>
      </div>

      {result.isLeapDayBirth && (
        <p
          className="rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)] leading-snug"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-muted)',
          }}
        >
          {t('ageCalc.leapDayNotice')}
        </p>
      )}

      {eligibility && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2 rounded-[var(--radius-md)] px-3 py-2.5 text-[var(--text-sm)] font-semibold"
          style={{
            backgroundColor:
              eligibility.status === 'pass'
                ? 'rgba(21, 128, 61, 0.12)'
                : eligibility.status === 'fail'
                  ? 'var(--color-error-soft)'
                  : 'var(--color-warning-soft)',
            color:
              eligibility.status === 'pass'
                ? '#15803d'
                : eligibility.status === 'fail'
                  ? 'var(--color-error)'
                  : 'var(--color-warning)',
          }}
        >
          {eligibility.status === 'pass' ? (
            <CheckCircle2 size={18} className="shrink-0" aria-hidden="true" />
          ) : eligibility.status === 'fail' ? (
            <XCircle size={18} className="shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
          )}
          <span>{eligibility.message}</span>
        </div>
      )}
    </div>
  );
}
