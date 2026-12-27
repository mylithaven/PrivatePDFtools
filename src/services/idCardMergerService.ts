import { ToolkitError } from '../lib/errors';
import { getBaseName } from '../lib/fileNames';
import { loadPdfLib } from './pdfService';

export const A4_MM = { width: 210, height: 297 } as const;
export const ID_CARD_MM = { width: 85.6, height: 54 } as const;
export const MM_TO_PT = 72 / 25.4;
export const ID_SHEET_DPI = 300;
export const MM_TO_PX_300DPI = ID_SHEET_DPI / 25.4;

export type IdLayoutMode = 'stacked' | 'side-by-side';
export type IdSizingMode = 'fit' | 'actual';
export type IdOutputFormat = 'pdf' | 'png';

export interface IdCardMergerOptions {
  layout: IdLayoutMode;
  sizing: IdSizingMode;
  marginMm: number;
  gapMm: number;
  purposeText: string;
  showCardBorders: boolean;
  format: IdOutputFormat;
}

export interface RectMm {
  xMm: number;
  yMm: number;
  widthMm: number;
  heightMm: number;
}

export interface IdCardSlotLayout {
  label: 'Front' | 'Back';
  slot: RectMm;
  imageRect: RectMm | null;
}

export interface IdCardSheetLayout {
  pageWidthMm: number;
  pageHeightMm: number;
  orientation: 'portrait' | 'landscape';
  slots: [IdCardSlotLayout, IdCardSlotLayout];
  effectiveGapMm: number;
  effectiveMarginMm: number;
  warnings: string[];
}

export interface IdCardMergerResult {
  blob: Blob;
  name: string;
  format: IdOutputFormat;
  widthPx: number;
  heightPx: number;
  pageWidthMm: number;
  pageHeightMm: number;
}

/**
 * Contain-fits an image with pixel dimensions `imgW × imgH` inside a box (in mm),
 * preserving its exact aspect ratio so no text, numbers, or corners are cropped.
 */
export function fitImageRectMm(
  imgW: number,
  imgH: number,
  boxX: number,
  boxY: number,
  boxW: number,
  boxH: number
): RectMm {
  const safeImgW = Math.max(1, imgW);
  const safeImgH = Math.max(1, imgH);
  const safeBoxW = Math.max(0.1, boxW);
  const safeBoxH = Math.max(0.1, boxH);

  const scale = Math.min(safeBoxW / safeImgW, safeBoxH / safeImgH);
  const widthMm = safeImgW * scale;
  const heightMm = safeImgH * scale;
  return {
    xMm: boxX + (safeBoxW - widthMm) / 2,
    yMm: boxY + (safeBoxH - heightMm) / 2,
    widthMm,
    heightMm,
  };
}

/**
 * Computes exact millimetre placement for the front and back ID card slots on one A4 page.
 * Stacked layout uses A4 portrait (210 × 297 mm); side-by-side uses A4 landscape (297 × 210 mm)
 * so two actual-size 85.6 × 54 mm cards always fit with comfortable margins.
 */
export function computeIdCardSheetLayout(
  options: Pick<IdCardMergerOptions, 'layout' | 'sizing' | 'marginMm' | 'gapMm'>,
  frontSize: { width: number; height: number } | null,
  backSize: { width: number; height: number } | null
): IdCardSheetLayout {
  const isSideBySide = options.layout === 'side-by-side';
  const pageWidthMm = isSideBySide ? A4_MM.height : A4_MM.width;
  const pageHeightMm = isSideBySide ? A4_MM.width : A4_MM.height;
  const orientation = isSideBySide ? 'landscape' : 'portrait';

  const requestedMargin = Math.max(0, Math.min(45, options.marginMm));
  const requestedGap = Math.max(0, Math.min(40, options.gapMm));
  const warnings: string[] = [];

  let effectiveMarginMm = requestedMargin;
  let effectiveGapMm = requestedGap;

  let slotW: number;
  let slotH: number;
  let frontX: number;
  let frontY: number;
  let backX: number;
  let backY: number;

  if (options.sizing === 'actual') {
    slotW = ID_CARD_MM.width;
    slotH = ID_CARD_MM.height;

    const minNeededW = isSideBySide ? slotW * 2 : slotW;
    const minNeededH = isSideBySide ? slotH : slotH * 2;

    const maxMarginX = (pageWidthMm - minNeededW) / 2;
    const maxMarginY = (pageHeightMm - minNeededH) / 2;
    const maxMargin = Math.max(0, Math.min(maxMarginX, maxMarginY));
    if (effectiveMarginMm > maxMargin) {
      effectiveMarginMm = maxMargin;
      warnings.push('Margins were reduced slightly so both cards remain at actual 85.6 × 54 mm size.');
    }

    const availW = pageWidthMm - effectiveMarginMm * 2;
    const availH = pageHeightMm - effectiveMarginMm * 2;

    if (isSideBySide) {
      const maxGap = Math.max(0, availW - slotW * 2);
      if (effectiveGapMm > maxGap) {
        effectiveGapMm = maxGap;
        warnings.push('Gap was reduced to fit both actual-size cards side by side.');
      }
      const totalW = slotW * 2 + effectiveGapMm;
      frontX = (pageWidthMm - totalW) / 2;
      frontY = (pageHeightMm - slotH) / 2;
      backX = frontX + slotW + effectiveGapMm;
      backY = frontY;
    } else {
      const maxGap = Math.max(0, availH - slotH * 2);
      if (effectiveGapMm > maxGap) {
        effectiveGapMm = maxGap;
        warnings.push('Gap was reduced to fit both actual-size cards vertically.');
      }
      const totalH = slotH * 2 + effectiveGapMm;
      frontX = (pageWidthMm - slotW) / 2;
      frontY = (pageHeightMm - totalH) / 2;
      backX = frontX;
      backY = frontY + slotH + effectiveGapMm;
    }
  } else {
    const availW = Math.max(20, pageWidthMm - effectiveMarginMm * 2);
    const availH = Math.max(20, pageHeightMm - effectiveMarginMm * 2);

    if (isSideBySide) {
      const maxGap = Math.max(0, availW - 20);
      effectiveGapMm = Math.min(effectiveGapMm, maxGap);
      slotW = (availW - effectiveGapMm) / 2;
      slotH = availH;
      frontX = effectiveMarginMm;
      frontY = effectiveMarginMm;
      backX = effectiveMarginMm + slotW + effectiveGapMm;
      backY = effectiveMarginMm;
    } else {
      const maxGap = Math.max(0, availH - 20);
      effectiveGapMm = Math.min(effectiveGapMm, maxGap);
      slotW = availW;
      slotH = (availH - effectiveGapMm) / 2;
      frontX = effectiveMarginMm;
      frontY = effectiveMarginMm;
      backX = effectiveMarginMm;
      backY = effectiveMarginMm + slotH + effectiveGapMm;
    }
  }

  const frontRect = frontSize
    ? fitImageRectMm(frontSize.width, frontSize.height, frontX, frontY, slotW, slotH)
    : null;
  const backRect = backSize
    ? fitImageRectMm(backSize.width, backSize.height, backX, backY, slotW, slotH)
    : null;

  return {
    pageWidthMm,
    pageHeightMm,
    orientation,
    effectiveGapMm,
    effectiveMarginMm,
    warnings,
    slots: [
      {
        label: 'Front',
        slot: { xMm: frontX, yMm: frontY, widthMm: slotW, heightMm: slotH },
        imageRect: frontRect,
      },
      {
        label: 'Back',
        slot: { xMm: backX, yMm: backY, widthMm: slotW, heightMm: slotH },
        imageRect: backRect,
      },
    ],
  };
}

function drawPlaceholderSlot(
  ctx: CanvasRenderingContext2D,
  slot: RectMm,
  label: string,
  mmToPx: number
): void {
  const x = slot.xMm * mmToPx;
  const y = slot.yMm * mmToPx;
  const w = slot.widthMm * mmToPx;
  const h = slot.heightMm * mmToPx;

  ctx.save();
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = Math.max(1, 0.35 * mmToPx);
  ctx.setLineDash([Math.max(4, 2 * mmToPx), Math.max(3, 1.5 * mmToPx)]);
  ctx.strokeRect(x, y, w, h);
  ctx.setLineDash([]);

  const fontSize = Math.max(10, Math.min(w, h) * 0.085);
  ctx.fillStyle = '#64748b';
  ctx.font = `500 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2);
  ctx.restore();
}

function drawPurposeOverlay(
  ctx: CanvasRenderingContext2D,
  rect: RectMm,
  purposeText: string,
  mmToPx: number
): void {
  const trimmed = purposeText.trim();
  if (!trimmed) return;

  const x = rect.xMm * mmToPx;
  const y = rect.yMm * mmToPx;
  const w = rect.widthMm * mmToPx;
  const h = rect.heightMm * mmToPx;

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  // Rotate slightly across the card so the copy purpose stays clearly visible without covering one horizontal text line
  const cx = x + w / 2;
  const cy = y + h / 2;
  ctx.translate(cx, cy);
  ctx.rotate((-18 * Math.PI) / 180);

  let fontSize = Math.max(8, Math.min(h * 0.11, w * 0.068));
  ctx.font = `700 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  const diagSpan = Math.hypot(w, h) * 0.88;
  const measured = ctx.measureText(trimmed).width;
  if (measured > diagSpan && measured > 0) {
    fontSize = Math.max(7, fontSize * (diagSpan / measured));
    ctx.font = `700 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Crisp translucent white halo + dark slate text so it reads cleanly over both light and dark card areas
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;
  ctx.lineWidth = Math.max(1.5, fontSize * 0.22);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.fillStyle = 'rgba(15, 23, 42, 0.56)';

  const rowOffset = Math.max(fontSize * 2.5, h * 0.34);
  for (const offsetY of [-rowOffset, 0, rowOffset]) {
    ctx.strokeText(trimmed, 0, offsetY);
    ctx.fillText(trimmed, 0, offsetY);
  }

  ctx.restore();
}

export function renderIdCardSheetCanvas(
  canvas: HTMLCanvasElement,
  frontImg: HTMLImageElement | null,
  backImg: HTMLImageElement | null,
  options: IdCardMergerOptions,
  dpi: number = ID_SHEET_DPI,
  slotLabels: { front: string; back: string } = { front: 'Front side', back: 'Back side' }
): IdCardSheetLayout {
  const layout = computeIdCardSheetLayout(
    options,
    frontImg ? { width: frontImg.naturalWidth, height: frontImg.naturalHeight } : null,
    backImg ? { width: backImg.naturalWidth, height: backImg.naturalHeight } : null
  );

  const mmToPx = dpi / 25.4;
  const widthPx = Math.max(1, Math.round(layout.pageWidthMm * mmToPx));
  const heightPx = Math.max(1, Math.round(layout.pageHeightMm * mmToPx));

  if (canvas.width !== widthPx) canvas.width = widthPx;
  if (canvas.height !== heightPx) canvas.height = heightPx;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new ToolkitError('UNKNOWN', 'Could not initialize canvas rendering context.');
  }

  // Crisp white A4 sheet
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, widthPx, heightPx);

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const images: Array<HTMLImageElement | null> = [frontImg, backImg];
  for (let i = 0; i < 2; i += 1) {
    const slotInfo = layout.slots[i];
    const img = images[i];
    const rect = slotInfo.imageRect;

    if (!img || !rect) {
      const placeholderLabel = i === 0 ? slotLabels.front : slotLabels.back;
      drawPlaceholderSlot(ctx, slotInfo.slot, placeholderLabel, mmToPx);
      continue;
    }

    const dx = rect.xMm * mmToPx;
    const dy = rect.yMm * mmToPx;
    const dw = rect.widthMm * mmToPx;
    const dh = rect.heightMm * mmToPx;

    ctx.drawImage(img, dx, dy, dw, dh);

    if (options.showCardBorders) {
      ctx.save();
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.55)';
      ctx.lineWidth = Math.max(1, 0.25 * mmToPx);
      ctx.strokeRect(dx, dy, dw, dh);
      ctx.restore();
    }

    if (options.purposeText.trim()) {
      drawPurposeOverlay(ctx, rect, options.purposeText, mmToPx);
    }
  }

  return layout;
}

function canvasToBlob(canvas: HTMLCanvasElement, mime: 'image/png' | 'image/jpeg', quality?: number): Promise<Blob> {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => {
        if (b) {
          resolve(b);
        } else {
          reject(new ToolkitError('UNKNOWN', 'Could not export the ID card page image.'));
        }
      },
      mime,
      quality
    );
  });
}

export async function generateIdCardSheet(
  frontFile: File,
  backFile: File,
  frontImg: HTMLImageElement,
  backImg: HTMLImageElement,
  options: IdCardMergerOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<IdCardMergerResult> {
  const canvas = document.createElement('canvas');
  try {
    onProgress?.(20, 'Rendering A4 sheet at 300 DPI…');
    const layout = renderIdCardSheetCanvas(canvas, frontImg, backImg, options, ID_SHEET_DPI);
    const widthPx = canvas.width;
    const heightPx = canvas.height;

    const frontBase = getBaseName(frontFile.name, { sanitize: true, fallback: 'id-card' });
    const baseName = `${frontBase}-a4-merged`;

    if (options.format === 'png') {
      onProgress?.(75, 'Encoding PNG image…');
      const blob = await canvasToBlob(canvas, 'image/png');
      onProgress?.(100, 'ID card A4 PNG ready.');
      return {
        blob,
        name: `${baseName}.png`,
        format: 'png',
        widthPx,
        heightPx,
        pageWidthMm: layout.pageWidthMm,
        pageHeightMm: layout.pageHeightMm,
      };
    }

    onProgress?.(55, 'Encoding high-resolution sheet…');
    const pngBlob = await canvasToBlob(canvas, 'image/png');
    const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());

    onProgress?.(78, 'Building A4 PDF with pdf-lib…');
    const { PDFDocument } = await loadPdfLib();
    const pdfDoc = await PDFDocument.create();
    const embedded = await pdfDoc.embedPng(pngBytes);

    const pageWidthPt = layout.pageWidthMm * MM_TO_PT;
    const pageHeightPt = layout.pageHeightMm * MM_TO_PT;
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

    onProgress?.(100, 'ID card A4 PDF ready.');
    return {
      blob,
      name: `${baseName}.pdf`,
      format: 'pdf',
      widthPx,
      heightPx,
      pageWidthMm: layout.pageWidthMm,
      pageHeightMm: layout.pageHeightMm,
    };
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

export function formatTodayDisplayDate(date: Date = new Date()): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}
