import { useI18n } from '../../../i18n';
import type { PdfBookmarkItem } from '../../../services/pdf/bookmarks';

export interface ExistingBookmarksCardProps {
  bookmarks: PdfBookmarkItem[];
  isBusy: boolean;
  onImport: () => void;
}

export function ExistingBookmarksCard({
  bookmarks,
  isBusy,
  onImport,
}: ExistingBookmarksCardProps) {
  const { t } = useI18n();

  return (
    <section
      className="rounded-[var(--radius-lg)] border p-[var(--space-4)]"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
          {t('pdfBookmarks.existingHeading').replace('{count}', String(bookmarks.length))}
        </h2>
        {bookmarks.length > 0 && (
          <button
            type="button"
            disabled={isBusy}
            onClick={onImport}
            className="rounded-[var(--radius-sm)] border px-3 py-1.5 text-[var(--text-xs)] font-medium transition-opacity hover:opacity-80 disabled:opacity-50"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            {t('pdfBookmarks.importExisting')}
          </button>
        )}
      </div>

      {bookmarks.length === 0 ? (
        <p className="mt-2 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('pdfBookmarks.noExisting')}
        </p>
      ) : (
        <ul className="mt-3 max-h-[200px] space-y-1 overflow-auto text-[var(--text-xs)]">
          {bookmarks.map((bm) => (
            <li
              key={bm.id}
              className="flex items-center justify-between gap-2 rounded-[var(--radius-sm)] px-2 py-1"
              style={{
                backgroundColor: 'var(--color-bg)',
                paddingLeft: `${8 + Math.min(bm.level, 5) * 16}px`,
                color: 'var(--color-text)',
              }}
            >
              <span className="truncate">{bm.title}</span>
              <span className="shrink-0 tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                {t('pdfBookmarks.pageShort')
                  .replace('{page}', String(bm.pageNumber))
                  .replace('{level}', String(bm.level))}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
