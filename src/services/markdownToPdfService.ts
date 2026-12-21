import { ToolkitError } from '../lib/errors';
import { loadPdfLib, type PdfOutputFile } from './pdfService';

export type MdInline =
  | { type: 'text'; text: string }
  | { type: 'bold'; children: MdInline[] }
  | { type: 'italic'; children: MdInline[] }
  | { type: 'boldItalic'; children: MdInline[] }
  | { type: 'code'; text: string }
  | { type: 'link'; text: string; url: string };

export interface MdListItem {
  depth: number;
  inlines: MdInline[];
}

export type MdBlock =
  | { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; inlines: MdInline[] }
  | { type: 'paragraph'; inlines: MdInline[] }
  | { type: 'list'; ordered: boolean; items: MdListItem[] }
  | { type: 'codeBlock'; language: string; code: string }
  | { type: 'blockquote'; inlines: MdInline[] }
  | { type: 'hr' };

export type MarkdownPageSize = 'a4' | 'letter';
export type MarkdownMarginPreset = 'narrow' | 'normal' | 'wide';

export interface MarkdownToPdfOptions {
  pageSize: MarkdownPageSize;
  marginPreset: MarkdownMarginPreset;
  fontSize: number;
  pageNumbers: boolean;
  outputFilename?: string;
}

export interface MarkdownToPdfResult extends PdfOutputFile {
  replacedUnsupportedChars: number;
}

const PAGE_DIMENSIONS: Record<MarkdownPageSize, [number, number]> = {
  a4: [595.28, 841.89],
  letter: [612, 792],
};

const MARGIN_POINTS: Record<MarkdownMarginPreset, number> = {
  narrow: 36,
  normal: 54,
  wide: 72,
};

export function sanitizeSafeUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    const protocol = parsed.protocol.toLowerCase();
    if (protocol === 'http:' || protocol === 'https:' || protocol === 'mailto:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function parseInlineMarkdown(input: string): MdInline[] {
  const nodes: MdInline[] = [];
  let i = 0;
  let buffer = '';

  const flushBuffer = () => {
    if (buffer.length > 0) {
      nodes.push({ type: 'text', text: buffer });
      buffer = '';
    }
  };

  while (i < input.length) {
    // Inline code: `code`
    if (input[i] === '`') {
      const end = input.indexOf('`', i + 1);
      if (end > i + 1) {
        flushBuffer();
        nodes.push({ type: 'code', text: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    // Link: [label](url)
    if (input[i] === '[') {
      const closeBracket = input.indexOf(']', i + 1);
      if (closeBracket > i && input[closeBracket + 1] === '(') {
        const closeParen = input.indexOf(')', closeBracket + 2);
        if (closeParen > closeBracket + 2) {
          const label = input.slice(i + 1, closeBracket);
          const rawUrl = input.slice(closeBracket + 2, closeParen);
          const safeUrl = sanitizeSafeUrl(rawUrl);
          flushBuffer();
          if (safeUrl) {
            nodes.push({ type: 'link', text: label || safeUrl, url: safeUrl });
          } else {
            nodes.push({ type: 'text', text: label || rawUrl });
          }
          i = closeParen + 1;
          continue;
        }
      }
    }

    // Bold + Italic: ***text*** or ___text___
    if (input.startsWith('***', i) || input.startsWith('___', i)) {
      const marker = input.slice(i, i + 3);
      const end = input.indexOf(marker, i + 3);
      if (end > i + 3) {
        flushBuffer();
        nodes.push({
          type: 'boldItalic',
          children: parseInlineMarkdown(input.slice(i + 3, end)),
        });
        i = end + 3;
        continue;
      }
    }

    // Bold: **text** or __text__
    if (input.startsWith('**', i) || input.startsWith('__', i)) {
      const marker = input.slice(i, i + 2);
      const end = input.indexOf(marker, i + 2);
      if (end > i + 2) {
        flushBuffer();
        nodes.push({
          type: 'bold',
          children: parseInlineMarkdown(input.slice(i + 2, end)),
        });
        i = end + 2;
        continue;
      }
    }

    // Italic: *text* or _text_
    if (input[i] === '*' || input[i] === '_') {
      const marker = input[i];
      // Avoid matching underscore inside words (e.g. foo_bar_baz)
      const prevChar = i > 0 ? input[i - 1] : ' ';
      const nextChar = i + 1 < input.length ? input[i + 1] : ' ';
      const validOpen =
        nextChar !== ' ' &&
        (marker === '*' || /[\s([{"']/.test(prevChar));
      if (validOpen) {
        const end = input.indexOf(marker, i + 1);
        if (end > i + 1 && input[end - 1] !== ' ') {
          const afterEnd = end + 1 < input.length ? input[end + 1] : ' ';
          const validClose = marker === '*' || /[\s)\]}.,;:!?"']/.test(afterEnd);
          if (validClose) {
            flushBuffer();
            nodes.push({
              type: 'italic',
              children: parseInlineMarkdown(input.slice(i + 1, end)),
            });
            i = end + 1;
            continue;
          }
        }
      }
    }

    buffer += input[i];
    i += 1;
  }

  flushBuffer();
  return nodes;
}

export function parseMarkdown(source: string): MdBlock[] {
  const normalized = source.replace(/\r\n?/g, '\n');
  const lines = normalized.split('\n');
  const blocks: MdBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block ```lang
    const fenceMatch = /^```(.*)$/.exec(trimmed);
    if (fenceMatch) {
      const language = fenceMatch[1].trim();
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      blocks.push({
        type: 'codeBlock',
        language,
        code: codeLines.join('\n'),
      });
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed.replace(/\s+/g, ''))) {
      blocks.push({ type: 'hr' });
      i += 1;
      continue;
    }

    // Heading (# .. ######)
    const headingMatch = /^(#{1,6})\s+(.*)$/.exec(trimmed);
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3 | 4 | 5 | 6;
      const text = headingMatch[2].replace(/\s+#+\s*$/, '').trim();
      blocks.push({
        type: 'heading',
        level,
        inlines: parseInlineMarkdown(text),
      });
      i += 1;
      continue;
    }

    // Blockquote (> ...)
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      blocks.push({
        type: 'blockquote',
        inlines: parseInlineMarkdown(quoteLines.join(' ')),
      });
      continue;
    }

    // Unordered list (-, *, +)
    const ulMatch = /^(\s*)[-*+]\s+(.*)$/.exec(rawLine);
    if (ulMatch) {
      const items: MdListItem[] = [];
      while (i < lines.length) {
        const m = /^(\s*)[-*+]\s+(.*)$/.exec(lines[i]);
        if (!m) break;
        const depth = Math.min(3, Math.floor(m[1].replace(/\t/g, '  ').length / 2));
        items.push({ depth, inlines: parseInlineMarkdown(m[2].trim()) });
        i += 1;
      }
      blocks.push({ type: 'list', ordered: false, items });
      continue;
    }

    // Ordered list (1. ...)
    const olMatch = /^(\s*)\d+\.\s+(.*)$/.exec(rawLine);
    if (olMatch) {
      const items: MdListItem[] = [];
      while (i < lines.length) {
        const m = /^(\s*)\d+\.\s+(.*)$/.exec(lines[i]);
        if (!m) break;
        const depth = Math.min(3, Math.floor(m[1].replace(/\t/g, '  ').length / 2));
        items.push({ depth, inlines: parseInlineMarkdown(m[2].trim()) });
        i += 1;
      }
      blocks.push({ type: 'list', ordered: true, items });
      continue;
    }

    // Paragraph (collect consecutive non-blank, non-block lines)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const candidate = lines[i];
      const ct = candidate.trim();
      if (
        !ct ||
        ct.startsWith('```') ||
        ct.startsWith('>') ||
        /^#{1,6}\s+/.test(ct) ||
        /^(\s*)[-*+]\s+/.test(candidate) ||
        /^(\s*)\d+\.\s+/.test(candidate) ||
        /^(-{3,}|\*{3,}|_{3,})$/.test(ct.replace(/\s+/g, ''))
      ) {
        break;
      }
      paraLines.push(ct);
      i += 1;
    }
    if (paraLines.length > 0) {
      blocks.push({
        type: 'paragraph',
        inlines: parseInlineMarkdown(paraLines.join(' ')),
      });
    }
  }

  return blocks;
}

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

function sanitizeForPdfFont(
  raw: string,
  stats: { replaced: number }
): string {
  let out = '';
  for (const ch of raw) {
    if (ch in CHAR_REPLACEMENTS) {
      out += CHAR_REPLACEMENTS[ch];
      continue;
    }
    const code = ch.codePointAt(0) ?? 0;
    // Standard PDF WinAnsi safe printable ASCII + Latin-1 subset
    if (
      (code >= 0x20 && code <= 0x7e) ||
      (code >= 0xa1 && code <= 0xff)
    ) {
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

type FontVariant = 'regular' | 'bold' | 'italic' | 'boldItalic' | 'code';

interface StyledToken {
  text: string;
  variant: FontVariant;
  url?: string;
}

function flattenInlinesToTokens(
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

interface PlacedSegment {
  text: string;
  variant: FontVariant;
  width: number;
  url?: string;
}

interface WrappedLine {
  segments: PlacedSegment[];
  width: number;
}

export async function markdownToPdf(
  markdown: string,
  options: MarkdownToPdfOptions
): Promise<MarkdownToPdfResult> {
  const trimmed = markdown.trim();
  if (!trimmed) {
    throw new ToolkitError('INVALID_FILE', 'Please enter or upload some Markdown content first.');
  }

  const blocks = parseMarkdown(markdown);
  if (blocks.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'No readable Markdown content was found.');
  }

  const { PDFDocument, StandardFonts, rgb, PDFName, PDFString } = await loadPdfLib();
  const doc = await PDFDocument.create();

  const fonts = {
    regular: await doc.embedFont(StandardFonts.Helvetica),
    bold: await doc.embedFont(StandardFonts.HelveticaBold),
    italic: await doc.embedFont(StandardFonts.HelveticaOblique),
    boldItalic: await doc.embedFont(StandardFonts.HelveticaBoldOblique),
    code: await doc.embedFont(StandardFonts.Courier),
  };

  const [pageW, pageH] = PAGE_DIMENSIONS[options.pageSize];
  const margin = MARGIN_POINTS[options.marginPreset];
  const contentW = pageW - margin * 2;
  const baseFontSize = Math.max(9, Math.min(14, options.fontSize));
  const stats = { replaced: 0 };

  const textColor = rgb(0.11, 0.13, 0.16);
  const mutedColor = rgb(0.42, 0.45, 0.5);
  const linkColor = rgb(0.11, 0.36, 0.78);
  const codeBg = rgb(0.95, 0.96, 0.97);
  const codeBorder = rgb(0.84, 0.86, 0.9);
  const ruleColor = rgb(0.82, 0.84, 0.88);
  const quoteBarColor = rgb(0.68, 0.72, 0.78);

  const pages: Array<ReturnType<typeof doc.addPage>> = [];
  let page = doc.addPage([pageW, pageH]);
  pages.push(page);
  let cursorY = pageH - margin;
  const bottomLimit = margin + (options.pageNumbers ? 18 : 0);

  const addNewPage = () => {
    page = doc.addPage([pageW, pageH]);
    pages.push(page);
    cursorY = pageH - margin;
  };

  const ensureSpace = (needed: number) => {
    if (cursorY - needed < bottomLimit) {
      addNewPage();
    }
  };

  const addLinkAnnotation = (
    targetPage: ReturnType<typeof doc.addPage>,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    url: string
  ) => {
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
  };

  const wrapStyledTokens = (
    tokens: StyledToken[],
    size: number,
    maxWidth: number
  ): WrappedLine[] => {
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
              currentSegments.push({ text: chunk, variant: piece.variant, width: chunkW, url: piece.url });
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
            currentSegments.push({ text: chunk, variant: piece.variant, width: chunkW, url: piece.url });
            currentWidth += chunkW;
          }
        } else {
          currentSegments.push({ text: piece.text, variant: piece.variant, width: pieceWidth, url: piece.url });
          currentWidth += pieceWidth;
        }
      } else {
        pushLine();
        if (!isSpace) {
          currentSegments.push({ text: piece.text, variant: piece.variant, width: pieceWidth, url: piece.url });
          currentWidth += pieceWidth;
        }
      }
    }

    if (currentSegments.length > 0 || lines.length === 0) {
      pushLine();
    }

    return lines;
  };

  const drawWrappedLines = (
    lines: WrappedLine[],
    startX: number,
    size: number,
    lineHeight: number,
    defaultColor = textColor
  ) => {
    for (const line of lines) {
      ensureSpace(lineHeight);
      const baselineY = cursorY - size;
      let x = startX;

      for (const seg of line.segments) {
        const font = fonts[seg.variant];
        const drawSize = seg.variant === 'code' ? Math.max(8, size * 0.9) : size;
        if (seg.variant === 'code') {
          page.drawRectangle({
            x: x - 1,
            y: baselineY - 2,
            width: seg.width + 2,
            height: drawSize + 4,
            color: codeBg,
          });
        }
        const drawColor = seg.url ? linkColor : defaultColor;
        page.drawText(seg.text, {
          x,
          y: baselineY,
          size: drawSize,
          font,
          color: drawColor,
        });
        if (seg.url && seg.text.trim().length > 0) {
          page.drawLine({
            start: { x, y: baselineY - 1.2 },
            end: { x: x + seg.width, y: baselineY - 1.2 },
            thickness: 0.6,
            color: linkColor,
          });
          addLinkAnnotation(page, x, baselineY - 2, x + seg.width, baselineY + drawSize, seg.url);
        }
        x += seg.width;
      }

      cursorY -= lineHeight;
    }
  };

  const wrapCodeLine = (rawLine: string, fontSize: number, maxWidth: number): string[] => {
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
  };

  for (let bIdx = 0; bIdx < blocks.length; bIdx += 1) {
    const block = blocks[bIdx];

    if (block.type === 'heading') {
      const scales: Record<number, number> = {
        1: 2.0,
        2: 1.55,
        3: 1.3,
        4: 1.15,
        5: 1.05,
        6: 1.0,
      };
      const hSize = Math.round(baseFontSize * scales[block.level] * 10) / 10;
      const lineHeight = hSize * 1.28;
      const spaceBefore = bIdx === 0 ? 0 : block.level <= 2 ? 14 : 10;
      const spaceAfter = block.level === 1 ? 8 : 5;

      const tokens = flattenInlinesToTokens(block.inlines, true, false);
      const lines = wrapStyledTokens(tokens, hSize, contentW);

      ensureSpace(spaceBefore + lineHeight * Math.min(lines.length, 2));
      cursorY -= spaceBefore;
      drawWrappedLines(lines, margin, hSize, lineHeight);
      if (block.level === 1) {
        cursorY -= 2;
        page.drawLine({
          start: { x: margin, y: cursorY },
          end: { x: pageW - margin, y: cursorY },
          thickness: 0.75,
          color: ruleColor,
        });
        cursorY -= 4;
      }
      cursorY -= spaceAfter;
      continue;
    }

    if (block.type === 'paragraph') {
      const lineHeight = baseFontSize * 1.48;
      const tokens = flattenInlinesToTokens(block.inlines, false, false);
      const lines = wrapStyledTokens(tokens, baseFontSize, contentW);
      drawWrappedLines(lines, margin, baseFontSize, lineHeight);
      cursorY -= 7;
      continue;
    }

    if (block.type === 'blockquote') {
      const lineHeight = baseFontSize * 1.45;
      const indent = 14;
      const tokens = flattenInlinesToTokens(block.inlines, false, true);
      const lines = wrapStyledTokens(tokens, baseFontSize, contentW - indent);
      const blockH = lines.length * lineHeight;
      ensureSpace(Math.min(blockH, lineHeight * 2));

      const topY = cursorY;
      for (const line of lines) {
        if (cursorY - lineHeight < bottomLimit) {
          addNewPage();
        }
        const barTop = cursorY;
        drawWrappedLines([line], margin + indent, baseFontSize, lineHeight, mutedColor);
        page.drawLine({
          start: { x: margin + 3, y: barTop - 1 },
          end: { x: margin + 3, y: cursorY + 2 },
          thickness: 2,
          color: quoteBarColor,
        });
      }
      if (topY > cursorY) {
        cursorY -= 7;
      }
      continue;
    }

    if (block.type === 'list') {
      const lineHeight = baseFontSize * 1.44;
      for (let idx = 0; idx < block.items.length; idx += 1) {
        const item = block.items[idx];
        const indentX = margin + item.depth * 16;
        const marker = block.ordered ? `${idx + 1}.` : '-';
        const markerW = Math.max(12, fonts.regular.widthOfTextAtSize(`${marker} `, baseFontSize) + 2);
        const tokens = flattenInlinesToTokens(item.inlines, false, false);
        const lines = wrapStyledTokens(tokens, baseFontSize, Math.max(40, contentW - item.depth * 16 - markerW));

        ensureSpace(lineHeight);
        page.drawText(marker, {
          x: indentX + 2,
          y: cursorY - baseFontSize,
          size: baseFontSize,
          font: fonts.regular,
          color: mutedColor,
        });
        drawWrappedLines(lines, indentX + markerW, baseFontSize, lineHeight);
        cursorY -= 2;
      }
      cursorY -= 6;
      continue;
    }

    if (block.type === 'codeBlock') {
      const codeFontSize = Math.max(8, baseFontSize - 1.5);
      const codeLineH = codeFontSize * 1.42;
      const padX = 10;
      const padY = 8;
      const rawLines = block.code.split('\n');
      const wrapped: string[] = [];
      for (const rl of rawLines) {
        wrapped.push(...wrapCodeLine(rl, codeFontSize, contentW - padX * 2));
      }

      let lineIdx = 0;
      while (lineIdx < wrapped.length) {
        const availableH = cursorY - bottomLimit - padY * 2;
        if (availableH < codeLineH) {
          addNewPage();
          continue;
        }
        const maxLinesHere = Math.max(1, Math.floor(availableH / codeLineH));
        const chunk = wrapped.slice(lineIdx, lineIdx + maxLinesHere);
        const boxH = chunk.length * codeLineH + padY * 2;

        page.drawRectangle({
          x: margin,
          y: cursorY - boxH,
          width: contentW,
          height: boxH,
          color: codeBg,
          borderColor: codeBorder,
          borderWidth: 0.75,
        });

        let ty = cursorY - padY - codeFontSize;
        for (const cl of chunk) {
          page.drawText(cl, {
            x: margin + padX,
            y: ty,
            size: codeFontSize,
            font: fonts.code,
            color: textColor,
          });
          ty -= codeLineH;
        }

        cursorY -= boxH + 8;
        lineIdx += chunk.length;
      }
      continue;
    }

    if (block.type === 'hr') {
      ensureSpace(16);
      cursorY -= 6;
      page.drawLine({
        start: { x: margin, y: cursorY },
        end: { x: pageW - margin, y: cursorY },
        thickness: 0.75,
        color: ruleColor,
      });
      cursorY -= 10;
    }
  }

  if (options.pageNumbers) {
    const total = pages.length;
    for (let p = 0; p < total; p += 1) {
      const label = `Page ${p + 1} of ${total}`;
      const labelSize = 9;
      const w = fonts.regular.widthOfTextAtSize(label, labelSize);
      pages[p].drawText(label, {
        x: (pageW - w) / 2,
        y: Math.max(18, margin - 26),
        size: labelSize,
        font: fonts.regular,
        color: mutedColor,
      });
    }
  }

  const pdfBytes = await doc.save();
  const safeCopy = new Uint8Array(pdfBytes.byteLength);
  safeCopy.set(pdfBytes);

  const cleaned = (options.outputFilename ?? '').trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
  const baseName = cleaned.replace(/\.pdf$/i, '').trim() || 'markdown-document';
  const outputName = `${baseName}.pdf`;

  return {
    name: outputName,
    blob: new Blob([safeCopy.buffer], { type: 'application/pdf' }),
    pageCount: pages.length,
    replacedUnsupportedChars: stats.replaced,
  };
}
