import type { WatermarkOutputFormat, WatermarkPosition } from '../../../services/watermarkImageService';

export const GRID_POSITIONS: Array<{ id: Exclude<WatermarkPosition, 'tile'>; label: string }> = [
  { id: 'top-left', label: 'Top left' },
  { id: 'top-center', label: 'Top center' },
  { id: 'top-right', label: 'Top right' },
  { id: 'center-left', label: 'Middle left' },
  { id: 'center', label: 'Center' },
  { id: 'center-right', label: 'Middle right' },
  { id: 'bottom-left', label: 'Bottom left' },
  { id: 'bottom-center', label: 'Bottom center' },
  { id: 'bottom-right', label: 'Bottom right' },
];

export const TEXT_COLOR_SWATCHES = ['#ffffff', '#000000', '#facc15', '#ef4444', '#2563eb'];

export const FORMAT_OPTIONS: Array<{ id: WatermarkOutputFormat; label: string }> = [
  { id: 'original', label: 'Keep original' },
  { id: 'image/png', label: 'PNG' },
  { id: 'image/jpeg', label: 'JPG' },
  { id: 'image/webp', label: 'WebP' },
];

export const MAX_PREVIEW_DIM = 960;

export function computeWatermarkPreviewDimensions(
  width: number,
  height: number,
  maxDim: number = MAX_PREVIEW_DIM
): { width: number; height: number } {
  const maxSide = Math.max(width, height);
  if (maxSide <= maxDim) return { width, height };
  const scale = maxDim / maxSide;
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}
