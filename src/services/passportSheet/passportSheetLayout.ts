import {
  PASSPORT_SHEET_SIZES,
  PASSPORT_SIZE_PRESETS,
  type PassportCopyCount,
  type PassportCropState,
  type PassportSheetId,
  type PassportSheetLayout,
  type PassportSizePresetId,
  type SourceCropRectPx,
  type TilePlacementMm,
} from './passportSheetTypes';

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
