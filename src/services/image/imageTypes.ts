export type CompressImageFormat = 'image/jpeg' | 'image/webp';

export interface CompressImageOptions {
  format: CompressImageFormat;
  /** Quality in range 0.1 to 1.0 */
  quality: number;
  /** Optional target max size in bytes; triggers binary search on quality */
  targetSizeBytes?: number;
}

export interface CompressedImageResult {
  name: string;
  blob: Blob;
  originalSize: number;
  newSize: number;
  savedPercent: number;
  width: number;
  height: number;
  usedQuality?: number;
  targetMet?: boolean;
}

export type ConvertImageFormat = 'image/jpeg' | 'image/png' | 'image/webp' | 'image/bmp';

export interface ResizeImageOptions {
  width: number;
  height: number;
  format: 'image/jpeg' | 'image/png' | 'image/webp';
  quality?: number;
  /** Optional target max size in bytes for JPG and WebP output */
  targetSizeBytes?: number;
}

export interface ImageTransformResult {
  name: string;
  blob: Blob;
  originalSize: number;
  newSize: number;
  width: number;
  height: number;
  originalWidth: number;
  originalHeight: number;
  usedQuality?: number;
  targetMet?: boolean;
}

export interface ConvertImageOptions {
  format: ConvertImageFormat;
  quality?: number;
  /** Optional target max size in bytes for JPG and WebP output */
  targetSizeBytes?: number;
}

export interface ImageCropRect {
  /** Normalized 0..1 coordinates on the oriented (rotated/flipped) image */
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ImageEditOptions {
  rotation: number;
  flipX: boolean;
  flipY: boolean;
  /** 50 to 150 (100 = unchanged) */
  brightness: number;
  /** 50 to 150 (100 = unchanged) */
  contrast: number;
  grayscale: boolean;
  crop: ImageCropRect;
  format: 'image/jpeg' | 'image/png' | 'image/webp';
  quality?: number;
  /** Optional target max size in bytes for JPG and WebP output */
  targetSizeBytes?: number;
  /** Optional abort signal for target-size quality search */
  signal?: AbortSignal;
}
