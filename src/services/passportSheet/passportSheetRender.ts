import { ToolkitError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import { loadPdfLib } from '../pdfService';
import { computeCoverCropRectPx, computePassportSheetLayout } from './passportSheetLayout';
import {
  MM_TO_PT,
  PASSPORT_DPI,
  type PassportSheetLayout,
  type PassportSheetOptions,
  type PassportSheetResult,
  type TilePlacementMm,
} from './passportSheetTypes';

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
