import type { CSSProperties } from 'react';
import { Check, Download } from 'lucide-react';
import { useI18n } from '../../../i18n';
import { downloadBlob } from '../../../lib/download';
import { formatFileSize } from '../../../lib/format';
import type { QuickActionProcessedItem } from '../quickActionRunner';
import { calculateSavedPercent } from './quickActionResultsStats';
import type { QuickActionOutputChoice } from './useQuickActionResultsState';

export interface QuickActionItemsListProps {
  items: QuickActionProcessedItem[];
  outputNames: string[];
  outputChoice: QuickActionOutputChoice;
}

export function QuickActionItemsList({
  items,
  outputNames,
  outputChoice,
}: QuickActionItemsListProps) {
  const { t } = useI18n();

  return (
    <ul
      className="max-h-60 divide-y overflow-y-auto rounded-[var(--radius-md)] border"
      style={{ borderColor: 'var(--color-border)' }}
    >
      {items.map((item, idx) => {
        const finalName = outputNames[idx];
        const delta = calculateSavedPercent(item.originalSize, item.newSize);
        return (
          <li
            key={item.id}
            className="flex items-center justify-between gap-[var(--space-2)] px-[var(--space-3)] py-[var(--space-2)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="flex min-w-0 flex-1 items-center gap-2">
              {outputChoice === 'separate' && (
                <span
                  className="sd-tick inline-flex shrink-0"
                  style={{ '--d': `${Math.min(idx, 5) * 40}ms` } as CSSProperties}
                  aria-hidden="true"
                >
                  <Check size={15} strokeWidth={2.25} />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p
                  className="truncate font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
                >
                  {finalName}
                </p>
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: '11px' }}
                >
                  {formatFileSize(item.originalSize)} → {formatFileSize(item.newSize)}
                  {delta > 0 ? ` (-${delta}%)` : ''}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => downloadBlob(item.blob, finalName)}
              aria-label={t('quickActions.downloadOne').replace('{name}', finalName)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <Download size={15} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
