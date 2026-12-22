import { ToolkitError, normalizeError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import {
  loadPdfLib,
  loadPdfLibDocument,
  uint8ToPdfBlob,
  type PdfOutputFile,
} from './loaders';

export type WatermarkPosition =
  | 'center'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';

export type PageNumberPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export type PageNumberFormat = 'number' | 'page-x' | 'x-of-y' | 'page-x-of-y';

export interface WatermarkOptions {
  enabled: boolean;
  text: string;
  opacity: number;
  fontSize: number;
  rotation: number;
  position: WatermarkPosition;
}

export interface PageNumberOptions {
  enabled: boolean;
  position: PageNumberPosition;
  startNumber: number;
  format: PageNumberFormat;
  fontSize?: number;
}

export interface StampPdfOptions {
  watermark?: WatermarkOptions;
  pageNumbers?: PageNumberOptions;
  /** 1-based page numbers to stamp. Defaults to all pages. */
  pageNumbersToApply?: number[];
  password?: string;
}

function formatPageNumberLabel(
  current: number,
  last: number,
  format: PageNumberFormat
): string {
  switch (format) {
    case 'page-x':
      return `Page ${current}`;
    case 'x-of-y':
      return `${current} / ${last}`;
    case 'page-x-of-y':
      return `Page ${current} of ${last}`;
    case 'number':
    default:
      return String(current);
  }
}

export async function applyWatermarkAndPageNumbers(
  file: File,
  options: StampPdfOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfOutputFile> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  const wm = options.watermark?.enabled && options.watermark.text.trim()
    ? options.watermark
    : null;
  const pn = options.pageNumbers?.enabled ? options.pageNumbers : null;

  if (!wm && !pn) {
    throw new ToolkitError(
      'INVALID_FILE',
      'Enable watermark text or page numbers before applying.'
    );
  }

  try {
    onProgress?.(5, 'Loading PDF engine…');
    const { StandardFonts, rgb, degrees } = await loadPdfLib();
    const doc = await loadPdfLibDocument(file, options.password, onProgress);
    const totalDocPages = doc.getPageCount();
    const font = await doc.embedFont(StandardFonts.Helvetica);

    const targetPages =
      options.pageNumbersToApply && options.pageNumbersToApply.length > 0
        ? Array.from(new Set(options.pageNumbersToApply))
            .filter((p) => p >= 1 && p <= totalDocPages)
            .sort((a, b) => a - b)
        : Array.from({ length: totalDocPages }, (_, idx) => idx + 1);

    if (targetPages.length === 0) {
      throw new ToolkitError(
        'INVALID_FILE',
        `No valid pages selected (document has ${totalDocPages} page${totalDocPages === 1 ? '' : 's'}).`
      );
    }

    const startNum = pn ? Math.max(0, Math.round(pn.startNumber)) : 1;
    const lastNum = startNum + targetPages.length - 1;
    const margin = 36;

    for (let i = 0; i < targetPages.length; i++) {
      const pageNumber1Based = targetPages[i];
      const page = doc.getPage(pageNumber1Based - 1);
      const { width, height } = page.getSize();

      const pct = 42 + Math.round((i / targetPages.length) * 46);
      onProgress?.(pct, `Updating page ${i + 1} of ${targetPages.length}…`);

      if (wm) {
        const text = wm.text.trim();
        const fontSize = Math.max(8, Math.min(200, wm.fontSize));
        const opacity = Math.max(0.05, Math.min(1, wm.opacity));
        const angleRad = (wm.rotation * Math.PI) / 180;
        const textWidth = font.widthOfTextAtSize(text, fontSize);
        const textHeight = font.heightAtSize(fontSize, { descender: false });

        // Rotated vector from origin to center of text box
        const dx = (textWidth / 2) * Math.cos(angleRad) - (textHeight / 2) * Math.sin(angleRad);
        const dy = (textWidth / 2) * Math.sin(angleRad) + (textHeight / 2) * Math.cos(angleRad);

        let cx = width / 2;
        let cy = height / 2;
        const padX = Math.max(margin, Math.abs(textWidth * Math.cos(angleRad)) / 2 + 24);
        const padY = Math.max(margin, Math.abs(textWidth * Math.sin(angleRad)) / 2 + textHeight + 24);

        switch (wm.position) {
          case 'top-left':
            cx = Math.min(width / 2, padX);
            cy = Math.max(height / 2, height - padY);
            break;
          case 'top-right':
            cx = Math.max(width / 2, width - padX);
            cy = Math.max(height / 2, height - padY);
            break;
          case 'bottom-left':
            cx = Math.min(width / 2, padX);
            cy = Math.min(height / 2, padY);
            break;
          case 'bottom-right':
            cx = Math.max(width / 2, width - padX);
            cy = Math.min(height / 2, padY);
            break;
          case 'center':
          default:
            cx = width / 2;
            cy = height / 2;
            break;
        }

        page.drawText(text, {
          x: cx - dx,
          y: cy - dy,
          size: fontSize,
          font,
          color: rgb(0.25, 0.25, 0.28),
          opacity,
          rotate: degrees(wm.rotation),
        });
      }

      if (pn) {
        const numSize = pn.fontSize ?? 11;
        const label = formatPageNumberLabel(startNum + i, lastNum, pn.format);
        const labelWidth = font.widthOfTextAtSize(label, numSize);
        const edge = 28;

        let x = (width - labelWidth) / 2;
        if (pn.position.endsWith('left')) x = edge;
        if (pn.position.endsWith('right')) x = width - labelWidth - edge;

        const y = pn.position.startsWith('top') ? height - edge : edge;

        page.drawText(label, {
          x,
          y,
          size: numSize,
          font,
          color: rgb(0.2, 0.2, 0.22),
          opacity: 0.9,
        });
      }
    }

    onProgress?.(92, 'Saving PDF…');
    const saved = await doc.save();
    const baseName = getBaseName(file.name, { extension: '.pdf', fallback: 'document' });

    onProgress?.(100, `Updated ${targetPages.length} page${targetPages.length === 1 ? '' : 's'}`);
    return {
      name: `${baseName}-stamped.pdf`,
      blob: uint8ToPdfBlob(saved),
      pageCount: totalDocPages,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}
