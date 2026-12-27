import { t } from '../../i18n/runtime';
import { ToolkitError, normalizeError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import {
  STANDARD_PAGE_SIZES,
  loadPdfJs,
  loadPdfLib,
  mapPdfJsError,
  openPdfJsDocument,
  uint8ToPdfBlob,
  type PdfOutputFile,
} from './loaders';

export type ImageToPdfPageSize = 'fit' | 'a4' | 'letter';

export interface ImagesToPdfOptions {
  pageSize: ImageToPdfPageSize;
  marginPt: number;
  outputFilename?: string;
}

async function imageFileToEmbedBytes(
  file: File
): Promise<{ bytes: Uint8Array; kind: 'png' | 'jpg' }> {
  const mime = file.type.toLowerCase();
  if (mime === 'image/jpeg' || mime === 'image/jpg') {
    const buffer = await file.arrayBuffer();
    return { bytes: new Uint8Array(buffer), kind: 'jpg' };
  }
  if (mime === 'image/png') {
    const buffer = await file.arrayBuffer();
    return { bytes: new Uint8Array(buffer), kind: 'png' };
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new ToolkitError('UNSUPPORTED_FORMAT', `Could not decode "${file.name}".`));
      el.src = objectUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new ToolkitError('UNKNOWN', 'Could not create a canvas context for image conversion.');
    }
    ctx.drawImage(img, 0, 0);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new ToolkitError('UNSUPPORTED_FORMAT', `Could not convert "${file.name}".`))),
        'image/png'
      );
    });
    canvas.width = 0;
    canvas.height = 0;

    const buffer = await pngBlob.arrayBuffer();
    return { bytes: new Uint8Array(buffer), kind: 'png' };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function imagesToPdf(
  files: File[],
  options: ImagesToPdfOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfOutputFile> {
  if (files.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Please select at least one image.');
  }

  try {
    onProgress?.(5, 'Loading PDF engine…');
    const { PDFDocument } = await loadPdfLib();
    const pdfDoc = await PDFDocument.create();

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file || file.size === 0) {
        throw new ToolkitError('INVALID_FILE', `"${file?.name ?? 'Image'}" appears to be empty.`);
      }

      const pct = 10 + Math.round((i / files.length) * 78);
      onProgress?.(pct, `Adding image ${i + 1} of ${files.length}…`);

      const { bytes, kind } = await imageFileToEmbedBytes(file);
      const embedded =
        kind === 'jpg' ? await pdfDoc.embedJpg(bytes) : await pdfDoc.embedPng(bytes);

      const imgWidth = embedded.width;
      const imgHeight = embedded.height;
      const margin = Math.max(0, options.marginPt);

      let pageWidth: number;
      let pageHeight: number;

      if (options.pageSize === 'fit') {
        pageWidth = imgWidth + margin * 2;
        pageHeight = imgHeight + margin * 2;
      } else {
        const [shortSide, longSide] = STANDARD_PAGE_SIZES[options.pageSize];
        const isLandscape = imgWidth > imgHeight;
        pageWidth = isLandscape ? longSide : shortSide;
        pageHeight = isLandscape ? shortSide : longSide;
      }

      const maxDrawWidth = Math.max(1, pageWidth - margin * 2);
      const maxDrawHeight = Math.max(1, pageHeight - margin * 2);
      const scale = Math.min(maxDrawWidth / imgWidth, maxDrawHeight / imgHeight);
      const drawWidth = imgWidth * scale;
      const drawHeight = imgHeight * scale;

      const page = pdfDoc.addPage([pageWidth, pageHeight]);
      page.drawImage(embedded, {
        x: (pageWidth - drawWidth) / 2,
        y: (pageHeight - drawHeight) / 2,
        width: drawWidth,
        height: drawHeight,
      });
    }

    onProgress?.(92, 'Saving PDF…');
    const saved = await pdfDoc.save();
    const cleaned = options.outputFilename?.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '') ?? '';
    const name = cleaned
      ? cleaned.toLowerCase().endsWith('.pdf')
        ? cleaned
        : `${cleaned}.pdf`
      : 'images.pdf';

    onProgress?.(100, `Created PDF with ${files.length} page${files.length === 1 ? '' : 's'}`);
    return {
      name,
      blob: uint8ToPdfBlob(saved),
      pageCount: files.length,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}

export type PdfImageFormat = 'image/jpeg' | 'image/png' | 'image/webp';

export interface PdfToImageResult {
  name: string;
  blob: Blob;
  pageNumber: number;
  width: number;
  height: number;
}

export interface PdfToImagesOptions {
  format: PdfImageFormat;
  dpi: number;
  quality?: number;
  signal?: AbortSignal;
  password?: string;
}

export async function pdfToImages(
  file: File,
  options: PdfToImagesOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfToImageResult[]> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;

  try {
    onProgress?.(5, 'Loading PDF renderer…');
    pdfjs = await loadPdfJs();
    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);

    loadingTask = openPdfJsDocument(pdfjs, data, options.password);
    const pdfDoc = await loadingTask.promise;
    const totalPages = pdfDoc.numPages;
    const baseName = getBaseName(file.name, { extension: '.pdf', fallback: 'document' });
    const padLength = String(totalPages).length;
    const ext =
      options.format === 'image/png'
        ? 'png'
        : options.format === 'image/webp'
          ? 'webp'
          : 'jpg';
    const scale = Math.max(0.5, options.dpi / 72);
    const quality =
      options.format === 'image/png'
        ? undefined
        : Math.max(0.1, Math.min(1, options.quality ?? 0.88));

    const results: PdfToImageResult[] = [];

    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      if (options.signal?.aborted) {
        throw new ToolkitError('UNKNOWN', 'Conversion cancelled.');
      }

      const pct = 8 + Math.round(((pageNumber - 1) / totalPages) * 80);
      onProgress?.(pct, `Converting page ${pageNumber} of ${totalPages}…`);

      const page = await pdfDoc.getPage(pageNumber);
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(viewport.width));
      canvas.height = Math.max(1, Math.round(viewport.height));

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        page.cleanup();
        throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to render this page at the selected DPI.');
      }

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvas, viewport }).promise;
      page.cleanup();

      const width = canvas.width;
      const height = canvas.height;
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) =>
            b
              ? resolve(b)
              : reject(new ToolkitError('FILE_TOO_LARGE', 'Could not encode rendered page. Try a lower DPI.')),
          options.format,
          quality
        );
      });

      if (options.format === 'image/webp' && blob.type !== 'image/webp') {
        throw new ToolkitError(
          'UNSUPPORTED_FORMAT',
          'WebP encoding is not supported in this browser. Try JPG or PNG.'
        );
      }

      canvas.width = 0;
      canvas.height = 0;

      const padded = String(pageNumber).padStart(padLength, '0');
      results.push({
        name: `${baseName}-page-${padded}.${ext}`,
        blob,
        pageNumber,
        width,
        height,
      });
    }

    await pdfDoc.cleanup();
    onProgress?.(88, `Converted ${results.length} page${results.length === 1 ? '' : 's'}`);
    return results;
  } catch (err) {
    if (pdfjs) {
      throw mapPdfJsError(err, pdfjs, Boolean(options.password));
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

export type TextToPdfPageSize = 'a4' | 'letter';

export interface TextToPdfOptions {
  fontSize: number;
  marginPt: number;
  pageSize?: TextToPdfPageSize;
  outputFilename?: string;
}

export interface TextToPdfResult extends PdfOutputFile {
  replacedCharacters: number;
}

function normalizeTextForWinAnsi(raw: string): string {
  return raw
    .replace(/\r\n?/g, '\n')
    .replace(/\t/g, '    ')
    .replace(/[\u2018\u2019\u201A]/g, "'")
    .replace(/[\u201C\u201D\u201E]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u00A0/g, ' ')
    .replace(/\u2022/g, '- ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '');
}

function sanitizeLineForFont(
  line: string,
  font: import('pdf-lib').PDFFont,
  fontSize: number
): { text: string; replaced: number } {
  try {
    font.widthOfTextAtSize(line, fontSize);
    return { text: line, replaced: 0 };
  } catch {
    let out = '';
    let replaced = 0;
    for (const ch of Array.from(line)) {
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

function wrapParagraphToWidth(
  paragraph: string,
  font: import('pdf-lib').PDFFont,
  fontSize: number,
  maxWidth: number
): string[] {
  if (!paragraph) return [''];
  if (font.widthOfTextAtSize(paragraph, fontSize) <= maxWidth) {
    return [paragraph];
  }

  const lines: string[] = [];
  const tokens = paragraph.match(/\S+|\s+/g) ?? [paragraph];
  let current = '';

  const breakLongToken = (token: string) => {
    let chunk = '';
    for (const ch of Array.from(token)) {
      const candidate = chunk + ch;
      if (chunk && font.widthOfTextAtSize(candidate, fontSize) > maxWidth) {
        lines.push(chunk);
        chunk = ch;
      } else {
        chunk = candidate;
      }
    }
    current = chunk;
  };

  for (const token of tokens) {
    const isWhitespace = /^\s+$/.test(token);
    if (!current && isWhitespace) {
      // Preserve leading indentation when a line starts fresh only if it fits reasonably
      if (font.widthOfTextAtSize(token, fontSize) < maxWidth * 0.5) {
        current = token;
      }
      continue;
    }

    const candidate = current + token;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
      continue;
    }

    if (current.trimEnd()) {
      lines.push(current.trimEnd());
      current = '';
    }

    if (isWhitespace) {
      continue;
    }

    if (font.widthOfTextAtSize(token, fontSize) <= maxWidth) {
      current = token;
    } else {
      breakLongToken(token);
    }
  }

  if (current) {
    lines.push(current.trimEnd());
  }

  return lines.length > 0 ? lines : [''];
}

export async function textToPdf(
  text: string,
  options: TextToPdfOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<TextToPdfResult> {
  if (!text.trim()) {
    throw new ToolkitError('INVALID_FILE', 'Enter text or upload a .txt file first.');
  }

  try {
    onProgress?.(10, 'Loading PDF engine…');
    const { PDFDocument, StandardFonts, rgb } = await loadPdfLib();
    const pdfDoc = await PDFDocument.create();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    const fontSize = Math.max(6, Math.min(48, options.fontSize));
    const pageSizeKey: TextToPdfPageSize = options.pageSize ?? 'a4';
    const [pageWidth, pageHeight] = STANDARD_PAGE_SIZES[pageSizeKey];
    const maxSafeMargin = Math.floor(Math.min(pageWidth, pageHeight) / 3);
    const margin = Math.max(0, Math.min(maxSafeMargin, options.marginPt));
    const maxWidth = Math.max(40, pageWidth - margin * 2);
    const lineHeight = fontSize * 1.4;

    onProgress?.(30, t('textToPdf.statusLayingOut'));
    const normalized = normalizeTextForWinAnsi(text);
    const rawParagraphs = normalized.split('\n');

    let replacedCharacters = 0;
    const wrappedLines: string[] = [];

    for (const rawParagraph of rawParagraphs) {
      const { text: safeParagraph, replaced } = sanitizeLineForFont(rawParagraph, font, fontSize);
      replacedCharacters += replaced;
      const lines = wrapParagraphToWidth(safeParagraph, font, fontSize, maxWidth);
      for (const line of lines) {
        wrappedLines.push(line);
      }
    }

    const totalLines = Math.max(1, wrappedLines.length);
    let page = pdfDoc.addPage([pageWidth, pageHeight]);
    let y = pageHeight - margin - fontSize;

    for (let i = 0; i < wrappedLines.length; i++) {
      if (y < margin) {
        page = pdfDoc.addPage([pageWidth, pageHeight]);
        y = pageHeight - margin - fontSize;
      }

      const line = wrappedLines[i];
      if (line.length > 0) {
        page.drawText(line, {
          x: margin,
          y,
          size: fontSize,
          font,
          color: rgb(0.11, 0.11, 0.12),
        });
      }

      y -= lineHeight;

      if (i % 50 === 0 || i === wrappedLines.length - 1) {
        const pct = 35 + Math.round(((i + 1) / totalLines) * 50);
        onProgress?.(pct, t('textToPdf.statusWritingPage').replace('{page}', String(pdfDoc.getPageCount())));
      }
    }

    onProgress?.(92, t('textToPdf.statusSaving'));
    const saved = await pdfDoc.save();
    const cleaned = options.outputFilename?.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '') ?? '';
    const name = cleaned
      ? cleaned.toLowerCase().endsWith('.pdf')
        ? cleaned
        : `${cleaned}.pdf`
      : 'document.pdf';
    const pageCount = pdfDoc.getPageCount();

    onProgress?.(
      100,
      t(pageCount === 1 ? 'textToPdf.statusCreatedOne' : 'textToPdf.statusCreatedMany').replace(
        '{count}',
        String(pageCount)
      )
    );
    return {
      name,
      blob: uint8ToPdfBlob(saved),
      pageCount,
      replacedCharacters,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}
