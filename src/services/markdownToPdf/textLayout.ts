import type { PDFDocument, PDFPage, RGB } from 'pdf-lib';
import type {
  FontSet,
  FontVariant,
  MdInline,
  PdfFlowContext,
  PlacedSegment,
  StyledToken,
  WrappedLine,
} from './types';

const CHAR_REPLACEMENTS: Record<string, string> = {
  '\u2018': "'",
  '\u2019': "'",
  '\u201C': '"',
  '\u201D': '"',
  '\u2013': '-',
  '\u2014': '--',
  '\u2026': '...',
  '\u2022': '-',
  '\u00A0': ' ',
  '\u200B': '',
  '\uFEFF': '',
  '\t': '  ',
};

export function sanitizeForPdfFont(raw: string, stats: { replaced: number }): string {
  let out = '';
  for (const ch of raw) {
    if (ch in CHAR_REPLACEMENTS) {
      out += CHAR_REPLACEMENTS[ch];
      continue;
    }
    const code = ch.codePointAt(0) ?? 0;
    // Standard PDF WinAnsi safe printable ASCII + Latin-1 subset
    if ((code >= 0x20 && code <= 0x7e) || (code >= 0xa1 && code <= 0xff)) {
      out += ch;
    } else if (code === 0x0a || code === 0x0d) {
      out += ' ';
    } else {
      out += '?';
      stats.replaced += 1;
    }
  }
  return out;
}

export async function embedMarkdownFonts(
  doc: PDFDocument,
  StandardFonts: typeof import('pdf-lib').StandardFonts
): Promise<FontSet> {
  return {
    regular: await doc.embedFont(StandardFonts.Helvetica),
    bold: await doc.embedFont(StandardFonts.HelveticaBold),
    italic: await doc.embedFont(StandardFonts.HelveticaOblique),
    boldItalic: await doc.embedFont(StandardFonts.HelveticaBoldOblique),
    code: await doc.embedFont(StandardFonts.Courier),
  };
}

export function flattenInlinesToTokens(
  inlines: MdInline[],
  parentBold: boolean,
  parentItalic: boolean,
  parentUrl?: string
): StyledToken[] {
  const tokens: StyledToken[] = [];

  for (const node of inlines) {
    if (node.type === 'text') {
      const variant: FontVariant =
        parentBold && parentItalic
          ? 'boldItalic'
          : parentBold
            ? 'bold'
            : parentItalic
              ? 'italic'
              : 'regular';
      tokens.push({ text: node.text, variant, url: parentUrl });
    } else if (node.type === 'code') {
      tokens.push({ text: node.text, variant: 'code', url: parentUrl });
    } else if (node.type === 'bold') {
      tokens.push(...flattenInlinesToTokens(node.children, true, parentItalic, parentUrl));
    } else if (node.type === 'italic') {
      tokens.push(...flattenInlinesToTokens(node.children, parentBold, true, parentUrl));
    } else if (node.type === 'boldItalic') {
      tokens.push(...flattenInlinesToTokens(node.children, true, true, parentUrl));
    } else if (node.type === 'link') {
      const variant: FontVariant =
        parentBold && parentItalic
          ? 'boldItalic'
          : parentBold
            ? 'bold'
            : parentItalic
              ? 'italic'
              : 'regular';
      tokens.push({ text: node.text, variant, url: node.url });
    }
  }

  return tokens;
}

export function wrapStyledTokens(
  tokens: StyledToken[],
  size: number,
  maxWidth: number,
  fonts: FontSet,
  stats: { replaced: number }
): WrappedLine[] {
  const wordPieces: Array<{ text: string; variant: FontVariant; url?: string }> = [];

  for (const tok of tokens) {
    const safe = sanitizeForPdfFont(tok.text, stats);
    // Split preserving whitespace runs so styling & spacing stay accurate
    const parts = safe.split(/(\s+)/);
    for (const part of parts) {
      if (part.length === 0) continue;
      wordPieces.push({ text: part, variant: tok.variant, url: tok.url });
    }
  }

  const lines: WrappedLine[] = [];
  let currentSegments: PlacedSegment[] = [];
  let currentWidth = 0;

  const pushLine = () => {
    // Trim trailing whitespace on wrapped line
    while (currentSegments.length > 0) {
      const last = currentSegments[currentSegments.length - 1];
      if (!last.text.trim()) {
        currentWidth -= last.width;
        currentSegments.pop();
      } else {
        break;
      }
    }
    lines.push({ segments: currentSegments, width: currentWidth });
    currentSegments = [];
    currentWidth = 0;
  };

  for (const piece of wordPieces) {
    const font = fonts[piece.variant];
    const drawSize = piece.variant === 'code' ? Math.max(8, size * 0.9) : size;
    const isSpace = /^\s+$/.test(piece.text);

    // Skip leading whitespace at the start of a wrapped line
    if (isSpace && currentSegments.length === 0) continue;

    const pieceWidth = font.widthOfTextAtSize(piece.text, drawSize);
    if (currentWidth + pieceWidth <= maxWidth || currentSegments.length === 0) {
      if (pieceWidth > maxWidth && currentSegments.length === 0) {
        // Break a single very long word/URL cleanly
        let chunk = '';
        let chunkW = 0;
        for (const ch of piece.text) {
          const cw = font.widthOfTextAtSize(ch, drawSize);
          if (chunk && chunkW + cw > maxWidth) {
            currentSegments.push({
              text: chunk,
              variant: piece.variant,
              width: chunkW,
              url: piece.url,
            });
            currentWidth += chunkW;
            pushLine();
            chunk = ch;
            chunkW = cw;
          } else {
            chunk += ch;
            chunkW += cw;
          }
        }
        if (chunk) {
          currentSegments.push({
            text: chunk,
            variant: piece.variant,
            width: chunkW,
            url: piece.url,
          });
          currentWidth += chunkW;
        }
      } else {
        currentSegments.push({
          text: piece.text,
          variant: piece.variant,
          width: pieceWidth,
          url: piece.url,
        });
        currentWidth += pieceWidth;
      }
    } else {
      pushLine();
      if (!isSpace) {
        currentSegments.push({
          text: piece.text,
          variant: piece.variant,
          width: pieceWidth,
          url: piece.url,
        });
        currentWidth += pieceWidth;
      }
    }
  }

  if (currentSegments.length > 0 || lines.length === 0) {
    pushLine();
  }

  return lines;
}

export function wrapCodeLine(
  rawLine: string,
  fontSize: number,
  maxWidth: number,
  fonts: FontSet,
  stats: { replaced: number }
): string[] {
  const safe = sanitizeForPdfFont(rawLine, stats);
  if (!safe) return [''];
  const result: string[] = [];
  let current = '';
  let width = 0;
  for (const ch of safe) {
    const cw = fonts.code.widthOfTextAtSize(ch, fontSize);
    if (current && width + cw > maxWidth) {
      result.push(current);
      current = ch;
      width = cw;
    } else {
      current += ch;
      width += cw;
    }
  }
  if (current || result.length === 0) {
    result.push(current);
  }
  return result;
}

export function addLinkAnnotation(
  ctx: PdfFlowContext,
  targetPage: PDFPage,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  url: string
): void {
  const { doc, PDFName, PDFString } = ctx;
  const linkAnnot = doc.context.obj({
    Type: PDFName.of('Annot'),
    Subtype: PDFName.of('Link'),
    Rect: [x1, y1, x2, y2],
    Border: [0, 0, 0],
    A: {
      Type: PDFName.of('Action'),
      S: PDFName.of('URI'),
      URI: PDFString.of(url),
    },
  });
  const ref = doc.context.register(linkAnnot);
  const existingAnnots = targetPage.node.Annots();
  if (existingAnnots) {
    existingAnnots.push(ref);
  } else {
    targetPage.node.set(PDFName.of('Annots'), doc.context.obj([ref]));
  }
}

export function addNewPage(ctx: PdfFlowContext): void {
  ctx.page = ctx.doc.addPage([ctx.pageW, ctx.pageH]);
  ctx.pages.push(ctx.page);
  ctx.cursorY = ctx.pageH - ctx.margin;
}

export function ensureSpace(ctx: PdfFlowContext, needed: number): void {
  if (ctx.cursorY - needed < ctx.bottomLimit) {
    addNewPage(ctx);
  }
}

export function drawWrappedLines(
  ctx: PdfFlowContext,
  lines: WrappedLine[],
  startX: number,
  size: number,
  lineHeight: number,
  defaultColor: RGB = ctx.colors.textColor
): void {
  for (const line of lines) {
    ensureSpace(ctx, lineHeight);
    const baselineY = ctx.cursorY - size;
    let x = startX;

    for (const seg of line.segments) {
      const font = ctx.fonts[seg.variant];
      const drawSize = seg.variant === 'code' ? Math.max(8, size * 0.9) : size;
      if (seg.variant === 'code') {
        ctx.page.drawRectangle({
          x: x - 1,
          y: baselineY - 2,
          width: seg.width + 2,
          height: drawSize + 4,
          color: ctx.colors.codeBg,
        });
      }
      const drawColor = seg.url ? ctx.colors.linkColor : defaultColor;
      ctx.page.drawText(seg.text, {
        x,
        y: baselineY,
        size: drawSize,
        font,
        color: drawColor,
      });
      if (seg.url && seg.text.trim().length > 0) {
        ctx.page.drawLine({
          start: { x, y: baselineY - 1.2 },
          end: { x: x + seg.width, y: baselineY - 1.2 },
          thickness: 0.6,
          color: ctx.colors.linkColor,
        });
        addLinkAnnotation(
          ctx,
          ctx.page,
          x,
          baselineY - 2,
          x + seg.width,
          baselineY + drawSize,
          seg.url
        );
      }
      x += seg.width;
    }

    ctx.cursorY -= lineHeight;
  }
}
