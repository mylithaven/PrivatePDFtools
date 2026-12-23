import type { RedactDpi, RedactionBox } from '../../../services/redactPdfService';

export const DPI_OPTIONS: RedactDpi[] = [150, 200, 300];
export const MIN_BOX_FRAC = 0.012;

export interface DraftBox {
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
}

export interface MoveState {
  boxId: string;
  startClientX: number;
  startClientY: number;
  originX: number;
  originY: number;
}

export interface NormalizedRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PageRedactionSummary {
  pageNumber: number;
  count: number;
}

export function createBoxId(): string {
  return `redact-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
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
  return {
    x: clampUnit((clientX - rectLeft) / Math.max(1, rectWidth)),
    y: clampUnit((clientY - rectTop) / Math.max(1, rectHeight)),
  };
}

export function pointerDeltaToStageFrac(
  startClientX: number,
  startClientY: number,
  clientX: number,
  clientY: number,
  rectWidth: number,
  rectHeight: number
): { dx: number; dy: number } {
  return {
    dx: (clientX - startClientX) / Math.max(1, rectWidth),
    dy: (clientY - startClientY) / Math.max(1, rectHeight),
  };
}

export function draftBoxToRect(draft: DraftBox): NormalizedRect {
  return {
    x: Math.min(draft.startX, draft.currentX),
    y: Math.min(draft.startY, draft.currentY),
    width: Math.abs(draft.currentX - draft.startX),
    height: Math.abs(draft.currentY - draft.startY),
  };
}

export function finalizeDraftBox(
  draft: DraftBox,
  pageNumber: number,
  id: string = createBoxId()
): RedactionBox | null {
  const rect = draftBoxToRect(draft);
  if (rect.width < MIN_BOX_FRAC || rect.height < MIN_BOX_FRAC) {
    return null;
  }
  return {
    id,
    pageNumber,
    x: rect.x,
    y: rect.y,
    width: rect.width,
    height: rect.height,
  };
}

export function moveRedactionBox(
  box: RedactionBox,
  originX: number,
  originY: number,
  dx: number,
  dy: number
): RedactionBox {
  return {
    ...box,
    x: Math.max(0, Math.min(1 - box.width, originX + dx)),
    y: Math.max(0, Math.min(1 - box.height, originY + dy)),
  };
}

export function summarizeRedactedPages(boxes: RedactionBox[]): PageRedactionSummary[] {
  const counts = new Map<number, number>();
  for (const box of boxes) {
    counts.set(box.pageNumber, (counts.get(box.pageNumber) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([pageNumber, count]) => ({ pageNumber, count }));
}
