import type { ConvertImageFormat, ImageCropRect } from './imageTypes';

export function extensionForMime(mime: ConvertImageFormat): string {
  switch (mime) {
    case 'image/jpeg':
      return 'jpg';
    case 'image/png':
      return 'png';
    case 'image/webp':
      return 'webp';
    case 'image/bmp':
      return 'bmp';
  }
}

export function formatSupportsTransparency(mime: ConvertImageFormat): boolean {
  return mime === 'image/png' || mime === 'image/webp';
}

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function clampQuality(value: number | undefined, fallback = 0.9): number {
  return Math.max(0.1, Math.min(1, value ?? fallback));
}

export function computeSavedPercent(originalSize: number, newSize: number): number {
  return originalSize > 0 ? Math.round(((originalSize - newSize) / originalSize) * 100) : 0;
}

export function computeOrientedDimensions(
  naturalWidth: number,
  naturalHeight: number,
  rotation: number
): { normalizedRot: number; orientedWidth: number; orientedHeight: number } {
  const normalizedRot = ((rotation % 360) + 360) % 360;
  const swapSides = normalizedRot === 90 || normalizedRot === 270;
  return {
    normalizedRot,
    orientedWidth: swapSides ? naturalHeight : naturalWidth,
    orientedHeight: swapSides ? naturalWidth : naturalHeight,
  };
}

export function computeCropRectPixels(
  orientedWidth: number,
  orientedHeight: number,
  crop: ImageCropRect
): { sx: number; sy: number; sw: number; sh: number } {
  const cropX = clamp01(crop.x);
  const cropY = clamp01(crop.y);
  const cropW = Math.max(0.01, Math.min(1 - cropX, crop.width));
  const cropH = Math.max(0.01, Math.min(1 - cropY, crop.height));

  return {
    sx: Math.round(cropX * orientedWidth),
    sy: Math.round(cropY * orientedHeight),
    sw: Math.max(1, Math.round(cropW * orientedWidth)),
    sh: Math.max(1, Math.round(cropH * orientedHeight)),
  };
}

export function applyPixelAdjustmentsToBuffer(
  data: Uint8ClampedArray,
  brightness: number,
  contrast: number,
  grayscale: boolean
): void {
  const bFactor = brightness / 100;
  const cFactor = contrast / 100;

  for (let i = 0; i < data.length; i += 4) {
    let r = data[i] * bFactor;
    let g = data[i + 1] * bFactor;
    let b = data[i + 2] * bFactor;

    r = (r - 128) * cFactor + 128;
    g = (g - 128) * cFactor + 128;
    b = (b - 128) * cFactor + 128;

    if (grayscale) {
      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      r = luma;
      g = luma;
      b = luma;
    }

    data[i] = Math.max(0, Math.min(255, r));
    data[i + 1] = Math.max(0, Math.min(255, g));
    data[i + 2] = Math.max(0, Math.min(255, b));
  }
}

export function encodeRgbaToBmpBuffer(
  data: Uint8ClampedArray,
  width: number,
  height: number
): ArrayBuffer {
  const rowStride = Math.ceil((width * 3) / 4) * 4;
  const pixelArraySize = rowStride * height;
  const headerSize = 54;
  const fileSize = headerSize + pixelArraySize;
  const buffer = new ArrayBuffer(fileSize);
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);

  // BITMAPFILEHEADER (14 bytes)
  bytes[0] = 0x42; // 'B'
  bytes[1] = 0x4d; // 'M'
  view.setUint32(2, fileSize, true);
  view.setUint32(10, headerSize, true);

  // BITMAPINFOHEADER (40 bytes)
  view.setUint32(14, 40, true);
  view.setInt32(18, width, true);
  view.setInt32(22, height, true); // positive = bottom-up rows
  view.setUint16(26, 1, true); // planes
  view.setUint16(28, 24, true); // bits per pixel (RGB)
  view.setUint32(30, 0, true); // BI_RGB (uncompressed)
  view.setUint32(34, pixelArraySize, true);

  // Pixel data (BGR order, bottom row first)
  for (let y = 0; y < height; y++) {
    const srcRow = (height - 1 - y) * width * 4;
    const dstRow = headerSize + y * rowStride;
    for (let x = 0; x < width; x++) {
      const si = srcRow + x * 4;
      const di = dstRow + x * 3;
      bytes[di] = data[si + 2]; // Blue
      bytes[di + 1] = data[si + 1]; // Green
      bytes[di + 2] = data[si]; // Red
    }
  }

  return buffer;
}
