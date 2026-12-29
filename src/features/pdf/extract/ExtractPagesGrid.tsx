import { Check } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { PdfPageThumbnail } from '../../../services/pdfService';

export interface ExtractPagesGridProps {
  thumbnails: PdfPageThumbnail[];
  selectedPages: Set<number>;
  isProcessing: boolean;
  onTogglePage: (pageNumber: number) => void;
  onSelectAll: () => void;
  onClearSelection: () => void;
}

export function ExtractPagesGrid({
  thumbnails,
  selectedPages,
  isProcessing,
  onTogglePage,
  onSelectAll,
  onClearSelection,
}: ExtractPagesGridProps) {
  const { t } = useI18n();

  if (thumbnails.length === 0) {
    return null;
  }

  return (
    <div className="space-y-[var(--space-3)]">
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <p
          className="tabular-nums"
          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
        >
          {t('extractPages.selectedCount')
            .replace('{selected}', String(selectedPages.size))
            .replace('{total}', String(thumbnails.length))}
        </p>
        <div className="flex items-center gap-[var(--space-2)]">
          <button
            type="button"
            onClick={onSelectAll}
            disabled={isProcessing || selectedPages.size === thumbnails.length}
            className="min-h-[44px] rounded-[var(--radius-sm)] px-[var(--space-3)] text-[var(--text-xs)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
            style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
          >
            {t('extractPages.selectAll')}
          </button>
          <button
            type="button"
            onClick={onClearSelection}
            disabled={isProcessing || selectedPages.size === 0}
            className="min-h-[44px] rounded-[var(--radius-sm)] px-[var(--space-3)] text-[var(--text-xs)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
            style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
          >
            {t('extractPages.clear')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-[var(--space-3)] sm:grid-cols-3 md:grid-cols-4">
        {thumbnails.map((thumb) => {
          const isSelected = selectedPages.has(thumb.pageNumber);
          return (
            <button
              key={thumb.pageNumber}
              type="button"
              aria-pressed={isSelected}
              aria-label={t(
                isSelected ? 'extractPages.pageAriaSelected' : 'extractPages.pageAria'
              ).replace('{page}', String(thumb.pageNumber))}
              disabled={isProcessing}
              onClick={() => onTogglePage(thumb.pageNumber)}
              className="group relative flex flex-col overflow-hidden rounded-[var(--radius-md)] border p-1.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
              style={{
                backgroundColor: isSelected
                  ? 'var(--color-accent-soft)'
                  : 'var(--color-surface)',
                borderColor: isSelected ? 'var(--color-accent)' : 'var(--color-border)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <div
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-sm)]"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                <img
                  src={thumb.thumbnailUrl}
                  alt={t('extractPages.pageLabel').replace('{page}', String(thumb.pageNumber))}
                  className="h-full w-full object-contain"
                  referrerPolicy="no-referrer"
                />
                {isSelected && (
                  <span
                    className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full"
                    style={{ backgroundColor: 'var(--color-accent)', color: '#ffffff' }}
                    aria-hidden="true"
                  >
                    <Check size={14} strokeWidth={2.5} />
                  </span>
                )}
              </div>
              <span
                className="mt-1.5 text-center text-[var(--text-xs)] font-medium tabular-nums"
                style={{
                  color: isSelected ? 'var(--color-accent)' : 'var(--color-text-muted)',
                }}
              >
                {t('extractPages.pageLabel').replace('{page}', String(thumb.pageNumber))}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
