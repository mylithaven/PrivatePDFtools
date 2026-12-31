import { useMemo } from 'react';
import { AlertTriangle } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import { getBaseName } from '../../../lib/fileNames';
import { EmailHeaderAuthSection } from './EmailHeaderAuthSection';
import { EmailHeaderHopsSection } from './EmailHeaderHopsSection';
import { buildSenderRows } from './emailHeaderDisplay';
import {
  buildEmailHeaderBatchTextReport,
  buildEmailHeaderJsonReport,
  type EmailHeaderReportEntry,
} from './emailHeaderExport';
import type { EmailHeaderAnalysis } from './emailHeaderParser';

export interface EmailHeaderResultsProps {
  analysis: EmailHeaderAnalysis;
  activeLabel?: string;
  reportEntries?: readonly EmailHeaderReportEntry[];
}

export function EmailHeaderResults({
  analysis,
  activeLabel = 'email-headers',
  reportEntries,
}: EmailHeaderResultsProps) {
  const { t } = useI18n();

  const entries = useMemo<readonly EmailHeaderReportEntry[]>(
    () => (reportEntries && reportEntries.length > 0 ? reportEntries : [{ label: activeLabel, analysis }]),
    [reportEntries, activeLabel, analysis]
  );

  const exportInfo = useMemo(() => {
    if (analysis.headers.length === 0) return null;
    const isBatch = entries.length > 1;
    const base = isBatch
      ? 'email-headers-report'
      : getBaseName(activeLabel, { fallback: 'email-headers', sanitize: true });
    return {
      isBatch,
      txtBlob: new Blob([buildEmailHeaderBatchTextReport(entries)], { type: 'text/plain;charset=utf-8' }),
      txtName: `${base}.txt`,
      jsonBlob: new Blob([buildEmailHeaderJsonReport(entries)], { type: 'application/json;charset=utf-8' }),
      jsonName: `${base}.json`,
    };
  }, [analysis.headers.length, entries, activeLabel]);

  if (analysis.headers.length === 0) {
    return (
      <p className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
        {t('emailHeader.noHeadersBefore')}{' '}
        <code className="font-mono">From: sender@example.com</code>{' '}
        {t('emailHeader.noHeadersMid')} <code className="font-mono">.eml</code>{' '}
        {t('emailHeader.noHeadersAfter')}
      </p>
    );
  }

  const senderRows = buildSenderRows(analysis);

  return (
    <div className="space-y-[var(--space-6)]">
      {exportInfo && (
        <div className="flex flex-wrap items-end justify-between gap-2">
          <span className="truncate text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text-muted)' }}>
            {exportInfo.isBatch
              ? t('emailHeader.exportBatchLabel').replace('{count}', String(entries.length))
              : activeLabel}
          </span>
          <div className="flex flex-wrap items-end gap-2">
            <DownloadButton
              blob={exportInfo.txtBlob}
              filename={exportInfo.txtName}
              label={exportInfo.isBatch ? t('emailHeader.exportAllTxt') : t('emailHeader.exportTxt')}
              variant="secondary"
              editableName
            />
            <DownloadButton
              blob={exportInfo.jsonBlob}
              filename={exportInfo.jsonName}
              label={exportInfo.isBatch ? t('emailHeader.exportAllJson') : t('emailHeader.exportJson')}
              variant="secondary"
              editableName
            />
          </div>
        </div>
      )}

      {/* Sender & routing identity */}
      <section className="space-y-[var(--space-3)]" aria-labelledby="identity-heading">
        <h2 id="identity-heading" className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
          {t('emailHeader.senderHeading')}
        </h2>

        <dl
          className="divide-y rounded-[var(--radius-md)] border"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
          }}
        >
          {senderRows.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 px-3 py-2 text-[var(--text-xs)] sm:grid-cols-[120px_1fr]"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <dt className="font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                {row.label}
              </dt>
              <dd
                className="break-all font-mono"
                style={{ color: row.value ? 'var(--color-text)' : 'var(--color-text-muted)' }}
              >
                {row.value ?? '—'}
              </dd>
            </div>
          ))}
        </dl>

        {analysis.replyToDomainMismatch && (
          <div
            role="note"
            className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-warning-soft)',
              borderColor: 'var(--color-warning)',
              color: 'var(--color-text)',
            }}
          >
            <AlertTriangle size={14} className="mt-0.5 shrink-0" style={{ color: 'var(--color-warning)' }} aria-hidden="true" />
            <span>
              <strong>{t('emailHeader.replyToWarningPrefix')}</strong>{' '}
              {t('emailHeader.replyToWarningBeforeReplyTo')}{' '}
              <code className="font-mono">Reply-To</code>{' '}
              {t('emailHeader.replyToWarningBeforeFrom')}{' '}
              <code className="font-mono">From</code>{' '}
              {t('emailHeader.replyToWarningAfterFrom')}
            </span>
          </div>
        )}
      </section>

      <EmailHeaderAuthSection analysis={analysis} />
      <EmailHeaderHopsSection receivedHops={analysis.receivedHops} />

      {/* All headers */}
      <details
        className="rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        <summary className="cursor-pointer font-semibold" style={{ color: 'var(--color-text)' }}>
          {t('emailHeader.allHeadersSummary').replace('{count}', String(analysis.headers.length))}
        </summary>
        <dl className="mt-3 space-y-2">
          {analysis.headers.map((h, i) => (
            <div key={`${h.name}-${i}`} className="border-t pt-2 first:border-t-0 first:pt-0" style={{ borderColor: 'var(--color-border)' }}>
              <dt className="font-mono font-semibold" style={{ color: 'var(--color-text)' }}>
                {h.name}
              </dt>
              <dd className="break-all font-mono" style={{ color: 'var(--color-text-muted)' }}>
                {h.value}
              </dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}
