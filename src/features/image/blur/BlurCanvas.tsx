import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  renderBlurredCanvas,
  type BlurEffectMode,
  type BlurOutputFormat,
  type BlurRegion,
} from '../../../services/blurImageService';
import {
  clientPointToStageFrac,
  draftBoxToRect,
  finalizeDraftRegion,
  hasSignificantMove,
  pointerDeltaToStageFrac,
} from './regionGeometry';
import { RegionList } from './RegionList';
import type { DraftBox, LoadedImageState, MoveState } from './types';

export interface BlurCanvasProps {
  loadedImage: LoadedImageState;
  previewDimensions: { width: number; height: number } | null;
  regions: BlurRegion[];
  selectedId: string | null;
  mode: BlurEffectMode;
  strength: number;
  outputFormat: BlurOutputFormat;
  isProcessing: boolean;
  onSelectRegion: (id: string | null) => void;
  onBeginRegionMove: (region: BlurRegion) => void;
  onAddRegion: (region: BlurRegion) => void;
  onMoveRegionPreview: (
    boxId: string,
    originX: number,
    originY: number,
    dx: number,
    dy: number
  ) => void;
  onCommitRegionMove: (snapshot: BlurRegion[]) => void;
}

export function BlurCanvas({
  loadedImage,
  previewDimensions,
  regions,
  selectedId,
  mode,
  strength,
  outputFormat,
  isProcessing,
  onSelectRegion,
  onBeginRegionMove,
  onAddRegion,
  onMoveRegionPreview,
  onCommitRegionMove,
}: BlurCanvasProps) {
  const [draftBox, setDraftBox] = useState<DraftBox | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const drawPointerIdRef = useRef<number | null>(null);
  const moveRef = useRef<MoveState | null>(null);

  // Clear active pointer interactions when source image changes
  useEffect(() => {
    setDraftBox(null);
    drawPointerIdRef.current = null;
    moveRef.current = null;
  }, [loadedImage]);

  // Redraw live preview canvas whenever image or regions change
  useEffect(() => {
    if (!loadedImage || !previewDimensions || !canvasRef.current) return;
    let cancelled = false;
    const rafId = window.requestAnimationFrame(() => {
      if (cancelled || !canvasRef.current) return;
      try {
        renderBlurredCanvas(
          canvasRef.current,
          loadedImage.img,
          regions,
          previewDimensions.width,
          previewDimensions.height,
          { flattenWhite: outputFormat === 'image/jpeg' }
        );
      } catch {
        // Keep previous canvas frame if browser throws on oversized canvas
      }
    });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [loadedImage, previewDimensions, regions, outputFormat]);

  const getStageFrac = (e: ReactPointerEvent<HTMLElement>): { x: number; y: number } => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return clientPointToStageFrac(e.clientX, e.clientY, rect.left, rect.top, rect.width, rect.height);
  };

  const handleStagePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (isProcessing || !loadedImage) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    const { x, y } = getStageFrac(e);
    onSelectRegion(null);
    drawPointerIdRef.current = e.pointerId;
    setDraftBox({ startX: x, startY: y, currentX: x, currentY: y });
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleStagePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (moveRef.current) {
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect) return;
      const delta = pointerDeltaToStageFrac(
        moveRef.current.startClientX,
        moveRef.current.startClientY,
        e.clientX,
        e.clientY,
        rect.width,
        rect.height
      );
      if (!delta) return;
      if (hasSignificantMove(delta.dx, delta.dy)) {
        moveRef.current.moved = true;
      }
      onMoveRegionPreview(
        moveRef.current.boxId,
        moveRef.current.originX,
        moveRef.current.originY,
        delta.dx,
        delta.dy
      );
      return;
    }

    if (drawPointerIdRef.current !== e.pointerId || !draftBox) return;
    const { x, y } = getStageFrac(e);
    setDraftBox((prev) => (prev ? { ...prev, currentX: x, currentY: y } : null));
  };

  const handleStagePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (moveRef.current) {
      if (moveRef.current.moved) {
        onCommitRegionMove(moveRef.current.snapshot);
      }
      moveRef.current = null;
      return;
    }

    if (drawPointerIdRef.current !== e.pointerId) return;
    drawPointerIdRef.current = null;

    if (!draftBox) return;
    const nextRegion = finalizeDraftRegion(draftBox, mode, strength);
    setDraftBox(null);
    if (!nextRegion) return;

    onAddRegion(nextRegion);
  };

  const handleBoxPointerDown = (
    e: ReactPointerEvent<HTMLDivElement>,
    region: BlurRegion
  ) => {
    if (isProcessing) return;
    e.stopPropagation();
    e.preventDefault();
    onBeginRegionMove(region);
    moveRef.current = {
      boxId: region.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: region.x,
      originY: region.y,
      snapshot: regions,
      moved: false,
    };
    stageRef.current?.setPointerCapture?.(e.pointerId);
  };

  const draftRect = draftBox ? draftBoxToRect(draftBox) : null;
  const draftRectStyle = draftRect
    ? {
        left: `${draftRect.x * 100}%`,
        top: `${draftRect.y * 100}%`,
        width: `${draftRect.width * 100}%`,
        height: `${draftRect.height * 100}%`,
      }
    : null;

  return (
    <div
      className="overflow-hidden rounded-[var(--radius-lg)] border p-[var(--space-2)] sm:p-[var(--space-3)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex justify-center">
        <div
          ref={stageRef}
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerUp}
          onPointerCancel={handleStagePointerUp}
          className="relative inline-block max-w-full cursor-crosshair select-none overflow-hidden rounded-[var(--radius-md)]"
          style={{
            touchAction: 'none',
            maxHeight: '70vh',
          }}
        >
          <canvas
            ref={canvasRef}
            className="block max-h-[70vh] max-w-full h-auto w-auto"
            aria-label="Image canvas. Drag to draw blur, pixelate, or solid black rectangles."
          />

          <RegionList
            regions={regions}
            selectedId={selectedId}
            onSelectRegion={(id) => onSelectRegion(id)}
            onRegionPointerDown={handleBoxPointerDown}
          />

          {draftRectStyle && (
            <div
              className="pointer-events-none absolute border-2 border-dashed"
              style={{
                ...draftRectStyle,
                borderColor: mode === 'black' ? '#ffffff' : 'var(--color-accent)',
                backgroundColor:
                  mode === 'black'
                    ? 'rgba(0, 0, 0, 0.55)'
                    : 'rgba(37, 99, 235, 0.16)',
              }}
            />
          )}
        </div>
      </div>

      <div
        className="mt-[var(--space-2)] flex flex-wrap items-center justify-between gap-2 text-[var(--text-xs)]"
        style={{ color: 'var(--color-text-muted)' }}
      >
        <span className="tabular-nums">
          Original size: {loadedImage.width} × {loadedImage.height} px
        </span>
        <span>Export runs at full original resolution and strips EXIF metadata.</span>
      </div>
    </div>
  );
}
