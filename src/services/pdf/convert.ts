import { t } from '../../i18n/runtime';
import { ToolkitError, normalizeError } from '../../lib/errors';
import {
  STANDARD_PAGE_SIZES,
  loadPdfLib,
  uint8ToPdfBlob,
  type PdfOutputFile,
} from './loaders';

export {
  type ImageToPdfPageSize,
  type ImagesToPdfOptions,
  type ImagesToPdfResult,
  imagesToPdf,
} from './imagesToPdf';

export {
  type PdfImageFormat,
  type PdfToImageResult,
  type PdfToImagesOptions,
  type PdfToImagesBatchItem,
  type PdfToImagesBatchResult,
  pdfToImages,
  pdfToImagesBatch,
} from './pdfToImages';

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
        onProgress?.(
          pct,
          t('textToPdf.statusWritingPage').replace('{page}', String(pdfDoc.getPageCount()))
        );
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
