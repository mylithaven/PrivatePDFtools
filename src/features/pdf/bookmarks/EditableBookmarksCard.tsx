import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { PdfBookmarkItem } from '../../../services/pdf/bookmarks';
import { clampBookmarkPage } from './bookmarksHelpers';

export interface EditableBookmarksCardProps {
  bookmarks: PdfBookmarkItem[];
  nonEmptyCount: number;
  pageCount: number;
  isBusy: boolean;
  onAddRow: () => void;
  onUpdateRow: (id: string, patch: Partial<Pick<PdfBookmarkItem, 'title' | 'pageNumber' | 'level'>>) => void;
  onMoveRow: (index: number, delta: -1 | 1) => void;
  onRemoveRow: (id: string) => void;
}

export function EditableBookmarksCard({
  bookmarks,
  nonEmptyCount,
  pageCount,
  isBusy,
  onAddRow,
  onUpdateRow,
  onMoveRow,
  onRemoveRow,
}: EditableBookmarksCardProps) {
  const { t } = useI18n();

  return (
    <section
      className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
            {t('pdfBookmarks.newTreeHeading').replace('{count}', String(nonEmptyCount))}
          </h2>
          <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {t('pdfBookmarks.newTreeHint').replace('{total}', String(pageCount))}
          </p>
        </div>
        <button
          type="button"
          disabled={isBusy}
          onClick={onAddRow}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-xs)] font-semibold transition-opacity hover:opacity-85 disabled:opacity-50"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        >
          <Plus size={14} aria-hidden="true" />
          <span>{t('pdfBookmarks.addBookmark')}</span>
        </button>
      </div>

      {bookmarks.length === 0 ? (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('pdfBookmarks.emptyEditable')}
        </p>
      ) : (
        <ul className="space-y-2">
          {bookmarks.map((bm, index) => (
            <li
              key={bm.id}
              className="flex flex-wrap items-center gap-2 rounded-[var(--radius-md)] border p-2 sm:flex-nowrap"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                marginLeft: `${Math.min(bm.level, 4) * 14}px`,
              }}
            >
              <input
                type="text"
                value={bm.title}
                disabled={isBusy}
                aria-label={t('pdfBookmarks.titleAria').replace('{index}', String(index + 1))}
                placeholder={t('pdfBookmarks.titlePlaceholder')}
                onChange={(e) => onUpdateRow(bm.id, { title: e.target.value })}
                className="min-h-[38px] min-w-[160px] flex-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              />
              <label className="flex shrink-0 items-center gap-1 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                <span>{t('pdfBookmarks.pageLabel')}</span>
                <input
                  type="number"
                  min={1}
                  max={pageCount}
                  value={bm.pageNumber}
                  disabled={isBusy}
                  aria-label={t('pdfBookmarks.pageAria').replace('{index}', String(index + 1))}
                  onChange={(e) =>
                    onUpdateRow(bm.id, {
                      pageNumber: clampBookmarkPage(e.target.value, pageCount),
                    })
                  }
                  className="min-h-[38px] w-16 rounded-[var(--radius-sm)] border px-2 text-center tabular-nums"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                />
              </label>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  disabled={isBusy || bm.level <= 0}
                  aria-label={t('pdfBookmarks.outdentAria')}
                  title={t('pdfBookmarks.outdentTitle')}
                  onClick={() => onUpdateRow(bm.id, { level: bm.level - 1 })}
                  className="inline-flex h-9 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-35"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={isBusy || index === 0 || bm.level > bookmarks[index - 1].level}
                  aria-label={t('pdfBookmarks.indentAria')}
                  title={t('pdfBookmarks.indentTitle')}
                  onClick={() => onUpdateRow(bm.id, { level: bm.level + 1 })}
                  className="inline-flex h-9 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-35"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                >
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={isBusy || index === 0}
                  aria-label={t('pdfBookmarks.moveUpAria')}
                  onClick={() => onMoveRow(index, -1)}
                  className="inline-flex h-9 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-35"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                >
                  <ArrowUp size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={isBusy || index === bookmarks.length - 1}
                  aria-label={t('pdfBookmarks.moveDownAria')}
                  onClick={() => onMoveRow(index, 1)}
                  className="inline-flex h-9 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-35"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                >
                  <ArrowDown size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={isBusy}
                  aria-label={t('pdfBookmarks.removeAria')}
                  onClick={() => onRemoveRow(bm.id)}
                  className="inline-flex h-9 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-35"
                  style={{ borderColor: 'var(--color-border)', color: 'var(--color-error)' }}
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
