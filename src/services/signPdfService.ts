import { ToolkitError, normalizeError } from '../lib/errors';
import { loadPdfJs, loadPdfLib, mapPdfJsError, type PdfOutputFile } from './pdfService';

export type SignInkColor = 'black' | 'blue' | 'red' | 'gray';

export interface SignatureOverlayItem {
  id: string;
  kind: 'signature';
  pageNumber: number; // 1-based
  dataUrl: string;
  /** Normalized top-left coordinates (0..1) relative to visual page viewport */
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TextOverlayItem {
  id: string;
  kind: 'text' | 'date';
  pageNumber: number; // 1-based
  text: string;
  /** Normalized top-left coordinates (0..1) relative to visual page viewport */
  x: number;
  y: number;
  /** Font size in PDF points relative to visual page width (scaled consistently) */
  fontSizePt: number;
  color: SignInkColor;
}

export type SignOverlayItem = SignatureOverlayItem | TextOverlayItem;

export interface RenderedSignPage {
  dataUrl: string;
  pageCount: number;
  pageNumber: number;
  pageWidthPt: number;
  pageHeightPt: number;
  rotation: number;
}

export interface SignPdfResult extends PdfOutputFile {
  replacedCharacters: number;
  itemsApplied: number;
}

const INK_RGB: Record<SignInkColor, [number, number, number]> = {
  black: [0.09, 0.09, 0.11],
  blue: [0.06, 0.25, 0.62],
  red: [0.68, 0.12, 0.12],
  gray: [0.35, 0.37, 0.41],
};

export const SIGN_INK_HEX: Record<SignInkColor, string> = {
  black: '#17171c',
  blue: '#0f409e',
  red: '#ad1f1f',
  gray: '#595f69',
};

function getBaseFilename(filename: string): string {
  const withoutExt = filename.replace(/\.pdf$/i, '').trim();
  const safe = withoutExt.replace(/[<>:"/\\|?*\x00-\x1f]/g, '').trim();
  return safe || 'document';
}

function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const commaIdx = dataUrl.indexOf(',');
  const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function normalizeWinAnsi(raw: string): string {
  return raw
    .replace(/\r\n?/g, ' ')
    .replace(/\t/g, ' ')
    .replace(/[\u2018\u2019\u201A]/g, "'")
    .replace(/[\u201C\u201D\u201E]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u00A0/g, ' ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '');
}

function sanitizeForHelvetica(
  raw: string,
  font: import('pdf-lib').PDFFont,
  fontSize: number
): { text: string; replaced: number } {
  const normalized = normalizeWinAnsi(raw);
  try {
    font.widthOfTextAtSize(normalized, fontSize);
    return { text: normalized, replaced: 0 };
  } catch {
    let out = '';
    let replaced = 0;
    for (const ch of Array.from(normalized)) {
      try {
        font.widthOfTextAtSize(ch, fontSize);
        out += ch;
      } catch {
        out += '?';
        replaced += 1;
      }
    }
    return { text: out, replaced };
  }
}

async function loadUnlockedPdfDocument(
  file: File,
  password?: string,
  onProgress?: (progress: number, message: string) => void
): Promise<import('pdf-lib').PDFDocument> {
  const { PDFDocument } = await loadPdfLib();
  const bytes = await file.arrayBuffer();

  try {
    return await PDFDocument.load(bytes);
  } catch (loadErr) {
    const normalized = normalizeError(loadErr);
    if (normalized.code !== 'ENCRYPTED_PDF') {
      throw normalized;
    }
  }

  if (!password) {
    throw new ToolkitError(
      'ENCRYPTED_PDF',
      'This PDF is password-protected. Enter the password to unlock it.'
    );
  }

  const pdfjs = await loadPdfJs();
  let loadingTask: ReturnType<typeof pdfjs.getDocument> | null = null;
  try {
    loadingTask = pdfjs.getDocument({ data: new Uint8Array(bytes.slice(0)), password });
    const pdfDoc = await loadingTask.promise;
    const totalPages = pdfDoc.numPages;
    const unlockedDoc = await PDFDocument.create();

    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      onProgress?.(
        Math.round((pageNumber / totalPages) * 40),
        `Unlocking page ${pageNumber} of ${totalPages}…`
      );
      const page = await pdfDoc.getPage(pageNumber);
      const baseViewport = page.getViewport({ scale: 1 });
      const renderViewport = page.getViewport({ scale: 2 });

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(renderViewport.width));
      canvas.height = Math.max(1, Math.round(renderViewport.height));
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        page.cleanup();
        throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to unlock this PDF.');
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvas, viewport: renderViewport }).promise;
      page.cleanup();

      const jpgBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) =>
            b
              ? resolve(b)
              : reject(new ToolkitError('FILE_TOO_LARGE', 'Could not decode unlocked PDF page.')),
          'image/jpeg',
          0.92
        );
      });
      canvas.width = 0;
      canvas.height = 0;

      const jpgBytes = await jpgBlob.arrayBuffer();
      const embedded = await unlockedDoc.embedJpg(jpgBytes);
      const newPage = unlockedDoc.addPage([baseViewport.width, baseViewport.height]);
      newPage.drawImage(embedded, {
        x: 0,
        y: 0,
        width: baseViewport.width,
        height: baseViewport.height,
      });
    }
    await pdfDoc.cleanup();
    return unlockedDoc;
  } catch (err) {
    throw mapPdfJsError(err, pdfjs, Boolean(password));
  } finally {
    if (loadingTask) {
      try {
        await loadingTask.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}

export async function renderPdfPageForSigning(
  file: File,
  pageNumber: number,
  password?: string,
  targetMaxWidth = 960
): Promise<RenderedSignPage> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;

  try {
    pdfjs = await loadPdfJs();
    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);

    loadingTask = pdfjs.getDocument(password ? { data, password } : { data });
    const pdfDoc = await loadingTask.promise;
    const pageCount = pdfDoc.numPages;
    const safePage = Math.max(1, Math.min(pageCount, Math.round(pageNumber)));
    const page = await pdfDoc.getPage(safePage);

    const baseViewport = page.getViewport({ scale: 1 });
    const scale = Math.min(2.5, Math.max(0.5, targetMaxWidth / Math.max(1, baseViewport.width)));
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(viewport.width));
    canvas.height = Math.max(1, Math.round(viewport.height));

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    await page.render({ canvas, viewport }).promise;
    page.cleanup();
    await pdfDoc.cleanup();

    const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
    canvas.width = 0;
    canvas.height = 0;

    return {
      dataUrl,
      pageCount,
      pageNumber: safePage,
      pageWidthPt: baseViewport.width,
      pageHeightPt: baseViewport.height,
      rotation: ((page.rotate % 360) + 360) % 360,
    };
  } catch (err) {
    if (pdfjs) {
      throw mapPdfJsError(err, pdfjs, Boolean(password));
    }
    throw normalizeError(err);
  } finally {
    if (loadingTask) {
      try {
        await loadingTask.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}

/**
 * Converts a visual bottom-left box corner (vx, vy + vh) with top-left origin
 * into pdf-lib's unrotated bottom-left user space coordinates and rotation angle.
 */
function mapVisualBoxToPdfCoords(
  rawWidth: number,
  rawHeight: number,
  angle: number,
  vx: number,
  vy: number,
  vh: number
): { x: number; y: number; rotationDeg: number } {
  const normalized = ((angle % 360) + 360) % 360;
  if (normalized === 90) {
    return {
      x: vy + vh,
      y: vx,
      rotationDeg: 90,
    };
  }
  if (normalized === 180) {
    return {
      x: rawWidth - vx,
      y: vy + vh,
      rotationDeg: 180,
    };
  }
  if (normalized === 270) {
    return {
      x: rawWidth - (vy + vh),
      y: rawHeight - vx,
      rotationDeg: 270,
    };
  }
  return {
    x: vx,
    y: rawHeight - (vy + vh),
    rotationDeg: 0,
  };
}

export async function applySignatureToPdf(
  file: File,
  items: SignOverlayItem[],
  options: { password?: string; outputFilename?: string } = {},
  onProgress?: (progress: number, message: string) => void
): Promise<SignPdfResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }
  if (items.length === 0) {
    throw new ToolkitError(
      'INVALID_FILE',
      'Place at least one signature, text label, or date on a page before saving.'
    );
  }

  try {
    onProgress?.(8, 'Loading PDF engine…');
    const { StandardFonts, rgb, degrees } = await loadPdfLib();
    const doc = await loadUnlockedPdfDocument(file, options.password, onProgress);
    const totalPages = doc.getPageCount();
    const font = await doc.embedFont(StandardFonts.Helvetica);

    const pngCache = new Map<string, import('pdf-lib').PDFImage>();
    let replacedCharacters = 0;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.pageNumber < 1 || item.pageNumber > totalPages) continue;
      const pct = 45 + Math.round((i / items.length) * 42);
      onProgress?.(pct, `Applying item ${i + 1} of ${items.length}…`);

      const page = doc.getPage(item.pageNumber - 1);
      const { width: rawW, height: rawH } = page.getSize();
      const angle = ((page.getRotation().angle % 360) + 360) % 360;
      const isSwapped = angle === 90 || angle === 270;
      const visualW = isSwapped ? rawH : rawW;
      const visualH = isSwapped ? rawW : rawH;

      if (item.kind === 'signature') {
        let embedded = pngCache.get(item.dataUrl);
        if (!embedded) {
          embedded = await doc.embedPng(dataUrlToUint8Array(item.dataUrl));
          pngCache.set(item.dataUrl, embedded);
        }

        const drawW = Math.max(4, item.width * visualW);
        const drawH = Math.max(4, item.height * visualH);
        const vx = Math.max(0, Math.min(visualW - drawW, item.x * visualW));
        const vy = Math.max(0, Math.min(visualH - drawH, item.y * visualH));
        const { x, y, rotationDeg } = mapVisualBoxToPdfCoords(rawW, rawH, angle, vx, vy, drawH);

        page.drawImage(embedded, {
          x,
          y,
          width: drawW,
          height: drawH,
          rotate: degrees(rotationDeg),
        });
      } else {
        const trimmed = item.text.trim();
        if (!trimmed) continue;
        const sizePt = Math.max(6, Math.min(72, item.fontSizePt));
        const { text: safeText, replaced } = sanitizeForHelvetica(trimmed, font, sizePt);
        replacedCharacters += replaced;

        const textHeight = sizePt;
        const vx = Math.max(0, Math.min(visualW - 8, item.x * visualW));
        const vy = Math.max(0, Math.min(visualH - textHeight, item.y * visualH));
        const { x, y, rotationDeg } = mapVisualBoxToPdfCoords(
          rawW,
          rawH,
          angle,
          vx,
          vy,
          textHeight * 0.85
        );
        const [r, g, b] = INK_RGB[item.color] ?? INK_RGB.black;

        page.drawText(safeText, {
          x,
          y,
          size: sizePt,
          font,
          color: rgb(r, g, b),
          rotate: degrees(rotationDeg),
        });
      }
    }

    onProgress?.(92, 'Saving signed PDF…');
    const saved = await doc.save();
    const cleanedName = (options.outputFilename ?? '').trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
    const outputName = cleanedName
      ? cleanedName.toLowerCase().endsWith('.pdf')
        ? cleanedName
        : `${cleanedName}.pdf`
      : `${getBaseFilename(file.name)}-signed.pdf`;

    onProgress?.(100, `Saved ${outputName}`);
    return {
      name: outputName,
      blob: new Blob([saved.slice().buffer], { type: 'application/pdf' }),
      pageCount: totalPages,
      replacedCharacters,
      itemsApplied: items.length,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}
