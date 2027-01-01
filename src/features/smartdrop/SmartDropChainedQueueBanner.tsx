import { ArrowLeft } from 'lucide-react';
import { useI18n } from '../../i18n';

export type QueuePanelPreviewMode = 'chained' | 'original';

export interface SmartDropChainedQueueBannerProps {
  chainedCount: number;
  originalCount: number;
  previewMode: QueuePanelPreviewMode;
  onChangePreviewMode: (mode: QueuePanelPreviewMode) => void;
  onBackToOriginal: () => void;
}

/**
 * Compact header inside SmartDropQueuePanel shown while chained outputs from a
 * quick action or ZIP extraction are active, letting the user switch between the
 * generated result files and the original files or exit chained mode cleanly.
 */
export function SmartDropChainedQueueBanner({
  chainedCount,
  originalCount,
  previewMode,
  onChangePreviewMode,
  onBackToOriginal,
}: SmartDropChainedQueueBannerProps) {
  const { t } = useI18n();

  return (
    <div
      className="mt-[var(--space-3)] space-y-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-2)]"
      style={{
        backgroundColor: 'var(--color-accent-soft)',
        borderColor: 'var(--color-accent)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <div
          role="tablist"
          aria-label={t('smartDrop.chained.tabsAriaLabel')}
          className="grid flex-1 grid-cols-2 gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={previewMode === 'chained'}
            onClick={() => onChangePreviewMode('chained')}
            className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none lg:min-h-[36px]"
            style={{
              backgroundColor:
                previewMode === 'chained' ? 'var(--color-accent)' : 'var(--color-surface)',
              borderColor:
                previewMode === 'chained' ? 'var(--color-accent)' : 'var(--color-border)',
              color: previewMode === 'chained' ? '#ffffff' : 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <span className="truncate">{t('smartDrop.chained.resultsTab')}</span>
            <span className="tabular-nums opacity-85">· {chainedCount}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={previewMode === 'original'}
            onClick={() => onChangePreviewMode('original')}
            className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none lg:min-h-[36px]"
            style={{
              backgroundColor:
                previewMode === 'original' ? 'var(--color-accent)' : 'var(--color-surface)',
              borderColor:
                previewMode === 'original' ? 'var(--color-accent)' : 'var(--color-border)',
              color: previewMode === 'original' ? '#ffffff' : 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <span className="truncate">{t('smartDrop.chained.originalTab')}</span>
            <span className="tabular-nums opacity-85">· {originalCount}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onBackToOriginal}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1 rounded-[var(--radius-sm)] border px-[var(--space-2)] text-[var(--text-xs)] font-semibold transition-opacity duration-150 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none sm:w-auto lg:min-h-[36px]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-accent)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <ArrowLeft size={13} strokeWidth={1.75} aria-hidden="true" />
          <span className="truncate">{t('quickActions.backToDropped')}</span>
        </button>
      </div>
    </div>
  );
}
