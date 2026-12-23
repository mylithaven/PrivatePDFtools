export interface UnitPoint {
  x: number;
  y: number;
}

export interface NormalizedRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DraftBox {
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
}

export type ResizeHandle = 'n' | 's' | 'e' | 'w' | 'nw' | 'ne' | 'sw' | 'se';

export const DEFAULT_MOVE_THRESHOLD_FRAC = 0.002;
export const DEFAULT_MIN_RESIZE_SPAN = 0.01;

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
): UnitPoint {
  if (rectWidth <= 0 || rectHeight <= 0) {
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
  if (rectWidth <= 0 || rectHeight <= 0) {
    return null;
  }
  return {
    dx: (clientX - startClientX) / rectWidth,
    dy: (clientY - startClientY) / rectHeight,
  };
}

export function hasSignificantMove(
  dx: number,
  dy: number,
  threshold: number = DEFAULT_MOVE_THRESHOLD_FRAC
): boolean {
  return Math.abs(dx) > threshold || Math.abs(dy) > threshold;
}

export function draftBoxToRect(draft: DraftBox): NormalizedRect {
  return {
    x: Math.min(draft.startX, draft.currentX),
    y: Math.min(draft.startY, draft.currentY),
    width: Math.abs(draft.currentX - draft.startX),
    height: Math.abs(draft.currentY - draft.startY),
  };
}

export function isRectAboveMinSpan(rect: NormalizedRect, minFrac: number): boolean {
  return rect.width >= minFrac && rect.height >= minFrac;
}

export function moveNormalizedRect<T extends NormalizedRect>(
  rect: T,
  originX: number,
  originY: number,
  dx: number,
  dy: number
): T {
  return {
    ...rect,
    x: Math.max(0, Math.min(1 - rect.width, originX + dx)),
    y: Math.max(0, Math.min(1 - rect.height, originY + dy)),
  };
}

export function resizeNormalizedRect<T extends NormalizedRect>(
  origin: T,
  handle: ResizeHandle,
  dx: number,
  dy: number,
  minSpan: number = DEFAULT_MIN_RESIZE_SPAN
): T {
  let left = origin.x;
  let top = origin.y;
  let right = origin.x + origin.width;
  let bottom = origin.y + origin.height;

  if (handle.includes('w')) {
    left = Math.max(0, Math.min(right - minSpan, origin.x + dx));
  }
  if (handle.includes('e')) {
    right = Math.min(1, Math.max(left + minSpan, origin.x + origin.width + dx));
  }
  if (handle.includes('n')) {
    top = Math.max(0, Math.min(bottom - minSpan, origin.y + dy));
  }
  if (handle.includes('s')) {
    bottom = Math.min(1, Math.max(top + minSpan, origin.y + origin.height + dy));
  }

  return {
    ...origin,
    x: left,
    y: top,
    width: right - left,
    height: bottom - top,
  };
}

export function isPointInRect(point: UnitPoint, rect: NormalizedRect): boolean {
  return (
    point.x >= rect.x &&
    point.x <= rect.x + rect.width &&
    point.y >= rect.y &&
    point.y <= rect.y + rect.height
  );
}

export function hitTestRects<T extends NormalizedRect>(point: UnitPoint, rects: T[]): T | null {
  for (let i = rects.length - 1; i >= 0; i -= 1) {
    if (isPointInRect(point, rects[i])) {
      return rects[i];
    }
  }
  return null;
}
