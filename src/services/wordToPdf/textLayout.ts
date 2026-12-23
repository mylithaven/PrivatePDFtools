import type { PDFDocument, PDFFont, PDFPage, RGB } from 'pdf-lib';
import type {
  FontSet,
  InlineNode,
  PdfRgbFn,
  TextStyle,
  WrappedLine,
  WrappedSegment,
} from './types';

export function normalizeTextForWinAnsi(raw: string): string {
  return raw
    .replace(/\r\n?/g, '\n')
    .replace(/\t/g, '    ')
    .replace(/[\u2018\u2019\u201A]/g, "'")
    .replace(/[\u201C\u201D\u201E]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u00A0/g, ' ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '');
}

export function sanitizeText(
  raw: string,
  font: PDFFont,
  fontSize: number,
  counters: { replacedCharacters: number }
): string {
  if (!raw) return '';
  const normalized = normalizeTextForWinAnsi(raw);
  try {
    font.widthOfTextAtSize(normalized, fontSize);
    return normalized;
  } catch {
    let out = '';
    for (const ch of Array.from(normalized)) {
      if (ch === '\n') {
        out += ch;
        continue;
      }
      try {
        font.widthOfTextAtSize(ch, fontSize);
        out += ch;
      } catch {
        out += '?';
        counters.replacedCharacters += 1;
      }
    }
    return out;
  }
}

export function pickFont(style: TextStyle, fonts: FontSet): PDFFont {
  if (style.code) return fonts.mono;
  if (style.bold && style.italic) return fonts.boldItalic;
  if (style.bold) return fonts.bold;
  if (style.italic) return fonts.italic;
  return fonts.regular;
}

export async function embedStandardFonts(
  pdfDoc: PDFDocument,
  StandardFonts: typeof import('pdf-lib').StandardFonts
): Promise<FontSet> {
  return {
    regular: await pdfDoc.embedFont(StandardFonts.Helvetica),
    bold: await pdfDoc.embedFont(StandardFonts.HelveticaBold),
    italic: await pdfDoc.embedFont(StandardFonts.HelveticaOblique),
    boldItalic: await pdfDoc.embedFont(StandardFonts.HelveticaBoldOblique),
    mono: await pdfDoc.embedFont(StandardFonts.Courier),
  };
}

export function wrapInlines(
  inlines: InlineNode[],
  maxWidth: number,
  baseFontSize: number,
  fonts: FontSet,
  counters: { replacedCharacters: number }
): WrappedLine[] {
  const lines: WrappedLine[] = [];
  let currentSegments: WrappedSegment[] = [];
  let currentWidth = 0;
  let currentMaxSize = baseFontSize;

  const pushLine = () => {
    // Trim trailing whitespace on last segment
    while (currentSegments.length > 0) {
      const last = currentSegments[currentSegments.length - 1];
      const trimmed = last.text.replace(/\s+$/, '');
      if (trimmed.length === 0) {
        currentWidth -= last.width;
        currentSegments.pop();
      } else {
        if (trimmed !== last.text) {
          const newW = last.font.widthOfTextAtSize(trimmed, last.style.size);
          currentWidth -= last.width - newW;
          currentSegments[currentSegments.length - 1] = { ...last, text: trimmed, width: newW };
        }
        break;
      }
    }
    lines.push({
      segments: currentSegments,
      width: Math.max(0, currentWidth),
      maxSize: currentMaxSize,
    });
    currentSegments = [];
    currentWidth = 0;
    currentMaxSize = baseFontSize;
  };

  const appendSegment = (text: string, font: PDFFont, style: TextStyle, width: number) => {
    if (!text) return;
    const prev = currentSegments[currentSegments.length - 1];
    if (
      prev &&
      prev.font === font &&
      prev.style.size === style.size &&
      prev.style.underline === style.underline &&
      prev.style.strike === style.strike &&
      prev.style.link === style.link
    ) {
      prev.text += text;
      prev.width += width;
    } else {
      currentSegments.push({ text, font, style, width });
    }
    currentWidth += width;
    if (style.size > currentMaxSize) currentMaxSize = style.size;
  };

  const breakLongWord = (word: string, font: PDFFont, style: TextStyle) => {
    let chunk = '';
    let chunkW = 0;
    for (const ch of Array.from(word)) {
      const chW = font.widthOfTextAtSize(ch, style.size);
      if (chunk && currentWidth + chunkW + chW > maxWidth) {
        appendSegment(chunk, font, style, chunkW);
        pushLine();
        chunk = ch;
        chunkW = chW;
      } else if (!chunk && currentSegments.length > 0 && currentWidth + chW > maxWidth) {
        pushLine();
        chunk = ch;
        chunkW = chW;
      } else {
        chunk += ch;
        chunkW += chW;
      }
    }
    if (chunk) {
      appendSegment(chunk, font, style, chunkW);
    }
  };

  for (const node of inlines) {
    if (node.kind === 'break') {
      pushLine();
      continue;
    }
    if (node.kind === 'image') {
      continue;
    }

    const font = pickFont(node.style, fonts);
    const safe = sanitizeText(node.text, font, node.style.size, counters);
    const tokens = safe.match(/\S+|\s+/g) ?? [];

    for (const token of tokens) {
      const isSpace = /^\s+$/.test(token);
      if (isSpace && currentSegments.length === 0) {
        continue;
      }
      const tokenW = font.widthOfTextAtSize(token, node.style.size);
      if (currentWidth + tokenW <= maxWidth) {
        appendSegment(token, font, node.style, tokenW);
        continue;
      }
      if (currentSegments.length > 0) {
        pushLine();
      }
      if (isSpace) {
        continue;
      }
      if (tokenW <= maxWidth) {
        appendSegment(token, font, node.style, tokenW);
      } else {
        breakLongWord(token, font, node.style);
      }
    }
  }

  if (currentSegments.length > 0 || lines.length === 0) {
    pushLine();
  }
  return lines;
}

export function drawWrappedLines(
  targetPage: PDFPage,
  lines: WrappedLine[],
  x: number,
  topY: number,
  lineSpacing: number,
  rgb: PdfRgbFn,
  color: RGB = rgb(0.11, 0.11, 0.12)
): number {
  let cursorY = topY;
  for (const line of lines) {
    const baselineY = cursorY - line.maxSize * 0.85;
    let runX = x;
    for (const seg of line.segments) {
      const segColor = seg.style.link ? rgb(0.06, 0.36, 0.72) : color;
      targetPage.drawText(seg.text, {
        x: runX,
        y: baselineY,
        size: seg.style.size,
        font: seg.font,
        color: segColor,
      });
      if (seg.style.underline) {
        targetPage.drawLine({
          start: { x: runX, y: baselineY - 1.4 },
          end: { x: runX + seg.width, y: baselineY - 1.4 },
          thickness: Math.max(0.5, seg.style.size * 0.05),
          color: segColor,
        });
      }
      if (seg.style.strike) {
        targetPage.drawLine({
          start: { x: runX, y: baselineY + seg.style.size * 0.3 },
          end: { x: runX + seg.width, y: baselineY + seg.style.size * 0.3 },
          thickness: Math.max(0.5, seg.style.size * 0.05),
          color: segColor,
        });
      }
      runX += seg.width;
    }
    cursorY -= line.maxSize * lineSpacing;
  }
  return cursorY;
}
