import { ArrowLeftRight } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { PdfPageThumbnail } from '../../../services/pdfService';

export interface ReversePdfSinglePreviewProps {
  thumbnails: readonly PdfPageThumbnail[];
  reversed: boolean;
  disabled: boolean;
  onToggleReversed: () => void;
}

export function ReversePdfSinglePreview({
  thumbnails,
  reversed,
  disabled,
  onToggleReversed,
}: ReversePdfSinglePreviewProps) {
  const { t } = useI18n();
  if (thumbnails.length === 0) return null;

  const totalPages = thumbnails.length;
  const displayPages = reversed ? [...thumbnails].reverse() : thumbnails;

  return (
    <div className="space-y-[var(--space-3)]">
      <div
        className="flex flex-wrap items-center justify-between gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-2)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <span
          className="px-1.5 tabular-nums"
          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
        >
          {totalPages}{' '}
          {t(totalPages === 1 ? 'reversePdf.pageSingular' : 'reversePdf.pagePlural')} ·{' '}
          {t(reversed ? 'reversePdf.orderReversed' : 'reversePdf.orderOriginal').replace(
            '{total}',
            String(totalPages)
          )}
        </span>
        <button
          type="button"
          onClick={onToggleReversed}
          disabled={disabled || totalPages < 2}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] px-3 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
          style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
        >
          <ArrowLeftRight size={14} strokeWidth={1.75} aria-hidden="true" />
          <span className="whitespace-nowrap">
            {reversed ? t('reversePdf.switchToOriginal') : t('reversePdf.flipToReversed')}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2 md:grid-cols-3">
        {displayPages.map((page, index) => (
          <div
            key={page.pageNumber}
            className="flex flex-col overflow-hidden rounded-[var(--radius-lg)] border"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div
              className="flex aspect-[3/4] items-center justify-center overflow-hidden p-[var(--space-3)]"
              style={{ backgroundColor: 'var(--color-bg)' }}
            >
              <img
                src={page.thumbnailUrl}
                alt={t('reversePdf.imgAlt')
                  .replace('{current}', String(index + 1))
                  .replace('{original}', String(page.pageNumber))}
                className="max-h-full max-w-full rounded-[var(--radius-sm)] object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-[var(--space-2)]">
              <p
                className="px-1.5 text-center tabular-nums"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
              >
                <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                  {t('reversePdf.newPageLabel').replace('{page}', String(index + 1))}
                </span>
                {page.pageNumber !== index + 1 &&
                  t('reversePdf.wasPage').replace('{original}', String(page.pageNumber))}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
