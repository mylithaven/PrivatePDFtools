import { ToolkitError } from '../lib/errors';
import { getBaseName } from '../lib/fileNames';
import { encodeCanvasToTargetSize } from './image/encodeTargetSize';
import { decodeImageFile } from './imageService';
import { createZipBlob, type ZipEntry } from './zipService';

export type WatermarkMode = 'text' | 'logo';

export type WatermarkPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'center-left'
  | 'center'
  | 'center-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'
  | 'tile';

export type WatermarkOutputFormat = 'original' | 'image/png' | 'image/jpeg' | 'image/webp';

export interface WatermarkSettings {
  mode: WatermarkMode;
  text: string;
  color: string;
  logoImage: HTMLImageElement | null;
  position: WatermarkPosition;
  /** Percentage of min(width, height) for logo width or text scale (5..60) */
  sizePercent: number;
  /** Opacity 0.05..1 */
  opacity: number;
  /** Edge margin percentage (1..15) */
  marginPercent: number;
  /** Rotation in degrees (-45..45) */
  rotationDeg: number;
  format: WatermarkOutputFormat;
  /** Quality 0.5..1 for JPEG/WebP */
  quality: number;
  /** Optional target file size in bytes (applies to JPG and WebP outputs). */
  targetSizeBytes?: number;
}

export interface WatermarkedItemResult {
  name: string;
  originalName: string;
  blob: Blob;
  width: number;
  height: number;
  originalSize: number;
  usedQuality?: number;
  targetMet?: boolean;
}

export interface WatermarkBatchResult {
  items: WatermarkedItemResult[];
  zipBlob: Blob | null;
  zipName: string;
}

function throwIfAborted(signal?: AbortSignal): void {
  if (!signal?.aborted) return;
  const err = new Error('Operation cancelled.');
  err.name = 'AbortError';
  throw err;
}

function resolveMimeType(
  file: File,
  format: WatermarkOutputFormat
): 'image/png' | 'image/jpeg' | 'image/webp' {
  if (format !== 'original') return format;
  const mime = file.type.toLowerCase();
  if (mime === 'image/jpeg' || mime === 'image/jpg') return 'image/jpeg';
  if (mime === 'image/webp') return 'image/webp';
  return 'image/png';
}

function getExtension(mime: 'image/png' | 'image/jpeg' | 'image/webp'): string {
  if (mime === 'image/jpeg') return 'jpg';
  if (mime === 'image/webp') return 'webp';
  return 'png';
}

function uniqueFilename(base: string, ext: string, used: Set<string>): string {
  let candidate = `${base}-watermarked.${ext}`;
  let counter = 2;
  while (used.has(candidate.toLowerCase())) {
    candidate = `${base}-watermarked-${counter}.${ext}`;
    counter += 1;
  }
  used.add(candidate.toLowerCase());
  return candidate;
}

function getAnchorCenter(
  position: Exclude<WatermarkPosition, 'tile'>,
  canvasW: number,
  canvasH: number,
  markW: number,
  markH: number,
  marginPx: number
): { cx: number; cy: number } {
  let cx = canvasW / 2;
  let cy = canvasH / 2;

  if (position.endsWith('left')) {
    cx = marginPx + markW / 2;
  } else if (position.endsWith('right')) {
    cx = canvasW - marginPx - markW / 2;
  }

  if (position.startsWith('top')) {
    cy = marginPx + markH / 2;
  } else if (position.startsWith('bottom')) {
    cy = canvasH - marginPx - markH / 2;
  }

  return { cx, cy };
}

function getWatermarkMetrics(
  ctx: CanvasRenderingContext2D,
  settings: WatermarkSettings,
  canvasW: number,
  canvasH: number
): { drawW: number; drawH: number; fontSize: number; text: string } | null {
  const minDim = Math.max(1, Math.min(canvasW, canvasH));

  if (settings.mode === 'logo') {
    const logo = settings.logoImage;
    if (!logo || logo.naturalWidth < 1 || logo.naturalHeight < 1) return null;
    const targetW = Math.max(12, minDim * (settings.sizePercent / 100));
    const aspect = logo.naturalHeight / logo.naturalWidth;
    const drawW = targetW;
    const drawH = Math.max(1, targetW * aspect);
    return { drawW, drawH, fontSize: 0, text: '' };
  }

  const trimmed = settings.text.trim();
  if (!trimmed) return null;

  const fontSize = Math.max(10, Math.round(minDim * (settings.sizePercent / 220)));
  ctx.font = `600 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  const metrics = ctx.measureText(trimmed);
  const drawW = Math.max(1, metrics.width);
  const drawH = Math.max(1, fontSize * 1.2);
  return { drawW, drawH, fontSize, text: trimmed };
}

function drawSingleMark(
  ctx: CanvasRenderingContext2D,
  settings: WatermarkSettings,
  cx: number,
  cy: number,
  drawW: number,
  drawH: number,
  fontSize: number,
  text: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  if (settings.rotationDeg !== 0) {
    ctx.rotate((settings.rotationDeg * Math.PI) / 180);
  }
  ctx.globalAlpha = Math.max(0.05, Math.min(1, settings.opacity));

  if (settings.mode === 'logo' && settings.logoImage) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(settings.logoImage, -drawW / 2, -drawH / 2, drawW, drawH);
  } else if (text) {
    ctx.font = `600 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const isLight = isLightColor(settings.color);
    ctx.shadowColor = isLight ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.4)';
    ctx.shadowBlur = Math.max(2, Math.round(fontSize * 0.14));
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = Math.max(1, Math.round(fontSize * 0.04));
    ctx.fillStyle = settings.color;
    ctx.fillText(text, 0, 0);
  }

  ctx.restore();
}

function isLightColor(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6 && clean.length !== 3) return true;
  const full =
    clean.length === 3
      ? `${clean[0]}${clean[0]}${clean[1]}${clean[1]}${clean[2]}${clean[2]}`
      : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return true;
  return (r * 299 + g * 587 + b * 114) / 1000 >= 140;
}

export function renderWatermarkedCanvas(
  targetCanvas: HTMLCanvasElement,
  baseImage: HTMLImageElement,
  settings: WatermarkSettings,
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
  ctx.drawImage(baseImage, 0, 0, safeW, safeH);

  const metrics = getWatermarkMetrics(ctx, settings, safeW, safeH);
  if (!metrics) return;

  const { drawW, drawH, fontSize, text } = metrics;
  const marginPx = Math.min(safeW, safeH) * (settings.marginPercent / 100);

  if (settings.position === 'tile') {
    const gapX = Math.max(drawW * 0.55, Math.min(safeW, safeH) * 0.08);
    const gapY = Math.max(drawH * 1.4, Math.min(safeW, safeH) * 0.1);
    const stepX = drawW + gapX;
    const stepY = drawH + gapY;

    let rowIndex = 0;
    for (let y = -drawH; y <= safeH + drawH; y += stepY) {
      const offsetX = rowIndex % 2 === 1 ? stepX / 2 : 0;
      for (let x = -drawW - offsetX; x <= safeW + drawW; x += stepX) {
        drawSingleMark(ctx, settings, x, y, drawW, drawH, fontSize, text);
      }
      rowIndex += 1;
    }
    return;
  }

  const rad = Math.abs((settings.rotationDeg * Math.PI) / 180);
  const boundW = Math.abs(drawW * Math.cos(rad)) + Math.abs(drawH * Math.sin(rad));
  const boundH = Math.abs(drawW * Math.sin(rad)) + Math.abs(drawH * Math.cos(rad));
  const { cx, cy } = getAnchorCenter(settings.position, safeW, safeH, boundW, boundH, marginPx);
  drawSingleMark(ctx, settings, cx, cy, drawW, drawH, fontSize, text);
}

export async function applyWatermarkBatch(
  files: File[],
  settings: WatermarkSettings,
  onProgress?: (progress: number, message: string) => void,
  options?: { signal?: AbortSignal }
): Promise<WatermarkBatchResult> {
  if (files.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Please select at least one image.');
  }

  const { signal } = options ?? {};
  const usedNames = new Set<string>();
  const items: WatermarkedItemResult[] = [];
  const total = files.length;

  for (let i = 0; i < total; i += 1) {
    throwIfAborted(signal);
    const file = files[i];
    const basePct = Math.round((i / total) * 86);
    onProgress?.(basePct, `Watermarking ${i + 1} of ${total}: ${file.name}…`);

    const { img, cleanup } = await decodeImageFile(file);
    const canvas = document.createElement('canvas');
    try {
      throwIfAborted(signal);
      const width = img.naturalWidth;
      const height = img.naturalHeight;
      if (width < 1 || height < 1) {
        throw new ToolkitError('INVALID_FILE', `Could not read dimensions for "${file.name}".`);
      }

      const mime = resolveMimeType(file, settings.format);
      renderWatermarkedCanvas(canvas, img, settings, width, height, {
        flattenWhite: mime === 'image/jpeg',
      });

      let blob: Blob;
      let usedQuality: number | undefined;
      let targetMet: boolean | undefined;

      if (
        (mime === 'image/jpeg' || mime === 'image/webp') &&
        typeof settings.targetSizeBytes === 'number' &&
        settings.targetSizeBytes > 0
      ) {
        const targetResult = await encodeCanvasToTargetSize(canvas, {
          targetBytes: settings.targetSizeBytes,
          format: mime,
          filename: file.name,
          signal,
        });
        blob = targetResult.blob;
        usedQuality = targetResult.quality;
        targetMet = targetResult.targetMet;
      } else {
        blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (b) => {
              if (b) {
                resolve(b);
              } else {
                reject(
                  new ToolkitError(
                    'UNSUPPORTED_FORMAT',
                    `Could not encode "${file.name}" in the selected format.`
                  )
                );
              }
            },
            mime,
            mime === 'image/png' ? undefined : settings.quality
          );
        });
        usedQuality = mime === 'image/png' ? undefined : settings.quality;
      }

      throwIfAborted(signal);
      const outName = uniqueFilename(
        getBaseName(file.name, { sanitize: true, fallback: 'image' }),
        getExtension(mime),
        usedNames
      );
      items.push({
        name: outName,
        originalName: file.name,
        blob,
        width,
        height,
        originalSize: file.size,
        usedQuality,
        targetMet,
      });
    } finally {
      canvas.width = 0;
      canvas.height = 0;
      cleanup();
    }
  }

  throwIfAborted(signal);
  let zipBlob: Blob | null = null;
  if (items.length >= 2) {
    const entries: ZipEntry[] = items.map((item) => ({
      name: item.name,
      blob: item.blob,
    }));
    zipBlob = await createZipBlob(entries, onProgress);
  }

  throwIfAborted(signal);
  onProgress?.(
    100,
    items.length === 1
      ? `Watermarked ${items[0].name}`
      : `Watermarked ${items.length} images and created ZIP`
  );

  return {
    items,
    zipBlob,
    zipName: 'watermarked-images.zip',
  };
}
