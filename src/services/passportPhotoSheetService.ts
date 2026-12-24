import { ToolkitError } from '../lib/errors';
import { getBaseName } from '../lib/fileNames';
import { loadPdfLib } from './pdfService';

export const PASSPORT_DPI = 300;
export const MM_TO_PT = 72 / 25.4;
export const MM_TO_PX_300DPI = PASSPORT_DPI / 25.4;

export type PassportSizePresetId = '35x45mm' | '2x2in' | '35x35mm' | '25x35mm' | 'custom';
export type PassportSheetId = '4x6in' | 'a4';
export type PassportCopyCount = 6 | 8 | 12;
export type PassportOutputFormat = 'pdf' | 'png';

export interface PassportSizePreset {
  id: Exclude<PassportSizePresetId, 'custom'>;
  label: string;
  hint: string;
  widthMm: number;
  heightMm: number;
}

export const PASSPORT_SIZE_PRESETS: readonly PassportSizePreset[] = [
  { id: '35x45mm', label: '35 × 45 mm', hint: 'India / EU / UK', widthMm: 35, heightMm: 45 },
  { id: '2x2in', label: '2 × 2 inch', hint: 'US / Visa / OCI (50.8 mm)', widthMm: 50.8, heightMm: 50.8 },
  { id: '35x35mm', label: '35 × 35 mm', hint: 'Square ID / Forms', widthMm: 35, heightMm: 35 },
  { id: '25x35mm', label: '25 × 35 mm', hint: 'Stamp size', widthMm: 25, heightMm: 35 },
] as const;

export const PASSPORT_SHEET_SIZES: Record<
  PassportSheetId,
  { label: string; widthMm: number; heightMm: number; hint: string }
> = {
  '4x6in': { label: '4 × 6 inch', widthMm: 101.6, heightMm: 152.4, hint: 'Standard photo print' },
  a4: { label: 'A4', widthMm: 210, heightMm: 297, hint: 'Office / home printer' },
};

export const PASSPORT_COPY_COUNTS: readonly PassportCopyCount[] = [6, 8, 12] as const;

export interface PassportCropState {
  /** Zoom multiplier >= 1. 1 fits the image completely over the frame. */
  zoom: number;
  /** Pan offset in [-1, 1] relative to available horizontal crop slack. */
  offsetX: number;
  /** Pan offset in [-1, 1] relative to available vertical crop slack. */
  offsetY: number;
}

export interface PassportSheetOptions {
  photoWidthMm: number;
  photoHeightMm: number;
  sheetId: PassportSheetId;
  copies: PassportCopyCount;
  cutGuides: boolean;
  format: PassportOutputFormat;
  crop: PassportCropState;
}

export interface SourceCropRectPx {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

export interface TilePlacementMm {
  xMm: number;
  yMm: number;
  widthMm: number;
  heightMm: number;
}

export interface PassportSheetLayout {
  sheetWidthMm: number;
  sheetHeightMm: number;
  orientation: 'portrait' | 'landscape';
  photoWidthMm: number;
  photoHeightMm: number;
  cols: number;
  rows: number;
  gapXmm: number;
  gapYmm: number;
  marginXmm: number;
  marginYmm: number;
  requestedCopies: number;
  placedCopies: number;
  maxFitCopies: number;
  fitsAtActualSize: boolean;
  tiles: TilePlacementMm[];
  warning: string | null;
}

export interface PassportSheetResult {
  blob: Blob;
  name: string;
  format: PassportOutputFormat;
  widthPx: number;
  heightPx: number;
  sheetWidthMm: number;
  sheetHeightMm: number;
  placedCopies: number;
  fitsAtActualSize: boolean;
}

export function clampCustomPhotoDimensionMm(value: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(10, Math.min(100, Math.round(value * 10) / 10));
}

export function resolvePassportPhotoSizeMm(
  presetId: PassportSizePresetId,
  customWidthMm: number,
  customHeightMm: number
): { widthMm: number; heightMm: number } {
  if (presetId === 'custom') {
    return {
      widthMm: clampCustomPhotoDimensionMm(customWidthMm, 35),
      heightMm: clampCustomPhotoDimensionMm(customHeightMm, 45),
    };
  }
  const found = PASSPORT_SIZE_PRESETS.find((preset) => preset.id === presetId) ?? PASSPORT_SIZE_PRESETS[0];
  return { widthMm: found.widthMm, heightMm: found.heightMm };
}

/**
 * Computes the source image crop rectangle (in source pixels) that covers the target frame
 * with exact aspect ratio, zoom >= 1, and clamped pan offsets in [-1, 1].
 */
export function computeCoverCropRectPx(
  imgW: number,
  imgH: number,
  frameWidthMm: number,
  frameHeightMm: number,
  crop: PassportCropState
): SourceCropRectPx {
  const safeImgW = Math.max(1, imgW);
  const safeImgH = Math.max(1, imgH);
  const frameAspect = Math.max(0.1, frameWidthMm) / Math.max(0.1, frameHeightMm);
  const imgAspect = safeImgW / safeImgH;

  let baseW: number;
  let baseH: number;
  if (imgAspect > frameAspect) {
    baseH = safeImgH;
    baseW = safeImgH * frameAspect;
  } else {
    baseW = safeImgW;
    baseH = safeImgW / frameAspect;
  }

  const zoom = Math.max(1, Math.min(4, crop.zoom));
  const sw = baseW / zoom;
  const sh = baseH / zoom;

  const slackX = Math.max(0, safeImgW - sw);
  const slackY = Math.max(0, safeImgH - sh);
  const nx = Math.max(-1, Math.min(1, crop.offsetX));
  const ny = Math.max(-1, Math.min(1, crop.offsetY));

  const sx = slackX * (0.5 - nx * 0.5);
  const sy = slackY * (0.5 - ny * 0.5);

  return { sx, sy, sw, sh };
}

interface CandidateGrid {
  orientation: 'portrait' | 'landscape';
  sheetW: number;
  sheetH: number;
  cols: number;
  rows: number;
  gapX: number;
  gapY: number;
  marginX: number;
  marginY: number;
  score: number;
}

function maxFitForOrientation(
  sheetW: number,
  sheetH: number,
  photoW: number,
  photoH: number
): number {
  const cols = Math.floor((sheetW + 1e-6) / photoW);
  const rows = Math.floor((sheetH + 1e-6) / photoH);
  return Math.max(0, cols * rows);
}

/**
 * Computes the optimal portrait/landscape grid on a 4×6 inch or A4 sheet so every photo
 * is printed at true millimetre dimensions. If the requested copy count exceeds what can
 * physically fit at true size, it places the maximum that fit and returns a clear warning.
 */
export function computePassportSheetLayout(
  sheetId: PassportSheetId,
  photoWidthMm: number,
  photoHeightMm: number,
  requestedCopies: PassportCopyCount,
  options?: { preferredGapMm?: number }
): PassportSheetLayout {
  const photoW = clampCustomPhotoDimensionMm(photoWidthMm, 35);
  const photoH = clampCustomPhotoDimensionMm(photoHeightMm, 45);
  const sheet = PASSPORT_SHEET_SIZES[sheetId];
  const preferredGap = Math.max(0, options?.preferredGapMm ?? 4);

  const orientations: Array<{ orientation: 'portrait' | 'landscape'; w: number; h: number }> = [
    { orientation: 'portrait', w: sheet.widthMm, h: sheet.heightMm },
    { orientation: 'landscape', w: sheet.heightMm, h: sheet.widthMm },
  ];

  const maxFitPortrait = maxFitForOrientation(sheet.widthMm, sheet.heightMm, photoW, photoH);
  const maxFitLandscape = maxFitForOrientation(sheet.heightMm, sheet.widthMm, photoW, photoH);
  const maxFitCopies = Math.max(maxFitPortrait, maxFitLandscape);

  const targetCopies = maxFitCopies >= requestedCopies ? requestedCopies : Math.max(1, maxFitCopies);
  const candidates: CandidateGrid[] = [];

  for (const orient of orientations) {
    const maxCols = Math.floor((orient.w + 1e-6) / photoW);
    const maxRows = Math.floor((orient.h + 1e-6) / photoH);
    if (maxCols < 1 || maxRows < 1) continue;

    for (let cols = 1; cols <= maxCols; cols += 1) {
      const rowsNeeded = Math.ceil(targetCopies / cols);
      if (rowsNeeded < 1 || rowsNeeded > maxRows) continue;

      const leftoverW = Math.max(0, orient.w - cols * photoW);
      const leftoverH = Math.max(0, orient.h - rowsNeeded * photoH);

      // Prefer a tidy preferredGap and balanced margins; fall back to smaller gaps when tight
      const gapX = cols > 1 ? Math.min(preferredGap, leftoverW / (cols + 1)) : 0;
      const gapY = rowsNeeded > 1 ? Math.min(preferredGap, leftoverH / (rowsNeeded + 1)) : 0;
      const totalW = cols * photoW + (cols - 1) * gapX;
      const totalH = rowsNeeded * photoH + (rowsNeeded - 1) * gapY;
      const marginX = Math.max(0, (orient.w - totalW) / 2);
      const marginY = Math.max(0, (orient.h - totalH) / 2);

      // Prefer layouts with zero wasted slots, comfortable margins, and balanced proportions
      const emptySlots = cols * rowsNeeded - targetCopies;
      const minMargin = Math.min(marginX, marginY);
      const minGap = Math.min(cols > 1 ? gapX : preferredGap, rowsNeeded > 1 ? gapY : preferredGap);
      const score =
        minMargin * 2.2 +
        minGap * 3.0 -
        emptySlots * 4 -
        Math.abs(marginX - marginY) * 0.25 +
        (orient.orientation === 'portrait' ? 0.5 : 0);

      candidates.push({
        orientation: orient.orientation,
        sheetW: orient.w,
        sheetH: orient.h,
        cols,
        rows: rowsNeeded,
        gapX,
        gapY,
        marginX,
        marginY,
        score,
      });
    }
  }

  if (candidates.length === 0) {
    // Extremely large custom size fallback: place 1 copy centered on portrait sheet
    const marginX = Math.max(0, (sheet.widthMm - photoW) / 2);
    const marginY = Math.max(0, (sheet.heightMm - photoH) / 2);
    return {
      sheetWidthMm: sheet.widthMm,
      sheetHeightMm: sheet.heightMm,
      orientation: 'portrait',
      photoWidthMm: photoW,
      photoHeightMm: photoH,
      cols: 1,
      rows: 1,
      gapXmm: 0,
      gapYmm: 0,
      marginXmm: marginX,
      marginYmm: marginY,
      requestedCopies,
      placedCopies: 1,
      maxFitCopies: 0,
      fitsAtActualSize: false,
      tiles: [{ xMm: marginX, yMm: marginY, widthMm: photoW, heightMm: photoH }],
      warning: `The selected photo size (${photoW} × ${photoH} mm) is larger than a ${sheet.label} sheet.`,
    };
  }

  candidates.sort((a, b) => b.score - a.score);
  const best = candidates[0];

  const tiles: TilePlacementMm[] = [];
  for (let i = 0; i < targetCopies; i += 1) {
    const col = i % best.cols;
    const row = Math.floor(i / best.cols);
    tiles.push({
      xMm: best.marginX + col * (photoW + best.gapX),
      yMm: best.marginY + row * (photoH + best.gapY),
      widthMm: photoW,
      heightMm: photoH,
    });
  }

  const fitsAtActualSize = maxFitCopies >= requestedCopies;
  const warning = fitsAtActualSize
    ? null
    : `At true ${photoW} × ${photoH} mm size, a ${sheet.label} sheet fits up to ${maxFitCopies} copies (requested ${requestedCopies}). Switch to A4 or fewer copies to print all ${requestedCopies}.`;

  return {
    sheetWidthMm: best.sheetW,
    sheetHeightMm: best.sheetH,
    orientation: best.orientation,
    photoWidthMm: photoW,
    photoHeightMm: photoH,
    cols: best.cols,
    rows: best.rows,
    gapXmm: best.gapX,
    gapYmm: best.gapY,
    marginXmm: best.marginX,
    marginYmm: best.marginY,
    requestedCopies,
    placedCopies: tiles.length,
    maxFitCopies,
    fitsAtActualSize,
    tiles,
    warning,
  };
}

function drawCutGuides(
  ctx: CanvasRenderingContext2D,
  tile: TilePlacementMm,
  mmToPx: number,
  sheetWpx: number,
  sheetHpx: number
): void {
  const x = tile.xMm * mmToPx;
  const y = tile.yMm * mmToPx;
  const w = tile.widthMm * mmToPx;
  const h = tile.heightMm * mmToPx;

  ctx.save();
  // Subtle hairline dashed rectangle directly along the trim edge
  ctx.strokeStyle = 'rgba(100, 116, 139, 0.72)';
  ctx.lineWidth = Math.max(0.75, 0.2 * mmToPx);
  ctx.setLineDash([Math.max(3, 1.5 * mmToPx), Math.max(2, 1.2 * mmToPx)]);
  ctx.strokeRect(x, y, w, h);
  ctx.setLineDash([]);

  // Short corner tick marks outside the photo edge when margin/gap room exists
  const tickLen = Math.max(3, 2.2 * mmToPx);
  const offset = Math.max(0.5, 0.4 * mmToPx);
  ctx.strokeStyle = 'rgba(71, 85, 105, 0.85)';
  ctx.lineWidth = Math.max(0.8, 0.22 * mmToPx);
  ctx.beginPath();

  // Top-left
  if (x - offset >= 0) {
    ctx.moveTo(Math.max(0, x - offset - tickLen), y);
    ctx.lineTo(x - offset, y);
  }
  if (y - offset >= 0) {
    ctx.moveTo(x, Math.max(0, y - offset - tickLen));
    ctx.lineTo(x, y - offset);
  }
  // Top-right
  if (x + w + offset <= sheetWpx) {
    ctx.moveTo(x + w + offset, y);
    ctx.lineTo(Math.min(sheetWpx, x + w + offset + tickLen), y);
  }
  if (y - offset >= 0) {
    ctx.moveTo(x + w, Math.max(0, y - offset - tickLen));
    ctx.lineTo(x + w, y - offset);
  }
  // Bottom-left
  if (x - offset >= 0) {
    ctx.moveTo(Math.max(0, x - offset - tickLen), y + h);
    ctx.lineTo(x - offset, y + h);
  }
  if (y + h + offset <= sheetHpx) {
    ctx.moveTo(x, y + h + offset);
    ctx.lineTo(x, Math.min(sheetHpx, y + h + offset + tickLen));
  }
  // Bottom-right
  if (x + w + offset <= sheetWpx) {
    ctx.moveTo(x + w + offset, y + h);
    ctx.lineTo(Math.min(sheetWpx, x + w + offset + tickLen), y + h);
  }
  if (y + h + offset <= sheetHpx) {
    ctx.moveTo(x + w, y + h + offset);
    ctx.lineTo(x + w, Math.min(sheetHpx, y + h + offset + tickLen));
  }
  ctx.stroke();
  ctx.restore();
}

export function renderPassportSheetCanvas(
  canvas: HTMLCanvasElement,
  sourceImage: HTMLImageElement,
  options: PassportSheetOptions,
  dpi: number = PASSPORT_DPI
): PassportSheetLayout {
  const layout = computePassportSheetLayout(
    options.sheetId,
    options.photoWidthMm,
    options.photoHeightMm,
    options.copies
  );

  const mmToPx = dpi / 25.4;
  const widthPx = Math.max(1, Math.round(layout.sheetWidthMm * mmToPx));
  const heightPx = Math.max(1, Math.round(layout.sheetHeightMm * mmToPx));

  if (canvas.width !== widthPx) canvas.width = widthPx;
  if (canvas.height !== heightPx) canvas.height = heightPx;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new ToolkitError('UNKNOWN', 'Could not initialize canvas rendering context.');
  }

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, widthPx, heightPx);

  const cropRect = computeCoverCropRectPx(
    sourceImage.naturalWidth,
    sourceImage.naturalHeight,
    layout.photoWidthMm,
    layout.photoHeightMm,
    options.crop
  );

  // Render one cropped tile canvas once so every copy on the sheet is crisp and fast
  const tileWpx = Math.max(1, Math.round(layout.photoWidthMm * mmToPx));
  const tileHpx = Math.max(1, Math.round(layout.photoHeightMm * mmToPx));
  const tileCanvas = document.createElement('canvas');
  tileCanvas.width = tileWpx;
  tileCanvas.height = tileHpx;
  const tileCtx = tileCanvas.getContext('2d');

  if (tileCtx) {
    tileCtx.fillStyle = '#ffffff';
    tileCtx.fillRect(0, 0, tileWpx, tileHpx);
    tileCtx.imageSmoothingEnabled = true;
    tileCtx.imageSmoothingQuality = 'high';
    tileCtx.drawImage(
      sourceImage,
      cropRect.sx,
      cropRect.sy,
      cropRect.sw,
      cropRect.sh,
      0,
      0,
      tileWpx,
      tileHpx
    );
  }

  try {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    for (const tile of layout.tiles) {
      const dx = tile.xMm * mmToPx;
      const dy = tile.yMm * mmToPx;
      const dw = tile.widthMm * mmToPx;
      const dh = tile.heightMm * mmToPx;
      if (tileCtx) {
        ctx.drawImage(tileCanvas, dx, dy, dw, dh);
      } else {
        ctx.drawImage(sourceImage, cropRect.sx, cropRect.sy, cropRect.sw, cropRect.sh, dx, dy, dw, dh);
      }

      if (options.cutGuides) {
        drawCutGuides(ctx, tile, mmToPx, widthPx, heightPx);
      }
    }
  } finally {
    tileCanvas.width = 0;
    tileCanvas.height = 0;
  }

  return layout;
}

function canvasToBlob(canvas: HTMLCanvasElement, mime: 'image/png' | 'image/jpeg'): Promise<Blob> {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => {
      if (b) {
        resolve(b);
      } else {
        reject(new ToolkitError('UNKNOWN', 'Could not export the passport photo sheet image.'));
      }
    }, mime);
  });
}

export async function generatePassportPhotoSheet(
  file: File,
  sourceImage: HTMLImageElement,
  options: PassportSheetOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<PassportSheetResult> {
  const canvas = document.createElement('canvas');
  try {
    onProgress?.(20, 'Generating 300 DPI passport photo sheet…');
    const layout = renderPassportSheetCanvas(canvas, sourceImage, options, PASSPORT_DPI);
    const widthPx = canvas.width;
    const heightPx = canvas.height;

    const base = getBaseName(file.name, { sanitize: true, fallback: 'passport-photo' });
    const sheetSlug = options.sheetId === '4x6in' ? '4x6' : 'a4';
    const baseName = `${base}-${layout.placedCopies}x-${sheetSlug}-300dpi`;

    if (options.format === 'png') {
      onProgress?.(75, 'Encoding 300 DPI PNG…');
      const blob = await canvasToBlob(canvas, 'image/png');
      onProgress?.(100, 'Passport photo sheet PNG ready.');
      return {
        blob,
        name: `${baseName}.png`,
        format: 'png',
        widthPx,
        heightPx,
        sheetWidthMm: layout.sheetWidthMm,
        sheetHeightMm: layout.sheetHeightMm,
        placedCopies: layout.placedCopies,
        fitsAtActualSize: layout.fitsAtActualSize,
      };
    }

    onProgress?.(55, 'Encoding high-resolution sheet…');
    const pngBlob = await canvasToBlob(canvas, 'image/png');
    const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());

    onProgress?.(78, 'Building print-ready PDF with pdf-lib…');
    const { PDFDocument } = await loadPdfLib();
    const pdfDoc = await PDFDocument.create();
    const embedded = await pdfDoc.embedPng(pngBytes);

    const pageWidthPt = layout.sheetWidthMm * MM_TO_PT;
    const pageHeightPt = layout.sheetHeightMm * MM_TO_PT;
    const page = pdfDoc.addPage([pageWidthPt, pageHeightPt]);
    page.drawImage(embedded, {
      x: 0,
      y: 0,
      width: pageWidthPt,
      height: pageHeightPt,
    });

    const pdfBytes = await pdfDoc.save();
    const copy = new Uint8Array(pdfBytes.byteLength);
    copy.set(pdfBytes);
    const blob = new Blob([copy], { type: 'application/pdf' });

    onProgress?.(100, 'Passport photo sheet PDF ready.');
    return {
      blob,
      name: `${baseName}.pdf`,
      format: 'pdf',
      widthPx,
      heightPx,
      sheetWidthMm: layout.sheetWidthMm,
      sheetHeightMm: layout.sheetHeightMm,
      placedCopies: layout.placedCopies,
      fitsAtActualSize: layout.fitsAtActualSize,
    };
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}
