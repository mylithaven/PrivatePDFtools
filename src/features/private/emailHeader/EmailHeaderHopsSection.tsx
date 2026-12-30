import { ArrowRight } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { ReceivedHop } from './emailHeaderParser';

export interface EmailHeaderHopsSectionProps {
  receivedHops: ReceivedHop[];
}

export function EmailHeaderHopsSection({ receivedHops }: EmailHeaderHopsSectionProps) {
  const { t } = useI18n();

  return (
    <section className="space-y-[var(--space-3)]" aria-labelledby="hops-heading">
      <div>
        <h2 id="hops-heading" className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
          {t('emailHeader.hopsHeading').replace('{count}', String(receivedHops.length))}
        </h2>
        <p className="mt-0.5 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('emailHeader.hopsSubheading')}
        </p>
      </div>

      {receivedHops.length === 0 ? (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('emailHeader.noReceivedBefore')} <code className="font-mono">Received</code>{' '}
          {t('emailHeader.noReceivedAfter')}
        </p>
      ) : (
        <ol className="space-y-[var(--space-2)]">
          {receivedHops.map((hop) => (
            <li
              key={hop.hopNumber}
              className="space-y-1.5 rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                  {t('emailHeader.hopLabel').replace('{num}', String(hop.hopNumber))}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {hop.withProtocol && (
                    <span
                      className="rounded px-1.5 py-0.5 font-mono"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      {hop.withProtocol}
                    </span>
                  )}
                  {hop.delayLabel && (
                    <span
                      className="rounded px-1.5 py-0.5 font-mono font-medium tabular-nums"
                      style={{
                        backgroundColor:
                          hop.delaySeconds !== null && hop.delaySeconds < 0
                            ? 'var(--color-warning-soft)'
                            : 'var(--color-accent-soft)',
                        color:
                          hop.delaySeconds !== null && hop.delaySeconds < 0
                            ? 'var(--color-warning)'
                            : 'var(--color-accent)',
                      }}
                    >
                      {hop.delaySeconds !== null && hop.delaySeconds < 0
                        ? `${hop.delaySeconds}s (${t('emailHeader.clockSkew')})`
                        : hop.delayLabel}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 font-mono" style={{ color: 'var(--color-text)' }}>
                <span className="break-all">{hop.from ?? t('emailHeader.noFrom')}</span>
                <ArrowRight size={12} className="shrink-0" style={{ color: 'var(--color-text-muted)' }} aria-hidden="true" />
                <span className="break-all">{hop.by ?? t('emailHeader.noBy')}</span>
              </div>

              {hop.ips.length > 0 && (
                <p className="font-mono" style={{ color: 'var(--color-text-muted)' }}>
                  {t('emailHeader.ipsLabel').replace('{ips}', hop.ips.join(', '))}
                </p>
              )}

              {hop.utc ? (
                <p className="font-mono tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {hop.ist} · {hop.utc}
                </p>
              ) : (
                hop.dateRaw && (
                  <p className="font-mono" style={{ color: 'var(--color-text-muted)' }}>
                    {hop.dateRaw}
                  </p>
                )
              )}

              <details className="pt-1">
                <summary className="cursor-pointer select-none" style={{ color: 'var(--color-accent)' }}>
                  {t('emailHeader.rawReceivedSummary')}
                </summary>
                <p className="mt-1 break-all font-mono" style={{ color: 'var(--color-text-muted)' }}>
                  {hop.raw}
                </p>
              </details>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
