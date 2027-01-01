import { ArrowLeft, ArrowRight, Copy, RotateCw, Trash2 } from 'lucide-react';
import { PAGE_THUMBNAIL_GRID_CLASS } from '../../../components/toolLayout/layoutClasses';
import { useI18n } from '../../../i18n';
import type { EditablePage } from './pageEditorHelpers';

export interface PageEditorGridProps {
  pages: EditablePage[];
  isProcessing: boolean;
  onMovePage: (fromIndex: number, toIndex: number) => void;
  onRotatePage: (id: string, delta: number) => void;
  onDuplicatePage: (index: number) => void;
  onDeletePage: (id: string) => void;
  onRestoreOriginal: () => void;
}

export function PageEditorGrid({
  pages,
  isProcessing,
  onMovePage,
  onRotatePage,
  onDuplicatePage,
  onDeletePage,
  onRestoreOriginal,
}: PageEditorGridProps) {
  const { t } = useI18n();

  if (pages.length === 0) {
    return (
      <div
        className="rounded-[var(--radius-lg)] border p-[var(--space-6)] text-center"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
          {t('pageEditor.allDeleted')}
        </p>
        <button
          type="button"
          onClick={onRestoreOriginal}
          className="mt-[var(--space-3)] inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-[var(--space-4)] text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-accent-soft)',
            color: 'var(--color-accent)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {t('pageEditor.restoreOriginal')}
        </button>
      </div>
    );
  }

  return (
    <div className={PAGE_THUMBNAIL_GRID_CLASS}>
      {pages.map((page, index) => (
        <div
          key={page.id}
          className="flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-lg)] border"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div
            className="flex aspect-[3/4] items-center justify-center overflow-hidden p-[var(--space-2)]"
            style={{ backgroundColor: 'var(--color-bg)' }}
          >
            <img
              src={page.thumbnailUrl}
              alt={t('pageEditor.pageAlt')
                .replace('{page}', String(index + 1))
                .replace('{orig}', String(page.sourcePageNumber))}
              className="max-h-full max-w-full rounded-[var(--radius-sm)] object-contain transition-transform duration-150 ease-out"
              style={{ transform: `rotate(${page.rotation}deg)` }}
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="flex flex-col gap-1 p-[var(--space-2)]">
            <p
              className="px-1.5 text-center tabular-nums"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
            >
              <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                {index + 1}
              </span>
              {page.sourcePageNumber !== index + 1 && (
                <>
                  {' '}
                  ·{' '}
                  {t('pageEditor.origSuffix').replace(
                    '{orig}',
                    String(page.sourcePageNumber)
                  )}
                </>
              )}
              {page.rotation !== 0 && <> · {page.rotation}°</>}
            </p>

            <div
              className="grid grid-cols-5 border-t pt-1"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <button
                type="button"
                onClick={() => onMovePage(index, index - 1)}
                disabled={isProcessing || index === 0}
                aria-label={t('pageEditor.moveEarlierAria').replace(
                  '{page}',
                  String(index + 1)
                )}
                className="flex min-h-[44px] min-w-0 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30"
                style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
              >
                <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onMovePage(index, index + 1)}
                disabled={isProcessing || index === pages.length - 1}
                aria-label={t('pageEditor.moveLaterAria').replace(
                  '{page}',
                  String(index + 1)
                )}
                className="flex min-h-[44px] min-w-0 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30"
                style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
              >
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onRotatePage(page.id, 90)}
                disabled={isProcessing}
                aria-label={t('pageEditor.rotateClockwiseAria').replace(
                  '{page}',
                  String(index + 1)
                )}
                className="flex min-h-[44px] min-w-0 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30"
                style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
              >
                <RotateCw size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onDuplicatePage(index)}
                disabled={isProcessing}
                aria-label={t('pageEditor.duplicateAria').replace(
                  '{page}',
                  String(index + 1)
                )}
                className="flex min-h-[44px] min-w-0 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30"
                style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
              >
                <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onDeletePage(page.id)}
                disabled={isProcessing}
                aria-label={t('pageEditor.deleteAria').replace(
                  '{page}',
                  String(index + 1)
                )}
                className="flex min-h-[44px] min-w-0 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30"
                style={{ color: 'var(--color-error)', outlineColor: 'var(--color-accent)' }}
              >
                <Trash2 size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
