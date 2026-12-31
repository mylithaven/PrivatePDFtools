import { AlertTriangle, Archive, CheckCircle2, Files } from 'lucide-react';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';
import { QuickActionZipReadyBanner } from '../QuickActionZipReadyBanner';
import type { QuickActionOutputChoice } from './useQuickActionResultsState';

export interface QuickActionOutputSelectorProps {
  totalOriginalSize: number;
  totalNewSize: number;
  itemCount: number;
  savedPercent: number;
  unmetTarget: boolean;
  outputChoice: QuickActionOutputChoice;
  zipStatus: 'idle' | 'creating' | 'ready' | 'error';
  downloadError: string | null;
  onOutputChoiceChange: (choice: QuickActionOutputChoice) => void;
}

export function QuickActionOutputSelector({
  totalOriginalSize,
  totalNewSize,
  itemCount,
  savedPercent,
  unmetTarget,
  outputChoice,
  zipStatus,
  downloadError,
  onOutputChoiceChange,
}: QuickActionOutputSelectorProps) {
  const { t } = useI18n();

  return (
    <>
      <div
        className="flex items-start gap-[var(--space-3)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-3)]"
        style={{
          backgroundColor: 'var(--color-accent-soft)',
          borderColor: 'var(--color-accent)',
        }}
      >
        <CheckCircle2
          size={18}
          strokeWidth={1.75}
          className="mt-0.5 shrink-0"
          style={{ color: 'var(--color-accent)' }}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1 space-y-0.5">
          <p
            className="font-semibold tabular-nums"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('quickActions.summaryTotal')
              .replace('{before}', formatFileSize(totalOriginalSize))
              .replace('{after}', formatFileSize(totalNewSize))}{' '}
            {savedPercent > 0 && (
              <span style={{ color: 'var(--color-accent)' }}>
                {t('quickActions.summarySaved').replace('{percent}', String(savedPercent))}
              </span>
            )}
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}>
            {t('quickActions.summaryPages').replace('{count}', String(itemCount))}
          </p>
          {unmetTarget && (
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}>
              {t('quickActions.targetNotMetNote')}
            </p>
          )}
        </div>
      </div>

      {itemCount > 1 && (
        <fieldset className="space-y-[var(--space-2)]">
        <legend
          className="font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
        >
          {t('quickActions.outputChoiceLabel')}
        </legend>
        <div className="grid grid-cols-1 gap-[var(--space-2)] sm:grid-cols-2">
          <button
            type="button"
            aria-pressed={outputChoice === 'zip'}
            onClick={() => onOutputChoiceChange('zip')}
            className="flex min-h-[44px] items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] text-left text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor:
                outputChoice === 'zip' ? 'var(--color-accent-soft)' : 'var(--color-bg)',
              borderColor:
                outputChoice === 'zip' ? 'var(--color-accent)' : 'var(--color-border)',
              color: outputChoice === 'zip' ? 'var(--color-accent)' : 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <Archive size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('quickActions.outputZip')}</span>
          </button>

          <button
            type="button"
            aria-pressed={outputChoice === 'separate'}
            onClick={() => onOutputChoiceChange('separate')}
            className="flex min-h-[44px] items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] text-left text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor:
                outputChoice === 'separate' ? 'var(--color-accent-soft)' : 'var(--color-bg)',
              borderColor:
                outputChoice === 'separate' ? 'var(--color-accent)' : 'var(--color-border)',
              color: outputChoice === 'separate' ? 'var(--color-accent)' : 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <Files size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('quickActions.outputSeparate')}</span>
          </button>
          </div>
        </fieldset>
      )}

      {itemCount > 1 && outputChoice === 'zip' && zipStatus !== 'error' && (
        <QuickActionZipReadyBanner
          fileCount={itemCount}
          status={zipStatus === 'ready' ? 'ready' : 'creating'}
        />
      )}

      {itemCount > 1 && outputChoice === 'separate' && (
        <div
          role="status"
          className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)] leading-relaxed"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
          }}
        >
          <AlertTriangle
            size={16}
            strokeWidth={1.75}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p>{t('quickActions.mobileSeparateWarning')}</p>
        </div>
      )}

      {downloadError && (
        <div
          role="alert"
          className="rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
          }}
        >
          {downloadError}
        </div>
      )}
    </>
  );
}
