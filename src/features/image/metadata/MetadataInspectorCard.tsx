import { CheckCircle2, Loader2 } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { MetadataImageItem } from './useImageMetadata';

export interface MetadataInspectorCardProps {
  item: MetadataImageItem | null;
  showFilename: boolean;
}

export function MetadataInspectorCard({ item, showFilename }: MetadataInspectorCardProps) {
  const { t } = useI18n();

  if (!item) return null;

  if (item.loading) {
    return (
      <div
        className="flex items-center gap-[var(--space-2)] rounded-[var(--radius-lg)] border p-[var(--space-4)] text-[var(--text-sm)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-text-muted)',
        }}
      >
        <Loader2 size={16} strokeWidth={2} className="animate-spin" aria-hidden="true" />
        <span>{t('imageMetadata.loading')}</span>
      </div>
    );
  }

  const report = item.report;
  if (!report) return null;

  const hasMetadata = report.hasExif || report.hasGps || report.metadataChunks.length > 0;
  const result = item.result;

  return (
    <div
      className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <div className="min-w-0">
          <h2
            className="font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('imageMetadata.detectedHeading')}
          </h2>
          {showFilename && (
            <p className="truncate text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {item.file.name}
            </p>
          )}
        </div>
        <span
          className="text-[var(--text-xs)] font-medium"
          style={{
            color: report.hasGps
              ? 'var(--color-warning)'
              : hasMetadata
                ? 'var(--color-text)'
                : 'var(--color-success)',
          }}
        >
          {report.hasGps
            ? t('imageMetadata.gpsFound')
            : hasMetadata
              ? (report.metadataChunks.length === 1
                  ? t('imageMetadata.blocksFoundOne')
                  : t('imageMetadata.blocksFoundMany')
                ).replace('{count}', String(report.metadataChunks.length))
              : t('imageMetadata.noChunksFound')}
        </span>
      </div>

      {report.metadataChunks.length > 0 && (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('imageMetadata.sectionsPrefix')} {report.metadataChunks.join(' · ')}
        </p>
      )}

      {report.entries.length > 0 ? (
        <dl
          className="divide-y overflow-hidden rounded-[var(--radius-md)] border"
          style={{ borderColor: 'var(--color-border)' }}
        >
          {report.entries.map((entry, idx) => (
            <div
              key={`${entry.label}-${idx}`}
              className="flex flex-col gap-0.5 px-[var(--space-3)] py-[var(--space-2)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-[var(--space-4)]"
              style={{
                borderColor: 'var(--color-border)',
                backgroundColor:
                  entry.category === 'Location' ? 'var(--color-warning-soft)' : 'transparent',
              }}
            >
              <dt
                className="shrink-0 text-[var(--text-xs)] font-medium"
                style={{
                  color:
                    entry.category === 'Location'
                      ? 'var(--color-warning)'
                      : 'var(--color-text-muted)',
                }}
              >
                {entry.label}
              </dt>
              <dd
                className="break-words text-[var(--text-xs)] tabular-nums sm:text-right"
                style={{ color: 'var(--color-text)' }}
              >
                {entry.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('imageMetadata.noEntries')}
        </p>
      )}

      {report.lastModified && (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('imageMetadata.lastModifiedNote').replace('{date}', report.lastModified)}
        </p>
      )}

      {result && (
        <div
          className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
          style={{
            backgroundColor:
              result.remainingReport.metadataChunks.length === 0
                ? 'var(--color-success-soft)'
                : 'var(--color-warning-soft)',
            borderColor:
              result.remainingReport.metadataChunks.length === 0
                ? 'var(--color-success)'
                : 'var(--color-warning)',
            color:
              result.remainingReport.metadataChunks.length === 0
                ? 'var(--color-success)'
                : 'var(--color-warning)',
          }}
        >
          <CheckCircle2 size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="leading-snug">
            {result.remainingReport.metadataChunks.length === 0
              ? t('imageMetadata.cleanConfirm')
              : t('imageMetadata.remainingWarning').replace(
                  '{chunks}',
                  result.remainingReport.metadataChunks.join(', ')
                )}
          </p>
        </div>
      )}
    </div>
  );
}
