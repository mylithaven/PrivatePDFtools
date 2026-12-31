import { ToolkitError } from '../lib/errors';
import {
  clampFilenameBase,
  getBaseName,
  MAX_OUTPUT_FILENAME_BASE_LENGTH,
} from '../lib/fileNames';
import { A4_MM, MM_TO_PT } from './idCardMergerService';
import { loadPdfLib } from './pdfService';
import { createZipBlob, type ZipEntry } from './zipService';

export type SplitDirection = 'vertical' | 'horizontal';
export type SplitMode = 'parts' | 'size';
export type TileImageFormat = 'png' | 'jpeg';
export type SplitOutputFormat = 'zip' | 'pdf';
export type PdfOrientationMode = 'auto' | 'portrait' | 'landscape';

export const MIN_SPLIT_PARTS = 2;
export const MAX_SPLIT_PARTS = 50;
export const MIN_TILE_SIZE_PX = 50;

export interface TileRect {
  index: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SplitCalculationOptions {
  direction: SplitDirection;
  mode: SplitMode;
  parts: number;
  tileSizePx: number;
}

export interface SplitCalculationResult {
  tiles: TileRect[];
  warning: string | null;
}

export interface ScreenshotSplitExportOptions extends SplitCalculationOptions {
  imageFormat: TileImageFormat;
  outputFormat: SplitOutputFormat;
  pdfOrientation: PdfOrientationMode;
  pdfMarginMm: number;
}

export interface ScreenshotTileOutput {
  index: number;
  name: string;
  blob: Blob;
  width: number;
  height: number;
}

export interface ScreenshotSplitResult {
  blob: Blob;
  name: string;
  tileCount: number;
  format: SplitOutputFormat;
  tiles?: ScreenshotTileOutput[];
}

export function sanitizeBaseName(fileName: string): string {
  const raw = getBaseName(fileName || 'screenshot', { sanitize: true, fallback: 'screenshot' });
  const cleaned = raw.replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-+|-+$/g, '');
  const clamped = clampFilenameBase(cleaned, MAX_OUTPUT_FILENAME_BASE_LENGTH).replace(/-+$/, '');
  return clamped || 'screenshot';
}

export function buildTileFileName(
  baseName: string,
  index: number,
  total: number,
  format: TileImageFormat
): string {
  const pad = Math.max(2, String(total).length);
  const ext = format === 'jpeg' ? 'jpg' : 'png';
  return `${sanitizeBaseName(baseName)}-part-${String(index + 1).padStart(pad, '0')}.${ext}`;
}

export function detectSplitDirection(width: number, height: number): SplitDirection {
  return width > height * 1.15 ? 'horizontal' : 'vertical';
}

export function suggestDefaultParts(
  width: number,
  height: number,
  direction: SplitDirection
): number {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const primary = direction === 'vertical' ? safeH : safeW;
  const secondary = direction === 'vertical' ? safeW : safeH;
  const estimated = Math.ceil(primary / (secondary * 1.25));
  return Math.max(MIN_SPLIT_PARTS, Math.min(20, estimated));
}

export function suggestDefaultTileSizePx(
  width: number,
  height: number,
  direction: SplitDirection
): number {
  const safeW = Math.max(MIN_TILE_SIZE_PX, width);
  const safeH = Math.max(MIN_TILE_SIZE_PX, height);
  if (direction === 'vertical') {
    // Default roughly to an A4 portrait height ratio based on image width
    return Math.min(safeH, Math.max(MIN_TILE_SIZE_PX, Math.round(safeW * (297 / 210))));
  }
  // For horizontal wide strips, default to square-ish / landscape ratio
  return Math.min(safeW, Math.max(MIN_TILE_SIZE_PX, Math.round(safeH * 1.2)));
}

/**
 * Pure tile-slicing calculator.
 * - `parts` mode splits the primary axis into N equal contiguous tiles covering 100% of the image.
 * - `size` mode slices by `tileSizePx` pixels (last tile receives any remainder), capped at 50 tiles.
 */
export function computeSplitTiles(
  imgWidth: number,
  imgHeight: number,
  options: SplitCalculationOptions
): SplitCalculationResult {
  const w = Math.max(1, Math.round(imgWidth));
  const h = Math.max(1, Math.round(imgHeight));
  const isVertical = options.direction === 'vertical';
  const primary = isVertical ? h : w;

  let boundaries: number[] = [];
  let warning: string | null = null;

  if (options.mode === 'parts') {
    const requestedParts = Math.round(options.parts);
    const clampedParts = Math.max(
      MIN_SPLIT_PARTS,
      Math.min(MAX_SPLIT_PARTS, Math.min(primary, Number.isFinite(requestedParts) ? requestedParts : 2))
    );
    if (requestedParts > MAX_SPLIT_PARTS) {
      warning = `Limited to ${MAX_SPLIT_PARTS} tiles for browser memory safety.`;
    }
    boundaries = [0];
    for (let i = 1; i <= clampedParts; i += 1) {
      boundaries.push(Math.round((i * primary) / clampedParts));
    }
  } else {
    const rawSize = Number.isFinite(options.tileSizePx) ? Math.round(options.tileSizePx) : primary;
    const minEffective = Math.max(MIN_TILE_SIZE_PX, Math.ceil(primary / MAX_SPLIT_PARTS));
    const requestedSize = Math.max(MIN_TILE_SIZE_PX, Math.min(primary, rawSize));
    let effectiveSize = requestedSize;

    if (Math.ceil(primary / requestedSize) > MAX_SPLIT_PARTS) {
      effectiveSize = minEffective;
      warning = `Tile ${isVertical ? 'height' : 'width'} adjusted to ${effectiveSize} px to stay within ${MAX_SPLIT_PARTS} tiles.`;
    }

    boundaries = [0];
    let pos = effectiveSize;
    while (pos < primary) {
      boundaries.push(pos);
      pos += effectiveSize;
    }
    boundaries.push(primary);
  }

  const tiles: TileRect[] = [];
  for (let i = 0; i < boundaries.length - 1; i += 1) {
    const start = boundaries[i];
    const end = boundaries[i + 1];
    if (end <= start) continue;

    if (isVertical) {
      tiles.push({
        index: tiles.length,
        x: 0,
        y: start,
        width: w,
        height: end - start,
      });
    } else {
      tiles.push({
        index: tiles.length,
        x: start,
        y: 0,
        width: end - start,
        height: h,
      });
    }
  }

  return { tiles, warning };
}

async function renderTileToBlob(
  source: HTMLImageElement,
  tile: TileRect,
  format: TileImageFormat
): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, tile.width);
  canvas.height = Math.max(1, tile.height);
  try {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new ToolkitError('UNKNOWN', 'Canvas 2D context is unavailable in this browser.');
    }

    if (format === 'jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      source,
      tile.x,
      tile.y,
      tile.width,
      tile.height,
      0,
      0,
      tile.width,
      tile.height
    );

    const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
    const quality = format === 'jpeg' ? 0.92 : undefined;

    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new ToolkitError('UNKNOWN', 'Failed to encode tile image.'));
            return;
          }
          resolve(blob);
        },
        mimeType,
        quality
      );
    });
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

export function loadImageFromFile(file: File): Promise<{
  image: HTMLImageElement;
  objectUrl: string;
  width: number;
  height: number;
}> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({
        image: img,
        objectUrl,
        width: img.naturalWidth,
        height: img.naturalHeight,
      });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new ToolkitError('INVALID_FILE', 'Could not read this image file. Try a PNG, JPG, or WebP image.'));
    };
    img.src = objectUrl;
  });
}

export async function exportSplitScreenshot(
  source: HTMLImageElement,
  fileName: string,
  tiles: TileRect[],
  options: ScreenshotSplitExportOptions,
  onProgress?: (progress: number, message: string) => void,
  signal?: AbortSignal
): Promise<ScreenshotSplitResult> {
  if (tiles.length === 0) {
    throw new ToolkitError('UNKNOWN', 'No tiles to export.');
  }
  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }

  const base = sanitizeBaseName(fileName);

  if (options.outputFormat === 'zip') {
    const entries: ZipEntry[] = [];
    const tileOutputs: ScreenshotTileOutput[] = [];
    for (let i = 0; i < tiles.length; i += 1) {
      if (signal?.aborted) {
        throw new DOMException('Aborted', 'AbortError');
      }
      const tile = tiles[i];
      const pct = Math.round(((i + 1) / tiles.length) * 85);
      onProgress?.(pct, `Rendering tile ${i + 1} of ${tiles.length}…`);
      const blob = await renderTileToBlob(source, tile, options.imageFormat);
      const name = buildTileFileName(base, i, tiles.length, options.imageFormat);
      entries.push({ name, blob });
      tileOutputs.push({ index: tile.index, name, blob, width: tile.width, height: tile.height });
    }

    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }
    if (tileOutputs.length === 1) {
      onProgress?.(100, `Exported ${tileOutputs[0].name}`);
      return {
        blob: tileOutputs[0].blob,
        name: tileOutputs[0].name,
        tileCount: 1,
        format: 'zip',
        tiles: tileOutputs,
      };
    }

    const zipBlob = await createZipBlob(entries, onProgress);
    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }
    onProgress?.(100, `Packaged ${tiles.length} tiles into ZIP`);
    return {
      blob: zipBlob,
      name: `${base}-tiles.zip`,
      tileCount: tiles.length,
      format: 'zip',
      tiles: tileOutputs,
    };
  }

  // Multi-page A4 PDF using pdf-lib only
  onProgress?.(10, 'Preparing multi-page A4 PDF…');
  const { PDFDocument } = await loadPdfLib();
  const pdfDoc = await PDFDocument.create();
  const marginPt = Math.max(0, Math.min(25, options.pdfMarginMm)) * MM_TO_PT;

  for (let i = 0; i < tiles.length; i += 1) {
    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }
    const tile = tiles[i];
    const pct = 10 + Math.round(((i + 1) / tiles.length) * 80);
    onProgress?.(pct, `Adding page ${i + 1} of ${tiles.length}…`);

    const blob = await renderTileToBlob(source, tile, options.imageFormat);
    const bytes = new Uint8Array(await blob.arrayBuffer());
    const embedded =
      options.imageFormat === 'jpeg'
        ? await pdfDoc.embedJpg(bytes)
        : await pdfDoc.embedPng(bytes);

    const isLandscape =
      options.pdfOrientation === 'landscape' ||
      (options.pdfOrientation === 'auto' && tile.width > tile.height);

    const pageWidthPt = (isLandscape ? A4_MM.height : A4_MM.width) * MM_TO_PT;
    const pageHeightPt = (isLandscape ? A4_MM.width : A4_MM.height) * MM_TO_PT;

    const availW = Math.max(10, pageWidthPt - marginPt * 2);
    const availH = Math.max(10, pageHeightPt - marginPt * 2);
    const scale = Math.min(availW / tile.width, availH / tile.height);
    const drawW = tile.width * scale;
    const drawH = tile.height * scale;

    const x = (pageWidthPt - drawW) / 2;
    // Align top for vertical scrolling strips so content starts neatly at the top margin
    const y =
      options.direction === 'vertical'
        ? pageHeightPt - marginPt - drawH
        : (pageHeightPt - drawH) / 2;

    const page = pdfDoc.addPage([pageWidthPt, pageHeightPt]);
    page.drawImage(embedded, { x, y, width: drawW, height: drawH });
  }

  onProgress?.(94, 'Saving PDF document…');
  const pdfBytes = await pdfDoc.save();
  const pdfBuffer = new ArrayBuffer(pdfBytes.byteLength);
  new Uint8Array(pdfBuffer).set(pdfBytes);
  const pdfBlob = new Blob([pdfBuffer], { type: 'application/pdf' });

  onProgress?.(100, `Created ${tiles.length}-page A4 PDF`);
  return {
    blob: pdfBlob,
    name: `${base}-tiles-a4.pdf`,
    tileCount: tiles.length,
    format: 'pdf',
  };
}
