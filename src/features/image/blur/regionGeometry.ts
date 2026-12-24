import {
  clampUnit,
  clientPointToStageFrac,
  draftBoxToRect,
  hasSignificantMove as hasSignificantStageMove,
  isRectAboveMinSpan,
  moveNormalizedRect,
  pointerDeltaToStageFrac,
} from '../../../components/regionEditor/geometry';
import { randomIdSuffix } from '../../../lib/random';
import type { BlurEffectMode, BlurRegion } from '../../../services/blurImageService';
import { MAX_PREVIEW_DIM, MIN_BOX_FRAC, MOVE_THRESHOLD_FRAC } from './constants';
import type { DraftBox } from './types';

export { clampUnit, clientPointToStageFrac, draftBoxToRect, pointerDeltaToStageFrac };

export function createRegionId(): string {
  return `blur-${Date.now()}-${randomIdSuffix(6)}`;
}

export function hasSignificantMove(dx: number, dy: number): boolean {
  return hasSignificantStageMove(dx, dy, MOVE_THRESHOLD_FRAC);
}

export function finalizeDraftRegion(
  draft: DraftBox,
  mode: BlurEffectMode,
  strength: number,
  id: string = createRegionId()
): BlurRegion | null {
  const rect = draftBoxToRect(draft);
  if (!isRectAboveMinSpan(rect, MIN_BOX_FRAC)) {
    return null;
  }
  return {
    id,
    ...rect,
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
  return moveNormalizedRect(region, originX, originY, dx, dy);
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
