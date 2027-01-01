import { RotateCcw, RotateCw } from 'lucide-react';
import { PAGE_THUMBNAIL_GRID_CLASS } from '../../../components/toolLayout/layoutClasses';
import { useI18n } from '../../../i18n';

export interface RotatablePage {
  sourcePageNumber: number;
  thumbnailUrl: string;
  rotation: number;
}

export interface RotateSingleToolbarProps {
  pageCount: number;
  rotatedCount: number;
  disabled: boolean;
  onRotateAll: (delta: number) => void;
  onResetRotations: () => void;
}

export function RotateSingleToolbar({
  pageCount,
  rotatedCount,
  disabled,
  onRotateAll,
  onResetRotations,
}: RotateSingleToolbarProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-2)]">
      <span
        className="block tabular-nums"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
      >
        {pageCount}{' '}
        {pageCount === 1 ? t('rotatePdf.pageSingular') : t('rotatePdf.pagePlural')}
        {rotatedCount > 0
          ? ` · ${t('rotatePdf.rotatedSuffix').replace('{count}', String(rotatedCount))}`
          : ''}
      </span>
      <div className="flex flex-wrap items-center gap-1">
        <button
          type="button"
          onClick={() => onRotateAll(-90)}
          disabled={disabled}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
          <span className="whitespace-nowrap">{t('rotatePdf.rotateAllLeft')}</span>
        </button>
        <button
          type="button"
          onClick={() => onRotateAll(90)}
          disabled={disabled}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <RotateCw size={14} strokeWidth={1.75} aria-hidden="true" />
          <span className="whitespace-nowrap">{t('rotatePdf.rotateAllRight')}</span>
        </button>
        <button
          type="button"
          onClick={() => onRotateAll(180)}
          disabled={disabled}
          className="inline-flex min-h-[40px] items-center rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <span className="whitespace-nowrap">{t('rotatePdf.flip180')}</span>
        </button>
        {rotatedCount > 0 && (
          <button
            type="button"
            onClick={onResetRotations}
            disabled={disabled}
            className="inline-flex min-h-[40px] items-center rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
            style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
          >
            <span className="whitespace-nowrap">{t('rotatePdf.resetRotations')}</span>
          </button>
        )}
      </div>
    </div>
  );
}

interface RotateSingleGridProps {
  pages: readonly RotatablePage[];
  rotatedCount: number;
  disabled: boolean;
  onRotateAll: (delta: number) => void;
  onRotatePage: (pageNumber: number, delta: number) => void;
  onResetRotations: () => void;
  showToolbar?: boolean;
}

export function RotateSingleGrid({
  pages,
  rotatedCount,
  disabled,
  onRotateAll,
  onRotatePage,
  onResetRotations,
  showToolbar = true,
}: RotateSingleGridProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-3)]">
      {showToolbar && (
        <div
          className="rounded-[var(--radius-md)] border p-[var(--space-2)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <RotateSingleToolbar
            pageCount={pages.length}
            rotatedCount={rotatedCount}
            disabled={disabled}
            onRotateAll={onRotateAll}
            onResetRotations={onResetRotations}
          />
        </div>
      )}

      <div className={PAGE_THUMBNAIL_GRID_CLASS}>
        {pages.map((page) => (
          <div
            key={page.sourcePageNumber}
            className="flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-lg)] border"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: page.rotation !== 0 ? 'var(--color-accent)' : 'var(--color-border)',
            }}
          >
            <div
              className="flex aspect-[3/4] items-center justify-center overflow-hidden p-[var(--space-2)]"
              style={{ backgroundColor: 'var(--color-bg)' }}
            >
              <img
                src={page.thumbnailUrl}
                alt={t('rotatePdf.pageLabel').replace('{page}', String(page.sourcePageNumber))}
                className="max-h-full max-w-full rounded-[var(--radius-sm)] object-contain transition-transform duration-150 ease-out"
                style={{ transform: `rotate(${page.rotation}deg)` }}
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex flex-col gap-1 p-1.5">
              <p
                className="px-1 text-center tabular-nums"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
              >
                <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                  {t('rotatePdf.pageLabel').replace('{page}', String(page.sourcePageNumber))}
                </span>
                {page.rotation !== 0 && <> · {page.rotation}°</>}
              </p>

              <div
                className="grid grid-cols-3 border-t pt-1"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <button
                  type="button"
                  onClick={() => onRotatePage(page.sourcePageNumber, -90)}
                  disabled={disabled}
                  aria-label={t('rotatePdf.rotateLeftAria').replace(
                    '{page}',
                    String(page.sourcePageNumber)
                  )}
                  className="flex min-h-[44px] min-w-0 items-center justify-center gap-0.5 rounded-[var(--radius-sm)] px-0.5 text-[11px] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30 sm:text-[var(--text-xs)]"
                  style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
                >
                  <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                  <span className="hidden truncate sm:inline">{t('rotatePdf.left')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onRotatePage(page.sourcePageNumber, 180)}
                  disabled={disabled}
                  aria-label={t('rotatePdf.rotate180Aria').replace(
                    '{page}',
                    String(page.sourcePageNumber)
                  )}
                  className="flex min-h-[44px] min-w-0 items-center justify-center rounded-[var(--radius-sm)] px-0.5 text-[11px] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30 sm:text-[var(--text-xs)]"
                  style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
                >
                  180°
                </button>
                <button
                  type="button"
                  onClick={() => onRotatePage(page.sourcePageNumber, 90)}
                  disabled={disabled}
                  aria-label={t('rotatePdf.rotateRightAria').replace(
                    '{page}',
                    String(page.sourcePageNumber)
                  )}
                  className="flex min-h-[44px] min-w-0 items-center justify-center gap-0.5 rounded-[var(--radius-sm)] px-0.5 text-[11px] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30 sm:text-[var(--text-xs)]"
                  style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
                >
                  <span className="hidden truncate sm:inline">{t('rotatePdf.right')}</span>
                  <RotateCw size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
