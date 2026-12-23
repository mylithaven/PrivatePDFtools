import type { NormalizedCropBox } from '../../../services/cropPdfService';

export type DragHandle = 'move' | 'n' | 's' | 'e' | 'w' | 'nw' | 'ne' | 'sw' | 'se';

export interface DragState {
  handle: DragHandle;
  startClientX: number;
  startClientY: number;
  origin: NormalizedCropBox;
}

export interface CropPreset {
  label: string;
  box: NormalizedCropBox;
}

export const DEFAULT_CROP: NormalizedCropBox = { left: 0.08, top: 0.08, right: 0.92, bottom: 0.92 };
export const MIN_SPAN = 0.06;

export const PRESETS: CropPreset[] = [
  { label: 'Full page', box: { left: 0, top: 0, right: 1, bottom: 1 } },
  { label: '5% trim', box: { left: 0.05, top: 0.05, right: 0.95, bottom: 0.95 } },
  { label: '10% trim', box: { left: 0.1, top: 0.1, right: 0.9, bottom: 0.9 } },
  { label: '15% trim', box: { left: 0.15, top: 0.15, right: 0.85, bottom: 0.85 } },
];

export function pointerDeltaToNormalized(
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

export function applyCropDrag(
  origin: NormalizedCropBox,
  handle: DragHandle,
  dx: number,
  dy: number
): NormalizedCropBox {
  if (handle === 'move') {
    const w = origin.right - origin.left;
    const h = origin.bottom - origin.top;
    const nextLeft = Math.max(0, Math.min(1 - w, origin.left + dx));
    const nextTop = Math.max(0, Math.min(1 - h, origin.top + dy));
    return {
      left: nextLeft,
      top: nextTop,
      right: nextLeft + w,
      bottom: nextTop + h,
    };
  }

  let { left, top, right, bottom } = origin;
  if (handle.includes('w')) {
    left = Math.max(0, Math.min(origin.right - MIN_SPAN, origin.left + dx));
  }
  if (handle.includes('e')) {
    right = Math.min(1, Math.max(origin.left + MIN_SPAN, origin.right + dx));
  }
  if (handle.includes('n')) {
    top = Math.max(0, Math.min(origin.bottom - MIN_SPAN, origin.top + dy));
  }
  if (handle.includes('s')) {
    bottom = Math.min(1, Math.max(origin.top + MIN_SPAN, origin.bottom + dy));
  }

  return { left, top, right, bottom };
}

export function computePixelCropRect(
  cropBox: NormalizedCropBox,
  width: number,
  height: number
): { sx: number; sy: number; sw: number; sh: number } {
  return {
    sx: Math.round(cropBox.left * width),
    sy: Math.round(cropBox.top * height),
    sw: Math.max(1, Math.round((cropBox.right - cropBox.left) * width)),
    sh: Math.max(1, Math.round((cropBox.bottom - cropBox.top) * height)),
  };
}
