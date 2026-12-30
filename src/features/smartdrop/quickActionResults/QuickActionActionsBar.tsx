import type { CSSProperties } from 'react';
import { ArrowRight, Download, FolderOpen, RotateCcw } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { QuickActionOutputChoice } from './useQuickActionResultsState';

export interface QuickActionActionsBarProps {
  outputChoice: QuickActionOutputChoice;
  zipStatus: 'idle' | 'creating' | 'ready' | 'error';
  busy: boolean;
  downloadingAll: boolean;
  preparingExtract: boolean;
  hasExtractZip: boolean;
  hasUseInAnotherTool: boolean;
  onDownloadAll: () => void;
  onExtractHere: () => void;
  onRunAgain: () => void;
  onUseInAnotherTool: () => void;
}

export function QuickActionActionsBar({
  outputChoice,
  zipStatus,
  busy,
  downloadingAll,
  preparingExtract,
  hasExtractZip,
  hasUseInAnotherTool,
  onDownloadAll,
  onExtractHere,
  onRunAgain,
  onUseInAnotherTool,
}: QuickActionActionsBarProps) {
  const { t } = useI18n();

  return (
    <div
      key={outputChoice === 'zip' ? `zip-${zipStatus}` : 'separate'}
      className="flex flex-wrap items-center gap-[var(--space-2)]"
    >
      <button
        type="button"
        onClick={onDownloadAll}
        disabled={busy || (outputChoice === 'zip' && zipStatus === 'creating')}
        className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-4)] font-semibold transition-opacity duration-150 hover:opacity-90 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2${
          outputChoice === 'zip' && zipStatus === 'ready' ? ' sd-zip-pop' : ''
        }`}
        style={{
          backgroundColor: 'var(--color-accent)',
          color: '#ffffff',
          fontSize: 'var(--text-sm)',
          outlineColor: 'var(--color-accent)',
          ...(outputChoice === 'zip' && zipStatus === 'ready'
            ? ({ '--d': '640ms' } as CSSProperties)
            : {}),
        }}
      >
        <Download size={16} strokeWidth={1.75} aria-hidden="true" />
        <span>
          {downloadingAll || (outputChoice === 'zip' && zipStatus === 'creating')
            ? t('quickActions.zipCreating')
            : outputChoice === 'zip'
              ? t('quickActions.downloadZip')
              : t('quickActions.downloadAll')}
        </span>
      </button>

      {outputChoice === 'zip' && hasExtractZip && (
        <button
          type="button"
          onClick={onExtractHere}
          disabled={busy || zipStatus === 'creating'}
          className={`inline-flex min-h-[44px] items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] font-semibold transition-opacity duration-150 hover:opacity-90 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2${
            zipStatus === 'ready' ? ' sd-zip-pop' : ''
          }`}
          style={{
            backgroundColor: 'var(--color-accent-soft)',
            borderColor: 'var(--color-accent)',
            color: 'var(--color-accent)',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
            ...(zipStatus === 'ready' ? ({ '--d': '690ms' } as CSSProperties) : {}),
          }}
        >
          <FolderOpen size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>
            {preparingExtract ? t('quickActions.zipCreating') : t('quickActions.extractHere')}
          </span>
        </button>
      )}

      <button
        type="button"
        onClick={onRunAgain}
        disabled={busy}
        className="inline-flex min-h-[44px] items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] font-medium transition-colors duration-150 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-text)',
          fontSize: 'var(--text-sm)',
          outlineColor: 'var(--color-accent)',
        }}
      >
        <RotateCcw size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>{t('quickActions.runAgain')}</span>
      </button>

      {hasUseInAnotherTool && (
        <button
          type="button"
          onClick={onUseInAnotherTool}
          className={`inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] font-medium transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2${
            outputChoice === 'zip' && zipStatus === 'ready' ? ' sd-zip-pop' : ''
          }`}
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-accent)',
            color: 'var(--color-accent)',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
            ...(outputChoice === 'zip' && zipStatus === 'ready'
              ? ({ '--d': '740ms' } as CSSProperties)
              : {}),
          }}
        >
          <span>{t('quickActions.useInAnotherTool')}</span>
          <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
