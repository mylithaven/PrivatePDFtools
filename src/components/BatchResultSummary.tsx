import { AlertTriangle } from 'lucide-react';
import { useI18n } from '../i18n';
import { formatFileSize } from '../lib/format';

export interface BatchResultSummaryProps {
  originalSize: number;
  resultSize: number;
  fileCount?: number;
  largerCount?: number;
  targetUnmetCount?: number;
  originalLabel?: string;
  resultLabel?: string;
  changeLabel?: string;
  filesLabel?: string;
  largerWarningText?: string;
  targetUnmetText?: string;
}

export function BatchResultSummary({
  originalSize,
  resultSize,
  fileCount,
  largerCount = 0,
  targetUnmetCount = 0,
  originalLabel,
  resultLabel,
  changeLabel,
  filesLabel,
  largerWarningText,
  targetUnmetText,
}: BatchResultSummaryProps) {
  const { t } = useI18n();

  const diffBytes = resultSize - originalSize;
  const diffPercent =
    originalSize > 0 ? Math.round((diffBytes / originalSize) * 100) : 0;
  const formattedDiff = diffPercent > 0 ? `+${diffPercent}%` : `${diffPercent}%`;

  const diffColor =
    diffBytes > 0
      ? 'var(--color-warning)'
      : diffBytes < 0
        ? 'var(--color-success)'
        : 'var(--color-text)';

  const isSingle = fileCount === 1;
  const resolvedLargerWarning =
    largerWarningText ??
    (isSingle ? t('batch.largerWarningSingle') : t('batch.largerWarningBatch'));
  const resolvedTargetWarning =
    targetUnmetText ??
    (isSingle
      ? t('batch.targetUnmetSingle')
      : t('batch.targetUnmetBatch').replace('{count}', String(targetUnmetCount)));

  return (
    <div className="space-y-[var(--space-3)]">
      <div
        className="rounded-[var(--radius-lg)] border p-[var(--space-3)] sm:p-[var(--space-4)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        {fileCount !== undefined && fileCount > 1 && (
          <div
            className="mb-[var(--space-2)] flex items-center justify-between border-b pb-[var(--space-2)] text-[var(--text-xs)]"
            style={{
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <span>{filesLabel ?? t('batch.statFiles')}</span>
            <span className="font-semibold tabular-nums" style={{ color: 'var(--color-text)' }}>
              {fileCount}
            </span>
          </div>
        )}

        <div className="grid grid-cols-3 gap-[var(--space-2)] sm:gap-[var(--space-3)]">
          <div className="min-w-0">
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {originalLabel ?? t('batch.statOriginal')}
            </p>
            <p
              className="mt-0.5 truncate font-semibold tabular-nums"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {formatFileSize(originalSize)}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {resultLabel ?? t('batch.statResult')}
            </p>
            <p
              className="mt-0.5 truncate font-semibold tabular-nums"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {formatFileSize(resultSize)}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {changeLabel ?? t('batch.statChange')}
            </p>
            <p
              className="mt-0.5 truncate font-semibold tabular-nums"
              style={{ color: diffColor, fontSize: 'var(--text-sm)' }}
            >
              {formattedDiff}
            </p>
          </div>
        </div>
      </div>

      {largerCount > 0 && (
        <div
          role="status"
          className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-warning)',
            color: 'var(--color-warning)',
          }}
        >
          <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="leading-snug">{resolvedLargerWarning}</p>
        </div>
      )}

      {targetUnmetCount > 0 && (
        <div
          role="status"
          className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-warning)',
            color: 'var(--color-warning)',
          }}
        >
          <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="leading-snug">{resolvedTargetWarning}</p>
        </div>
      )}
    </div>
  );
}
