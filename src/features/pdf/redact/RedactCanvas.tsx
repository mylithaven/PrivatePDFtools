import { ChevronLeft, ChevronRight, Eraser, Loader2, Trash2, Undo2 } from 'lucide-react';
import { useRegionDrawing } from '../../../components/regionEditor/useRegionDrawing';
import { useI18n } from '../../../i18n';
import type { RedactionBox, RenderedRedactPage } from '../../../services/redactPdfService';
import { MIN_BOX_FRAC, createBoxId } from './redactGeometry';

export interface RedactCanvasProps {
  currentPage: number;
  totalPages: number;
  pagePreview: RenderedRedactPage | null;
  pageLoading: boolean;
  isProcessing: boolean;
  currentPageBoxes: RedactionBox[];
  selectedBoxId: string | null;
  onSelectBox: (boxId: string | null) => void;
  onAddBox: (box: RedactionBox) => void;
  onMoveBox: (boxId: string, originX: number, originY: number, dx: number, dy: number) => void;
  onUndoBox: () => void;
  onRemoveSelected: () => void;
  onClearPage: () => void;
  onPageChange: (nextPage: number) => void;
}

export function RedactCanvas({
  currentPage,
  totalPages,
  pagePreview,
  pageLoading,
  isProcessing,
  currentPageBoxes,
  selectedBoxId,
  onSelectBox,
  onAddBox,
  onMoveBox,
  onUndoBox,
  onRemoveSelected,
  onClearPage,
  onPageChange,
}: RedactCanvasProps) {
  const { t } = useI18n();
  const {
    stageRef,
    draftRect,
    handleStagePointerDown,
    handleStagePointerMove,
    handleStagePointerUp,
    handleBoxPointerDown,
  } = useRegionDrawing({
    items: currentPageBoxes,
    minBoxFrac: MIN_BOX_FRAC,
    disabled: !pagePreview || isProcessing,
    resetKey: pagePreview ? `${currentPage}-${pagePreview.dataUrl}` : currentPage,
    onSelect: onSelectBox,
    onBeginMove: (box) => onSelectBox(box.id),
    onCreateRect: (rect) =>
      onAddBox({
        id: createBoxId(),
        pageNumber: currentPage,
        ...rect,
      }),
    onMovePreview: onMoveBox,
  });

  return (
    <>
      {/* Toolbar: instructions, undo/clear, page navigation */}
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-3)]">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={currentPageBoxes.length === 0 || isProcessing}
            onClick={onUndoBox}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium disabled:opacity-40"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <Undo2 size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('redactPdf.undoBox')}</span>
          </button>

          <button
            type="button"
            disabled={!selectedBoxId || isProcessing}
            onClick={onRemoveSelected}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium disabled:opacity-40"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-error)',
            }}
          >
            <Trash2 size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('redactPdf.removeSelected')}</span>
          </button>

          <button
            type="button"
            disabled={currentPageBoxes.length === 0 || isProcessing}
            onClick={onClearPage}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium disabled:opacity-40"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <Eraser size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('redactPdf.clearPage')}</span>
          </button>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label={t('redactPdf.prevPageAria')}
              disabled={currentPage <= 1 || pageLoading}
              onClick={() => onPageChange(currentPage - 1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-40"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <ChevronLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <span
              className="min-w-[82px] text-center tabular-nums text-[var(--text-xs)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('redactPdf.pageIndicator')
                .replace('{current}', String(currentPage))
                .replace('{total}', String(totalPages))}
            </span>
            <button
              type="button"
              aria-label={t('redactPdf.nextPageAria')}
              disabled={currentPage >= totalPages || pageLoading}
              onClick={() => onPageChange(currentPage + 1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-40"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
        {t('redactPdf.canvasHint')}
      </p>

      {/* Interactive page stage */}
      <div
        className="flex justify-center overflow-hidden rounded-[var(--radius-lg)] border p-[var(--space-2)] sm:p-[var(--space-4)]"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        {pageLoading && !pagePreview ? (
          <div
            className="flex min-h-[280px] items-center justify-center gap-2 text-[var(--text-sm)]"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <Loader2 size={18} className="animate-spin" aria-hidden="true" />
            <span>{t('redactPdf.renderingPage')}</span>
          </div>
        ) : pagePreview ? (
          <div
            ref={stageRef}
            role="application"
            aria-label={t('redactPdf.stageAria').replace('{page}', String(currentPage))}
            onPointerDown={handleStagePointerDown}
            onPointerMove={handleStagePointerMove}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={handleStagePointerUp}
            className="relative mx-auto w-full max-w-[680px] cursor-crosshair touch-none select-none overflow-hidden rounded-[var(--radius-sm)] bg-white shadow-sm ring-1 ring-black/10"
          >
            <img
              src={pagePreview.dataUrl}
              alt={t('redactPdf.pagePreviewAlt').replace('{page}', String(currentPage))}
              draggable={false}
              className="pointer-events-none block h-auto w-full select-none"
            />

            {currentPageBoxes.map((box) => {
              const isSelected = box.id === selectedBoxId;
              return (
                <div
                  key={box.id}
                  role="group"
                  aria-label={t('redactPdf.boxAria')}
                  onPointerDown={(e) => handleBoxPointerDown(e, box)}
                  className="absolute cursor-move touch-none bg-black"
                  style={{
                    left: `${box.x * 100}%`,
                    top: `${box.y * 100}%`,
                    width: `${box.width * 100}%`,
                    height: `${box.height * 100}%`,
                    outline: isSelected ? '2px solid var(--color-accent)' : 'none',
                    outlineOffset: isSelected ? '1px' : '0',
                  }}
                />
              );
            })}

            {draftRect && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bg-black/85 ring-2 ring-[var(--color-accent)]"
                style={{
                  left: `${draftRect.x * 100}%`,
                  top: `${draftRect.y * 100}%`,
                  width: `${draftRect.width * 100}%`,
                  height: `${draftRect.height * 100}%`,
                }}
              />
            )}

            {pageLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/70">
                <Loader2
                  size={20}
                  className="animate-spin"
                  style={{ color: 'var(--color-accent)' }}
                  aria-hidden="true"
                />
              </div>
            )}
          </div>
        ) : null}
      </div>
    </>
  );
}
