import type { ImageCropRect } from '../services/imageService';
import { parseTargetSizeBytes, type TargetSizeMode, type TargetUnit } from './targetSize';

export type EditorTab = 'crop' | 'transform' | 'adjust';
export type ExportFormat = 'image/jpeg' | 'image/png' | 'image/webp';
export type AspectOption = { id: string; label: string; ratio: number | null };

export const ASPECT_OPTIONS: AspectOption[] = [
  { id: 'free', label: 'Full', ratio: null },
  { id: '1:1', label: '1:1', ratio: 1 },
  { id: '4:3', label: '4:3', ratio: 4 / 3 },
  { id: '16:9', label: '16:9', ratio: 16 / 9 },
  { id: '3:4', label: '3:4', ratio: 3 / 4 },
];

export const EXPORT_FORMAT_OPTIONS: ReadonlyArray<{ id: ExportFormat; label: string }> = [
  { id: 'image/jpeg', label: 'JPG' },
  { id: 'image/png', label: 'PNG' },
  { id: 'image/webp', label: 'WebP' },
];

export const FULL_CROP: ImageCropRect = { x: 0, y: 0, width: 1, height: 1 };
export const MIN_CROP_SPAN = 0.15;

export function defaultExportFormat(file: Pick<File, 'type'>): ExportFormat {
  const mime = file.type.toLowerCase();
  if (mime === 'image/png') return 'image/png';
  if (mime === 'image/webp') return 'image/webp';
  return 'image/jpeg';
}

export function normalizeRotation(rotation: number, delta: number): number {
  return (((rotation + delta) % 360) + 360) % 360;
}

export function getOrientedDimensions(
  natWidth: number,
  natHeight: number,
  rotation: number
): { swapSides: boolean; orientedW: number; orientedH: number } {
  const swapSides = rotation % 180 !== 0;
  return {
    swapSides,
    orientedW: swapSides ? natHeight : natWidth,
    orientedH: swapSides ? natWidth : natHeight,
  };
}

export function computeCenteredAspectCrop(
  orientedWidth: number,
  orientedHeight: number,
  targetRatio: number
): ImageCropRect {
  const currentRatio = orientedWidth / Math.max(1, orientedHeight);
  if (currentRatio > targetRatio) {
    const newWidth = targetRatio / currentRatio;
    return { x: (1 - newWidth) / 2, y: 0, width: newWidth, height: 1 };
  }
  const newHeight = currentRatio / targetRatio;
  return { x: 0, y: (1 - newHeight) / 2, width: 1, height: newHeight };
}

export function clampCropWidth(crop: ImageCropRect, widthPct: number): ImageCropRect {
  const width = Math.max(MIN_CROP_SPAN, Math.min(1, widthPct / 100));
  const x = Math.min(crop.x, 1 - width);
  return { ...crop, x, width };
}

export function clampCropHeight(crop: ImageCropRect, heightPct: number): ImageCropRect {
  const height = Math.max(MIN_CROP_SPAN, Math.min(1, heightPct / 100));
  const y = Math.min(crop.y, 1 - height);
  return { ...crop, y, height };
}

export function clampCropX(crop: ImageCropRect, xPct: number): ImageCropRect {
  const maxX = Math.max(0, 1 - crop.width);
  return { ...crop, x: Math.max(0, Math.min(maxX, xPct / 100)) };
}

export function clampCropY(crop: ImageCropRect, yPct: number): ImageCropRect {
  const maxY = Math.max(0, 1 - crop.height);
  return { ...crop, y: Math.max(0, Math.min(maxY, yPct / 100)) };
}

export function buildImageFilterCss(
  brightness: number,
  contrast: number,
  grayscale: boolean
): string {
  return `brightness(${brightness}%) contrast(${contrast}%)${
    grayscale ? ' grayscale(100%)' : ''
  }`;
}

export function getOutputCropDimensions(
  crop: ImageCropRect,
  orientedW: number,
  orientedH: number
): { width: number; height: number } {
  return {
    width: Math.max(1, Math.round(crop.width * orientedW)),
    height: Math.max(1, Math.round(crop.height * orientedH)),
  };
}

export function hasCustomCrop(crop: ImageCropRect): boolean {
  return crop.x > 0.001 || crop.y > 0.001 || crop.width < 0.999 || crop.height < 0.999;
}

export function isLossyExportFormat(
  format: ExportFormat
): format is 'image/jpeg' | 'image/webp' {
  return format === 'image/jpeg' || format === 'image/webp';
}

export function resolveEditorTargetSizeBytes(
  format: ExportFormat,
  sizeMode: TargetSizeMode,
  targetValue: string,
  targetUnit: TargetUnit
): number | undefined {
  if (!isLossyExportFormat(format) || sizeMode !== 'target') return undefined;
  return parseTargetSizeBytes(targetValue, targetUnit);
}
