import {
  clampUnit,
  clientPointToStageFrac,
  draftBoxToRect,
  isRectAboveMinSpan,
  moveNormalizedRect,
  pointerDeltaToStageFrac,
  type DraftBox,
  type NormalizedRect,
} from '../../../components/regionEditor/geometry';
import { randomIdSuffix } from '../../../lib/random';
import type { RedactDpi, RedactionBox } from '../../../services/redactPdfService';

export const DPI_OPTIONS: RedactDpi[] = [150, 200, 300];
export const MIN_BOX_FRAC = 0.012;

export type { DraftBox, NormalizedRect };
export { clampUnit, clientPointToStageFrac, draftBoxToRect, pointerDeltaToStageFrac };

export interface MoveState {
  boxId: string;
  startClientX: number;
  startClientY: number;
  originX: number;
  originY: number;
}

export interface PageRedactionSummary {
  pageNumber: number;
  count: number;
}

export function createBoxId(): string {
  return `redact-${Date.now()}-${randomIdSuffix(6)}`;
}

export function finalizeDraftBox(
  draft: DraftBox,
  pageNumber: number,
  id: string = createBoxId()
): RedactionBox | null {
  const rect = draftBoxToRect(draft);
  if (!isRectAboveMinSpan(rect, MIN_BOX_FRAC)) {
    return null;
  }
  return {
    id,
    pageNumber,
    ...rect,
  };
}

export function moveRedactionBox(
  box: RedactionBox,
  originX: number,
  originY: number,
  dx: number,
  dy: number
): RedactionBox {
  return moveNormalizedRect(box, originX, originY, dx, dy);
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
