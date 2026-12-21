import { ToolkitError } from '../lib/errors';

export type BlurEffectMode = 'blur' | 'pixelate' | 'black';
export type BlurOutputFormat = 'image/png' | 'image/jpeg' | 'image/webp';

export interface BlurRegion {
  id: string;
  /** Normalized 0..1 coordinates relative to image width/height */
  x: number;
  y: number;
  width: number;
  height: number;
  mode: BlurEffectMode;
  /** Strength slider 1..40 (blur radius scale or pixel block size scale) */
  strength: number;
}

export interface BlurImageResult {
  name: string;
  blob: Blob;
  width: number;
  height: number;
  regionCount: number;
}

export interface ExportBlurredImageOptions {
  format: BlurOutputFormat;
  /** Quality 0.1..1.0 for JPEG/WebP */
  quality: number;
  outputFilename?: string;
}

function getBaseName(filename: string): string {
  const dotIndex = filename.lastIndexOf('.');
  const raw = (dotIndex > 0 ? filename.slice(0, dotIndex) : filename).trim();
  const safe = raw.replace(/[<>:"/\\|?*\x00-\x1f]/g, '').trim();
  return safe || 'image';
}

function getExtension(format: BlurOutputFormat): string {
  switch (format) {
    case 'image/jpeg':
      return 'jpg';
    case 'image/webp':
      return 'webp';
    case 'image/png':
    default:
      return 'png';
  }
}

export function inferBlurOutputFormat(file: File): BlurOutputFormat {
  const mime = file.type.toLowerCase();
  if (mime === 'image/jpeg' || mime === 'image/jpg') return 'image/jpeg';
  if (mime === 'image/webp') return 'image/webp';
  return 'image/png';
}

let canvasFilterSupportCache: boolean | null = null;

function supportsCanvasFilter(): boolean {
  if (canvasFilterSupportCache !== null) return canvasFilterSupportCache;
  if (typeof document === 'undefined') {
    canvasFilterSupportCache = false;
    return false;
  }
  try {
    const test = document.createElement('canvas');
    test.width = 4;
    test.height = 4;
    const ctx = test.getContext('2d');
    if (!ctx || typeof ctx.filter !== 'string') {
      canvasFilterSupportCache = false;
      return false;
    }
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, 2, 4);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(2, 0, 2, 4);
    const out = document.createElement('canvas');
    out.width = 4;
    out.height = 4;
    const outCtx = out.getContext('2d');
    if (!outCtx) {
      canvasFilterSupportCache = false;
      return false;
    }
    outCtx.filter = 'blur(2px)';
    outCtx.drawImage(test, 0, 0);
    const sample = outCtx.getImageData(0, 1, 1, 1).data;
    // With blur active, the pure black edge pixel mixes with white (> 0)
    canvasFilterSupportCache = sample[0] > 0;
    test.width = 0;
    out.width = 0;
    return canvasFilterSupportCache;
  } catch {
    canvasFilterSupportCache = false;
    return false;
  }
}

function clampRect(
  region: BlurRegion,
  canvasWidth: number,
  canvasHeight: number
): { rx: number; ry: number; rw: number; rh: number } | null {
  const x1 = Math.max(0, Math.min(canvasWidth, Math.floor(region.x * canvasWidth)));
  const y1 = Math.max(0, Math.min(canvasHeight, Math.floor(region.y * canvasHeight)));
  const x2 = Math.max(0, Math.min(canvasWidth, Math.ceil((region.x + region.width) * canvasWidth)));
  const y2 = Math.max(0, Math.min(canvasHeight, Math.ceil((region.y + region.height) * canvasHeight)));
  const rw = x2 - x1;
  const rh = y2 - y1;
  if (rw < 1 || rh < 1) return null;
  return { rx: x1, ry: y1, rw, rh };
}

function applyBlackBox(
  ctx: CanvasRenderingContext2D,
  rx: number,
  ry: number,
  rw: number,
  rh: number,
  canvasWidth: number,
  canvasHeight: number
): void {
  // Expand by 1 px to guard against sub-pixel antialias edges
  const x = Math.max(0, rx - 1);
  const y = Math.max(0, ry - 1);
  const w = Math.min(canvasWidth - x, rw + (rx - x) + 1);
  const h = Math.min(canvasHeight - y, rh + (ry - y) + 1);
  ctx.save();
  ctx.fillStyle = '#000000';
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

function applyPixelate(
  ctx: CanvasRenderingContext2D,
  sourceCanvas: HTMLCanvasElement,
  rx: number,
  ry: number,
  rw: number,
  rh: number,
  blockSizePx: number
): void {
  const block = Math.max(3, Math.round(blockSizePx));
  const smallW = Math.max(1, Math.round(rw / block));
  const smallH = Math.max(1, Math.round(rh / block));

  const temp = document.createElement('canvas');
  temp.width = smallW;
  temp.height = smallH;
  const tctx = temp.getContext('2d');
  if (!tctx) {
    temp.width = 0;
    return;
  }

  tctx.imageSmoothingEnabled = true;
  tctx.imageSmoothingQuality = 'high';
  tctx.drawImage(sourceCanvas, rx, ry, rw, rh, 0, 0, smallW, smallH);

  ctx.save();
  ctx.beginPath();
  ctx.rect(rx, ry, rw, rh);
  ctx.clip();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(temp, 0, 0, smallW, smallH, rx, ry, rw, rh);
  ctx.restore();

  temp.width = 0;
}

function applyBoxBlurFallback(
  ctx: CanvasRenderingContext2D,
  sourceCanvas: HTMLCanvasElement,
  rx: number,
  ry: number,
  rw: number,
  rh: number,
  radiusPx: number
): void {
  // Multi-pass downsample/upsample produces a smooth true blur in browsers without ctx.filter
  const factor = Math.max(2, Math.min(32, Math.round(radiusPx * 0.9)));
  const smallW = Math.max(1, Math.round(rw / factor));
  const smallH = Math.max(1, Math.round(rh / factor));

  const pass1 = document.createElement('canvas');
  pass1.width = smallW;
  pass1.height = smallH;
  const p1 = pass1.getContext('2d');
  if (!p1) {
    pass1.width = 0;
    return;
  }
  p1.imageSmoothingEnabled = true;
  p1.imageSmoothingQuality = 'high';
  p1.drawImage(sourceCanvas, rx, ry, rw, rh, 0, 0, smallW, smallH);

  const midW = Math.max(1, Math.round(rw / Math.max(2, Math.round(factor / 2))));
  const midH = Math.max(1, Math.round(rh / Math.max(2, Math.round(factor / 2))));
  const pass2 = document.createElement('canvas');
  pass2.width = midW;
  pass2.height = midH;
  const p2 = pass2.getContext('2d');
  if (p2) {
    p2.imageSmoothingEnabled = true;
    p2.imageSmoothingQuality = 'high';
    p2.drawImage(pass1, 0, 0, smallW, smallH, 0, 0, midW, midH);
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(rx, ry, rw, rh);
  ctx.clip();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  if (p2) {
    ctx.drawImage(pass2, 0, 0, midW, midH, rx, ry, rw, rh);
  } else {
    ctx.drawImage(pass1, 0, 0, smallW, smallH, rx, ry, rw, rh);
  }
  ctx.restore();

  pass1.width = 0;
  pass2.width = 0;
}

function applyBlur(
  ctx: CanvasRenderingContext2D,
  sourceCanvas: HTMLCanvasElement,
  rx: number,
  ry: number,
  rw: number,
  rh: number,
  radiusPx: number
): void {
  const r = Math.max(2, radiusPx);
  if (!supportsCanvasFilter()) {
    applyBoxBlurFallback(ctx, sourceCanvas, rx, ry, rw, rh, r);
    return;
  }

  // Pad sample region and repeat edges slightly so blur doesn't darken borders with transparency
  const pad = Math.ceil(r * 2);
  const srcX = Math.max(0, rx - pad);
  const srcY = Math.max(0, ry - pad);
  const srcX2 = Math.min(sourceCanvas.width, rx + rw + pad);
  const srcY2 = Math.min(sourceCanvas.height, ry + rh + pad);
  const srcW = srcX2 - srcX;
  const srcH = srcY2 - srcY;

  const temp = document.createElement('canvas');
  temp.width = srcW;
  temp.height = srcH;
  const tctx = temp.getContext('2d');
  if (!tctx) {
    temp.width = 0;
    return;
  }

  // Draw unblurred crop onto a scratch source canvas first, then blur it onto temp
  const scratch = document.createElement('canvas');
  scratch.width = srcW;
  scratch.height = srcH;
  const sctx = scratch.getContext('2d');
  if (!sctx) {
    temp.width = 0;
    scratch.width = 0;
    return;
  }
  sctx.drawImage(sourceCanvas, srcX, srcY, srcW, srcH, 0, 0, srcW, srcH);

  tctx.filter = `blur(${r.toFixed(1)}px)`;
  // Repeat two passes if strength is high for a fuller blur
  tctx.drawImage(scratch, 0, 0);
  if (r > 18) {
    tctx.drawImage(temp, 0, 0);
  }
  tctx.filter = 'none';

  ctx.save();
  ctx.beginPath();
  ctx.rect(rx, ry, rw, rh);
  ctx.clip();
  ctx.drawImage(temp, rx - srcX, ry - srcY, rw, rh, rx, ry, rw, rh);
  ctx.restore();

  temp.width = 0;
  scratch.width = 0;
}

/**
 * Draws the image and all blur/pixelate/solid-black regions onto `targetCanvas`.
 * Because each region reads from a snapshot of the image with prior regions applied
 * (or the clean base canvas when overlapping), overlapping boxes stack naturally.
 */
export function renderBlurredCanvas(
  targetCanvas: HTMLCanvasElement,
  sourceImage: HTMLImageElement,
  regions: BlurRegion[],
  width: number,
  height: number,
  options?: { flattenWhite?: boolean }
): void {
  const safeW = Math.max(1, Math.round(width));
  const safeH = Math.max(1, Math.round(height));
  if (targetCanvas.width !== safeW) targetCanvas.width = safeW;
  if (targetCanvas.height !== safeH) targetCanvas.height = safeH;

  const ctx = targetCanvas.getContext('2d');
  if (!ctx) {
    throw new ToolkitError('UNKNOWN', 'Could not initialize canvas rendering context.');
  }

  ctx.clearRect(0, 0, safeW, safeH);
  if (options?.flattenWhite) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, safeW, safeH);
  }
  ctx.drawImage(sourceImage, 0, 0, safeW, safeH);

  if (regions.length === 0) return;

  // Keep a separate clean snapshot canvas so blur/pixelate sample pixels cleanly
  const sourceSnap = document.createElement('canvas');
  sourceSnap.width = safeW;
  sourceSnap.height = safeH;
  const sctx = sourceSnap.getContext('2d');
  if (!sctx) {
    sourceSnap.width = 0;
    return;
  }
  sctx.drawImage(targetCanvas, 0, 0);

  // Scale strength proportionally to image dimensions so preview and full-res export match
  const dimScale = Math.max(safeW, safeH) / 1000;

  for (const region of regions) {
    const rect = clampRect(region, safeW, safeH);
    if (!rect) continue;
    const { rx, ry, rw, rh } = rect;

    if (region.mode === 'black') {
      applyBlackBox(ctx, rx, ry, rw, rh, safeW, safeH);
    } else if (region.mode === 'pixelate') {
      const blockSize = Math.max(4, region.strength * 1.15 * dimScale);
      applyPixelate(ctx, sourceSnap, rx, ry, rw, rh, blockSize);
    } else {
      const radius = Math.max(2, region.strength * 0.9 * dimScale);
      applyBlur(ctx, sourceSnap, rx, ry, rw, rh, radius);
    }
  }

  sourceSnap.width = 0;
}

export async function exportBlurredImage(
  file: File,
  sourceImage: HTMLImageElement,
  regions: BlurRegion[],
  options: ExportBlurredImageOptions
): Promise<BlurImageResult> {
  const width = sourceImage.naturalWidth;
  const height = sourceImage.naturalHeight;
  if (width < 1 || height < 1) {
    throw new ToolkitError('INVALID_FILE', 'Image dimensions are invalid.');
  }

  const canvas = document.createElement('canvas');
  try {
    renderBlurredCanvas(canvas, sourceImage, regions, width, height, {
      flattenWhite: options.format === 'image/jpeg',
    });

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => {
          if (b) {
            resolve(b);
          } else {
            reject(
              new ToolkitError(
                'UNSUPPORTED_FORMAT',
                `Could not export "${file.name}" in the selected format.`
              )
            );
          }
        },
        options.format,
        options.format === 'image/png' ? undefined : options.quality
      );
    });

    const ext = getExtension(options.format);
    const customBase = (options.outputFilename ?? '').trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
    const strippedCustom = customBase.replace(/\.(png|jpe?g|webp)$/i, '').trim();
    const base = strippedCustom || `${getBaseName(file.name)}-blurred`;

    return {
      name: `${base}.${ext}`,
      blob,
      width,
      height,
      regionCount: regions.length,
    };
  } finally {
    canvas.width = 0;
  }
}
