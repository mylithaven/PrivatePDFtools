import { useEffect, useRef } from 'react';
import { useRegionDrawing } from '../../../components/regionEditor/useRegionDrawing';
import { useI18n } from '../../../i18n';
import {
  renderBlurredCanvas,
  type BlurEffectMode,
  type BlurOutputFormat,
  type BlurRegion,
} from '../../../services/blurImageService';
import { MIN_BOX_FRAC } from './constants';
import { createRegionId } from './regionGeometry';
import { RegionList } from './RegionList';
import type { LoadedImageState } from './types';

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
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const {
    stageRef,
    draftRect,
    handleStagePointerDown,
    handleStagePointerMove,
    handleStagePointerUp,
    handleBoxPointerDown,
  } = useRegionDrawing({
    items: regions,
    minBoxFrac: MIN_BOX_FRAC,
    disabled: isProcessing || !loadedImage,
    resetKey: loadedImage,
    onSelect: onSelectRegion,
    onBeginMove: onBeginRegionMove,
    onCreateRect: (rect) =>
      onAddRegion({
        id: createRegionId(),
        ...rect,
        mode,
        strength,
      }),
    onMovePreview: onMoveRegionPreview,
    onCommitMove: onCommitRegionMove,
  });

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
            aria-label={t('imageBlur.canvasAriaLabel')}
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
          {t('imageBlur.originalSize')
            .replace('{width}', String(loadedImage.width))
            .replace('{height}', String(loadedImage.height))}
        </span>
        <span>{t('imageBlur.exportNote')}</span>
      </div>
    </div>
  );
}
