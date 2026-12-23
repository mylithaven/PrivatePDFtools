import type { BlurEffectMode, BlurRegion } from '../../../services/blurImageService';
import { MAX_PREVIEW_DIM, MIN_BOX_FRAC, MOVE_THRESHOLD_FRAC } from './constants';
import type { DraftBox, NormalizedRect } from './types';

export function createRegionId(): string {
  return `blur-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function clampUnit(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function clientPointToStageFrac(
  clientX: number,
  clientY: number,
  rectLeft: number,
  rectTop: number,
  rectWidth: number,
  rectHeight: number
): { x: number; y: number } {
  if (rectWidth === 0 || rectHeight === 0) {
    return { x: 0, y: 0 };
  }
  return {
    x: clampUnit((clientX - rectLeft) / rectWidth),
    y: clampUnit((clientY - rectTop) / rectHeight),
  };
}

export function pointerDeltaToStageFrac(
  startClientX: number,
  startClientY: number,
  clientX: number,
  clientY: number,
  rectWidth: number,
  rectHeight: number
): { dx: number; dy: number } | null {
  if (rectWidth === 0 || rectHeight === 0) return null;
  return {
    dx: (clientX - startClientX) / rectWidth,
    dy: (clientY - startClientY) / rectHeight,
  };
}

export function hasSignificantMove(dx: number, dy: number): boolean {
  return Math.abs(dx) > MOVE_THRESHOLD_FRAC || Math.abs(dy) > MOVE_THRESHOLD_FRAC;
}

export function draftBoxToRect(draft: DraftBox): NormalizedRect {
  return {
    x: Math.min(draft.startX, draft.currentX),
    y: Math.min(draft.startY, draft.currentY),
    width: Math.abs(draft.currentX - draft.startX),
    height: Math.abs(draft.currentY - draft.startY),
  };
}

export function finalizeDraftRegion(
  draft: DraftBox,
  mode: BlurEffectMode,
  strength: number,
  id: string = createRegionId()
): BlurRegion | null {
  const rect = draftBoxToRect(draft);
  if (rect.width < MIN_BOX_FRAC || rect.height < MIN_BOX_FRAC) {
    return null;
  }
  return {
    id,
    x: rect.x,
    y: rect.y,
    width: rect.width,
    height: rect.height,
    mode,
    strength,
  };
}

export function moveBlurRegion(
  region: BlurRegion,
  originX: number,
  originY: number,
  dx: number,
  dy: number
): BlurRegion {
  return {
    ...region,
    x: Math.max(0, Math.min(1 - region.width, originX + dx)),
    y: Math.max(0, Math.min(1 - region.height, originY + dy)),
  };
}

export function computePreviewDimensions(
  width: number,
  height: number,
  maxDim: number = MAX_PREVIEW_DIM
): { width: number; height: number } {
  const maxSide = Math.max(width, height);
  if (maxSide <= maxDim) {
    return { width, height };
  }
  const scale = maxDim / maxSide;
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

export function describeRegionAriaLabel(region: BlurRegion): string {
  const kind =
    region.mode === 'black'
      ? 'Solid black'
      : region.mode === 'pixelate'
        ? 'Pixelated'
        : 'Blurred';
  return `${kind} region. Drag to move.`;
}
