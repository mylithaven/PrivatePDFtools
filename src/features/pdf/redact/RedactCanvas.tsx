import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Eraser, Loader2, Trash2, Undo2 } from 'lucide-react';
import type { RedactionBox, RenderedRedactPage } from '../../../services/redactPdfService';
import {
  clientPointToStageFrac,
  draftBoxToRect,
  finalizeDraftBox,
  pointerDeltaToStageFrac,
  type DraftBox,
  type MoveState,
} from './redactGeometry';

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
  const [draftBox, setDraftBox] = useState<DraftBox | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const drawPointerIdRef = useRef<number | null>(null);
  const moveRef = useRef<MoveState | null>(null);

  // Clear active draft when page preview resets or changes
  useEffect(() => {
    setDraftBox(null);
    drawPointerIdRef.current = null;
    moveRef.current = null;
  }, [currentPage, pagePreview]);

  const getStageFrac = (e: ReactPointerEvent<HTMLElement>): { x: number; y: number } => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return clientPointToStageFrac(e.clientX, e.clientY, rect.left, rect.top, rect.width, rect.height);
  };

  // Drawing a new redaction box on the page background
  const handleStagePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!pagePreview || isProcessing) return;
    e.preventDefault();
    onSelectBox(null);
    const pt = getStageFrac(e);
    drawPointerIdRef.current = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraftBox({ startX: pt.x, startY: pt.y, currentX: pt.x, currentY: pt.y });
  };

  const handleStagePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drawPointerIdRef.current !== e.pointerId) return;
    e.preventDefault();
    const pt = getStageFrac(e);
    setDraftBox((prev) => (prev ? { ...prev, currentX: pt.x, currentY: pt.y } : null));
  };

  const handleStagePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drawPointerIdRef.current !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    drawPointerIdRef.current = null;

    if (draftBox) {
      const committed = finalizeDraftBox(draftBox, currentPage);
      if (committed) {
        onAddBox(committed);
      }
      setDraftBox(null);
    }
  };

  // Moving an existing box
  const handleBoxPointerDown = (e: ReactPointerEvent<HTMLDivElement>, box: RedactionBox) => {
    e.stopPropagation();
    e.preventDefault();
    onSelectBox(box.id);
    moveRef.current = {
      boxId: box.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: box.x,
      originY: box.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleBoxPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const move = moveRef.current;
    const stage = stageRef.current;
    if (!move || !stage) return;
    e.preventDefault();
    e.stopPropagation();

    const rect = stage.getBoundingClientRect();
    const { dx, dy } = pointerDeltaToStageFrac(
      move.startClientX,
      move.startClientY,
      e.clientX,
      e.clientY,
      rect.width,
      rect.height
    );
    onMoveBox(move.boxId, move.originX, move.originY, dx, dy);
  };

  const handleBoxPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!moveRef.current) return;
    e.stopPropagation();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    moveRef.current = null;
  };

  const draftRect = draftBox ? draftBoxToRect(draftBox) : null;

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
            <span>Undo box</span>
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
            <span>Remove selected</span>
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
            <span>Clear page</span>
          </button>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous page"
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
              Page {currentPage} / {totalPages}
            </span>
            <button
              type="button"
              aria-label="Next page"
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
        Drag on the page to draw a solid black redaction box. Drag an existing box to move it.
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
            <span>Rendering page…</span>
          </div>
        ) : pagePreview ? (
          <div
            ref={stageRef}
            role="application"
            aria-label={`Draw redaction boxes on page ${currentPage}`}
            onPointerDown={handleStagePointerDown}
            onPointerMove={handleStagePointerMove}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={handleStagePointerUp}
            className="relative mx-auto w-full max-w-[680px] cursor-crosshair touch-none select-none overflow-hidden rounded-[var(--radius-sm)] bg-white shadow-sm ring-1 ring-black/10"
          >
            <img
              src={pagePreview.dataUrl}
              alt={`PDF page ${currentPage} preview`}
              draggable={false}
              className="pointer-events-none block h-auto w-full select-none"
            />

            {currentPageBoxes.map((box) => {
              const isSelected = box.id === selectedBoxId;
              return (
                <div
                  key={box.id}
                  role="group"
                  aria-label="Redaction box"
                  onPointerDown={(e) => handleBoxPointerDown(e, box)}
                  onPointerMove={handleBoxPointerMove}
                  onPointerUp={handleBoxPointerUp}
                  onPointerCancel={handleBoxPointerUp}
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
