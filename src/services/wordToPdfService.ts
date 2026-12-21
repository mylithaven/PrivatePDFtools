import type { PDFFont, PDFImage, PDFPage } from 'pdf-lib';
import { ToolkitError, normalizeError } from '../lib/errors';
import { loadPdfLib, type PdfOutputFile } from './pdfService';

export type WordToPdfPageSize = 'a4' | 'letter';

export interface WordToPdfOptions {
  pageSize?: WordToPdfPageSize;
  marginPt?: number;
  baseFontSize?: number;
  outputFilename?: string;
}

export interface WordToPdfStats {
  headings: number;
  paragraphs: number;
  lists: number;
  tables: number;
  images: number;
  skippedImages: number;
  replacedCharacters: number;
}

export interface WordToPdfResult extends PdfOutputFile {
  stats: WordToPdfStats;
  warnings: string[];
}

interface ExtractedImage {
  bytes: Uint8Array;
  contentType: string;
}

interface TextStyle {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strike: boolean;
  code: boolean;
  link: boolean;
  size: number;
}

interface InlineRun {
  kind: 'text';
  text: string;
  style: TextStyle;
}

interface InlineBreak {
  kind: 'break';
}

interface InlineImage {
  kind: 'image';
  src: string;
}

type InlineNode = InlineRun | InlineBreak | InlineImage;

type BlockNode =
  | { kind: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; inlines: InlineNode[] }
  | { kind: 'paragraph'; inlines: InlineNode[]; isQuote?: boolean; isPre?: boolean }
  | { kind: 'list'; ordered: boolean; start: number; items: ListItemNode[]; depth: number }
  | { kind: 'table'; rows: TableRowNode[]; hasHeader: boolean }
  | { kind: 'image'; src: string }
  | { kind: 'hr' };

interface ListItemNode {
  blocks: BlockNode[];
}

interface TableCellNode {
  blocks: BlockNode[];
  isHeader: boolean;
  colSpan: number;
}

interface TableRowNode {
  cells: TableCellNode[];
  isHeaderRow: boolean;
}

interface FontSet {
  regular: PDFFont;
  bold: PDFFont;
  italic: PDFFont;
  boldItalic: PDFFont;
  mono: PDFFont;
}

interface WrappedSegment {
  text: string;
  font: PDFFont;
  style: TextStyle;
  width: number;
}

interface WrappedLine {
  segments: WrappedSegment[];
  width: number;
  maxSize: number;
}

const PAGE_DIMENSIONS: Record<WordToPdfPageSize, [number, number]> = {
  a4: [595.28, 841.89],
  letter: [612, 792],
};

const HEADING_SCALES: Record<1 | 2 | 3 | 4 | 5 | 6, number> = {
  1: 1.85,
  2: 1.5,
  3: 1.25,
  4: 1.12,
  5: 1.04,
  6: 0.96,
};

const IMAGE_TOKEN_PREFIX = 'docx-img://';

let mammothPromise: Promise<typeof import('mammoth')> | null = null;

async function loadMammoth(): Promise<typeof import('mammoth')> {
  if (!mammothPromise) {
    mammothPromise = import('mammoth').then((mod) => {
      const maybeDefault = (mod as { default?: typeof import('mammoth') }).default;
      return maybeDefault && typeof maybeDefault.convertToHtml === 'function' ? maybeDefault : mod;
    });
  }
  return mammothPromise;
}

function getBaseFilename(filename: string): string {
  const withoutExt = filename.replace(/\.docx$/i, '').trim();
  const safe = withoutExt.replace(/[<>:"/\\|?*\x00-\x1f]/g, '').trim();
  return safe || 'document';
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
    .replace(/[\u200B-\u200D\uFEFF]/g, '');
}

function sanitizeText(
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

function pickFont(style: TextStyle, fonts: FontSet): PDFFont {
  if (style.code) return fonts.mono;
  if (style.bold && style.italic) return fonts.boldItalic;
  if (style.bold) return fonts.bold;
  if (style.italic) return fonts.italic;
  return fonts.regular;
}

function defaultStyle(size: number, overrides: Partial<TextStyle> = {}): TextStyle {
  return {
    bold: false,
    italic: false,
    underline: false,
    strike: false,
    code: false,
    link: false,
    size,
    ...overrides,
  };
}

function collectInlines(
  parent: Node,
  style: TextStyle,
  preserveWhitespace = false
): InlineNode[] {
  const result: InlineNode[] = [];

  const pushText = (raw: string, nextStyle: TextStyle) => {
    if (!raw) return;
    let text = raw;
    if (!preserveWhitespace) {
      text = text.replace(/\s+/g, ' ');
    }
    if (!text) return;
    const prev = result[result.length - 1];
    if (
      prev &&
      prev.kind === 'text' &&
      prev.style.bold === nextStyle.bold &&
      prev.style.italic === nextStyle.italic &&
      prev.style.underline === nextStyle.underline &&
      prev.style.strike === nextStyle.strike &&
      prev.style.code === nextStyle.code &&
      prev.style.link === nextStyle.link &&
      prev.style.size === nextStyle.size
    ) {
      prev.text += text;
    } else {
      result.push({ kind: 'text', text, style: { ...nextStyle } });
    }
  };

  const walk = (node: Node, currentStyle: TextStyle) => {
    if (node.nodeType === Node.TEXT_NODE) {
      pushText(node.textContent ?? '', currentStyle);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as Element;
    const tag = el.tagName.toLowerCase();

    if (tag === 'br') {
      result.push({ kind: 'break' });
      return;
    }
    if (tag === 'img') {
      const src = el.getAttribute('src') ?? '';
      if (src.startsWith(IMAGE_TOKEN_PREFIX)) {
        result.push({ kind: 'image', src });
      }
      return;
    }

    const nextStyle: TextStyle = { ...currentStyle };
    if (tag === 'strong' || tag === 'b') nextStyle.bold = true;
    if (tag === 'em' || tag === 'i') nextStyle.italic = true;
    if (tag === 'u') nextStyle.underline = true;
    if (tag === 's' || tag === 'del' || tag === 'strike') nextStyle.strike = true;
    if (tag === 'code' || tag === 'kbd' || tag === 'samp') {
      nextStyle.code = true;
      nextStyle.size = Math.max(7, currentStyle.size * 0.92);
    }
    if (tag === 'a') {
      nextStyle.link = true;
      nextStyle.underline = true;
    }
    if (tag === 'sup' || tag === 'sub') {
      nextStyle.size = Math.max(6.5, currentStyle.size * 0.78);
    }

    for (const child of Array.from(el.childNodes)) {
      walk(child, nextStyle);
    }
  };

  for (const child of Array.from(parent.childNodes)) {
    walk(child, style);
  }

  // Trim leading/trailing spaces on non-pre inline lists
  if (!preserveWhitespace) {
    while (result.length > 0 && result[0].kind === 'text') {
      const trimmed = result[0].text.replace(/^\s+/, '');
      if (trimmed.length === 0) {
        result.shift();
      } else {
        result[0] = { ...result[0], text: trimmed };
        break;
      }
    }
    while (result.length > 0 && result[result.length - 1].kind === 'text') {
      const last = result[result.length - 1] as InlineRun;
      const trimmed = last.text.replace(/\s+$/, '');
      if (trimmed.length === 0) {
        result.pop();
      } else {
        result[result.length - 1] = { ...last, text: trimmed };
        break;
      }
    }
  }

  return result;
}

function hasVisibleInlines(inlines: InlineNode[]): boolean {
  return inlines.some((n) => (n.kind === 'text' ? n.text.trim().length > 0 : true));
}

function parseTable(tableEl: Element, baseSize: number): BlockNode | null {
  const rows: TableRowNode[] = [];
  let hasHeader = false;

  const rowEls: Array<{ el: Element; inHead: boolean }> = [];
  for (const child of Array.from(tableEl.children)) {
    const tag = child.tagName.toLowerCase();
    if (tag === 'tr') {
      rowEls.push({ el: child, inHead: false });
    } else if (tag === 'thead' || tag === 'tbody' || tag === 'tfoot') {
      const inHead = tag === 'thead';
      for (const grand of Array.from(child.children)) {
        if (grand.tagName.toLowerCase() === 'tr') {
          rowEls.push({ el: grand, inHead });
        }
      }
    }
  }

  for (const { el: tr, inHead } of rowEls) {
    const cells: TableCellNode[] = [];
    let allHeaderCells = true;

    for (const cellEl of Array.from(tr.children)) {
      const cellTag = cellEl.tagName.toLowerCase();
      if (cellTag !== 'td' && cellTag !== 'th') continue;
      const isHeader = inHead || cellTag === 'th';
      if (!isHeader) allHeaderCells = false;
      const rawSpan = Number(cellEl.getAttribute('colspan') ?? '1');
      const colSpan = Number.isFinite(rawSpan) && rawSpan >= 1 ? Math.min(20, Math.floor(rawSpan)) : 1;
      const blocks = parseBlocksFromElement(cellEl, Math.max(8, baseSize * 0.92), 0);
      cells.push({ blocks, isHeader, colSpan });
    }

    if (cells.length > 0) {
      const isHeaderRow = inHead || (rows.length === 0 && allHeaderCells);
      if (isHeaderRow) hasHeader = true;
      rows.push({ cells, isHeaderRow });
    }
  }

  return rows.length > 0 ? { kind: 'table', rows, hasHeader } : null;
}

function parseList(listEl: Element, ordered: boolean, baseSize: number, depth: number): BlockNode | null {
  const startRaw = Number(listEl.getAttribute('start') ?? '1');
  const start = Number.isFinite(startRaw) && startRaw >= 0 ? Math.floor(startRaw) : 1;
  const items: ListItemNode[] = [];

  for (const child of Array.from(listEl.children)) {
    if (child.tagName.toLowerCase() !== 'li') continue;
    const blocks = parseBlocksFromElement(child, baseSize, depth + 1);
    if (blocks.length > 0) {
      items.push({ blocks });
    }
  }

  return items.length > 0 ? { kind: 'list', ordered, start, items, depth } : null;
}

function isBlockTag(tag: string): boolean {
  return (
    tag === 'h1' ||
    tag === 'h2' ||
    tag === 'h3' ||
    tag === 'h4' ||
    tag === 'h5' ||
    tag === 'h6' ||
    tag === 'p' ||
    tag === 'ul' ||
    tag === 'ol' ||
    tag === 'table' ||
    tag === 'blockquote' ||
    tag === 'pre' ||
    tag === 'hr' ||
    tag === 'div' ||
    tag === 'section' ||
    tag === 'article'
  );
}

function parseBlocksFromElement(container: Element, baseSize: number, listDepth: number): BlockNode[] {
  const blocks: BlockNode[] = [];
  let inlineBuffer: Node[] = [];

  const flushInlineBuffer = () => {
    if (inlineBuffer.length === 0) return;
    const wrapper = container.ownerDocument.createElement('span');
    for (const node of inlineBuffer) {
      wrapper.appendChild(node.cloneNode(true));
    }
    inlineBuffer = [];
    const inlines = collectInlines(wrapper, defaultStyle(baseSize));
    if (hasVisibleInlines(inlines)) {
      // Split standalone images out if the paragraph only contains images
      blocks.push({ kind: 'paragraph', inlines });
    }
  };

  for (const child of Array.from(container.childNodes)) {
    if (child.nodeType === Node.TEXT_NODE) {
      inlineBuffer.push(child);
      continue;
    }
    if (child.nodeType !== Node.ELEMENT_NODE) continue;
    const el = child as Element;
    const tag = el.tagName.toLowerCase();

    if (!isBlockTag(tag)) {
      inlineBuffer.push(el);
      continue;
    }

    flushInlineBuffer();

    const headingMatch = /^h([1-6])$/.exec(tag);
    if (headingMatch) {
      const level = Number(headingMatch[1]) as 1 | 2 | 3 | 4 | 5 | 6;
      const size = Math.round(baseSize * HEADING_SCALES[level] * 10) / 10;
      const inlines = collectInlines(el, defaultStyle(size, { bold: true }));
      if (hasVisibleInlines(inlines)) {
        blocks.push({ kind: 'heading', level, inlines });
      }
      continue;
    }

    if (tag === 'p') {
      const inlines = collectInlines(el, defaultStyle(baseSize));
      const onlyImages = inlines.length > 0 && inlines.every((n) => n.kind === 'image');
      if (onlyImages) {
        for (const n of inlines) {
          if (n.kind === 'image') blocks.push({ kind: 'image', src: n.src });
        }
      } else if (hasVisibleInlines(inlines)) {
        blocks.push({ kind: 'paragraph', inlines });
      }
      continue;
    }

    if (tag === 'pre') {
      const text = (el.textContent ?? '').replace(/\r\n?/g, '\n');
      if (text.trim().length > 0) {
        const lines = text.split('\n');
        const inlines: InlineNode[] = [];
        lines.forEach((line, idx) => {
          if (idx > 0) inlines.push({ kind: 'break' });
          inlines.push({
            kind: 'text',
            text: line,
            style: defaultStyle(Math.max(7.5, baseSize * 0.88), { code: true }),
          });
        });
        blocks.push({ kind: 'paragraph', inlines, isPre: true });
      }
      continue;
    }

    if (tag === 'blockquote') {
      const inner = parseBlocksFromElement(el, baseSize, listDepth);
      for (const b of inner) {
        if (b.kind === 'paragraph') {
          blocks.push({ ...b, isQuote: true });
        } else {
          blocks.push(b);
        }
      }
      continue;
    }

    if (tag === 'ul' || tag === 'ol') {
      const list = parseList(el, tag === 'ol', baseSize, listDepth);
      if (list) blocks.push(list);
      continue;
    }

    if (tag === 'table') {
      const table = parseTable(el, baseSize);
      if (table) blocks.push(table);
      continue;
    }

    if (tag === 'hr') {
      blocks.push({ kind: 'hr' });
      continue;
    }

    if (tag === 'div' || tag === 'section' || tag === 'article') {
      blocks.push(...parseBlocksFromElement(el, baseSize, listDepth));
    }
  }

  flushInlineBuffer();
  return blocks;
}

function measureTableColumnWidths(rows: TableRowNode[], totalWidth: number): number[] {
  let maxCols = 1;
  for (const row of rows) {
    const spanSum = row.cells.reduce((sum, cell) => sum + cell.colSpan, 0);
    if (spanSum > maxCols) maxCols = spanSum;
  }

  const weights = new Array<number>(maxCols).fill(8);
  const extractLength = (blocks: BlockNode[]): number => {
    let total = 0;
    for (const block of blocks) {
      if (block.kind === 'paragraph' || block.kind === 'heading') {
        for (const n of block.inlines) {
          if (n.kind === 'text') total += n.text.length;
          else if (n.kind === 'image') total += 18;
        }
      } else if (block.kind === 'list') {
        for (const item of block.items) total += extractLength(item.blocks);
      } else if (block.kind === 'image') {
        total += 18;
      }
    }
    return total;
  };

  for (const row of rows) {
    let colIdx = 0;
    for (const cell of row.cells) {
      const len = Math.max(4, Math.min(80, extractLength(cell.blocks)));
      const perCol = len / cell.colSpan;
      for (let s = 0; s < cell.colSpan && colIdx + s < maxCols; s++) {
        weights[colIdx + s] = Math.max(weights[colIdx + s], Math.sqrt(perCol) * 6);
      }
      colIdx += cell.colSpan;
    }
  }

  const weightSum = weights.reduce((a, b) => a + b, 0) || 1;
  const minColWidth = Math.min(48, totalWidth / maxCols);
  const widths = weights.map((w) => Math.max(minColWidth, (w / weightSum) * totalWidth));
  const currentSum = widths.reduce((a, b) => a + b, 0) || 1;
  return widths.map((w) => (w / currentSum) * totalWidth);
}

async function convertImageToPngBytes(bytes: Uint8Array, contentType: string): Promise<Uint8Array> {
  const safeBytes = new Uint8Array(bytes.byteLength);
  safeBytes.set(bytes);
  const blob = new Blob([safeBytes], { type: contentType || 'application/octet-stream' });

  const renderFromSource = async (
    source: ImageBitmap | HTMLImageElement,
    width: number,
    height: number
  ): Promise<Uint8Array> => {
    const safeW = Math.max(1, Math.round(width));
    const safeH = Math.max(1, Math.round(height));
    const canvas = document.createElement('canvas');
    canvas.width = safeW;
    canvas.height = safeH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not create canvas context.');
    }
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, safeW, safeH);
    ctx.drawImage(source, 0, 0, safeW, safeH);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) => (result ? resolve(result) : reject(new Error('PNG conversion failed.'))),
        'image/png'
      );
    });
    return new Uint8Array(await pngBlob.arrayBuffer());
  };

  if (typeof createImageBitmap === 'function' && contentType !== 'image/svg+xml') {
    const bitmap = await createImageBitmap(blob);
    try {
      return await renderFromSource(bitmap, bitmap.width, bitmap.height);
    } finally {
      bitmap.close();
    }
  }

  const url = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Image decoding failed.'));
      el.src = url;
    });
    return await renderFromSource(img, img.naturalWidth || img.width, img.naturalHeight || img.height);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function convertWordToPdf(
  file: File,
  options: WordToPdfOptions = {},
  onProgress?: (progress: number, message: string) => void
): Promise<WordToPdfResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'Please select a non-empty .docx file.');
  }

  const lowerName = file.name.toLowerCase();
  if (lowerName.endsWith('.doc') && !lowerName.endsWith('.docx')) {
    throw new ToolkitError(
      'UNSUPPORTED_FORMAT',
      'Legacy .doc files are not supported in the browser. Please re-save it as .docx in Word or LibreOffice and try again.'
    );
  }
  if (!lowerName.endsWith('.docx')) {
    throw new ToolkitError('UNSUPPORTED_FORMAT', 'Please choose a valid .docx Word document.');
  }

  try {
    onProgress?.(6, 'Loading Word & PDF engines…');
    const [mammoth, pdfLib] = await Promise.all([loadMammoth(), loadPdfLib()]);
    const { PDFDocument, StandardFonts, rgb } = pdfLib;

    onProgress?.(18, 'Reading .docx file…');
    const arrayBuffer = await file.arrayBuffer();

    const extractedImages = new Map<string, ExtractedImage>();
    let imageCounter = 0;

    let htmlResult: Awaited<ReturnType<typeof mammoth.convertToHtml>>;
    try {
      htmlResult = await mammoth.convertToHtml(
        { arrayBuffer },
        {
          convertImage: mammoth.images.imgElement(async (image) => {
            const rawBuffer = await image.readAsArrayBuffer();
            const token = `${IMAGE_TOKEN_PREFIX}${imageCounter++}`;
            extractedImages.set(token, {
              bytes: new Uint8Array(rawBuffer),
              contentType: (image.contentType || '').toLowerCase(),
            });
            return { src: token };
          }),
        }
      );
    } catch (err) {
      throw new ToolkitError(
        'INVALID_FILE',
        'Could not read this .docx file. It may be corrupted, password-protected, or not a real .docx document.',
        err
      );
    }

    onProgress?.(38, 'Parsing document structure…');
    const parser = new DOMParser();
    const parsedDoc = parser.parseFromString(htmlResult.value || '', 'text/html');

    const baseFontSize = Math.max(8, Math.min(18, options.baseFontSize ?? 11));
    const pageSizeKey: WordToPdfPageSize = options.pageSize ?? 'a4';
    const [pageWidth, pageHeight] = PAGE_DIMENSIONS[pageSizeKey];
    const maxSafeMargin = Math.floor(Math.min(pageWidth, pageHeight) / 3);
    const margin = Math.max(18, Math.min(maxSafeMargin, options.marginPt ?? 48));
    const contentWidth = Math.max(80, pageWidth - margin * 2);
    const contentHeight = Math.max(80, pageHeight - margin * 2);

    const blocks = parseBlocksFromElement(parsedDoc.body, baseFontSize, 0);
    if (blocks.length === 0) {
      throw new ToolkitError(
        'INVALID_FILE',
        'This .docx file does not contain any readable text, tables, or images.'
      );
    }

    const pdfDoc = await PDFDocument.create();
    const fonts: FontSet = {
      regular: await pdfDoc.embedFont(StandardFonts.Helvetica),
      bold: await pdfDoc.embedFont(StandardFonts.HelveticaBold),
      italic: await pdfDoc.embedFont(StandardFonts.HelveticaOblique),
      boldItalic: await pdfDoc.embedFont(StandardFonts.HelveticaBoldOblique),
      mono: await pdfDoc.embedFont(StandardFonts.Courier),
    };

    const stats: WordToPdfStats = {
      headings: 0,
      paragraphs: 0,
      lists: 0,
      tables: 0,
      images: 0,
      skippedImages: 0,
      replacedCharacters: 0,
    };

    const warnings: string[] = [];
    for (const msg of htmlResult.messages) {
      if (msg.type === 'warning' && msg.message && warnings.length < 6) {
        if (!warnings.includes(msg.message)) {
          warnings.push(msg.message);
        }
      }
    }

    // Pre-embed images so table sizing and drawing are synchronous
    onProgress?.(50, 'Embedding images…');
    const embeddedImages = new Map<string, PDFImage>();
    for (const [token, img] of extractedImages.entries()) {
      try {
        let embedded: PDFImage;
        if (img.contentType === 'image/png') {
          embedded = await pdfDoc.embedPng(img.bytes);
        } else if (img.contentType === 'image/jpeg' || img.contentType === 'image/jpg') {
          embedded = await pdfDoc.embedJpg(img.bytes);
        } else {
          const pngBytes = await convertImageToPngBytes(img.bytes, img.contentType);
          embedded = await pdfDoc.embedPng(pngBytes);
        }
        embeddedImages.set(token, embedded);
      } catch {
        stats.skippedImages += 1;
      }
    }

    if (stats.skippedImages > 0) {
      warnings.push(
        `${stats.skippedImages} embedded image${stats.skippedImages === 1 ? ' could' : 's could'} not be converted (for example, WMF/EMF vector art).`
      );
    }

    const wrapInlines = (inlines: InlineNode[], maxWidth: number): WrappedLine[] => {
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
        const safe = sanitizeText(node.text, font, node.style.size, stats);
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
    };

    const drawWrappedLines = (
      targetPage: PDFPage,
      lines: WrappedLine[],
      x: number,
      topY: number,
      lineSpacing: number,
      color = rgb(0.11, 0.11, 0.12)
    ): number => {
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
    };

    const computeScaledImageSize = (
      img: PDFImage,
      maxWidth: number,
      maxHeight: number
    ): { width: number; height: number } => {
      const naturalW = img.width || 1;
      const naturalH = img.height || 1;
      // Word images are commonly 96 DPI (~0.75 pt per px)
      let drawW = naturalW * 0.75;
      let drawH = naturalH * 0.75;
      if (drawW > maxWidth) {
        const scale = maxWidth / drawW;
        drawW *= scale;
        drawH *= scale;
      }
      if (drawH > maxHeight) {
        const scale = maxHeight / drawH;
        drawW *= scale;
        drawH *= scale;
      }
      return { width: Math.max(1, drawW), height: Math.max(1, drawH) };
    };

    const measureCellHeight = (cell: TableCellNode, innerWidth: number, padY: number): number => {
      let height = padY * 2;
      const cellLineSpacing = 1.28;

      const measureBlocks = (list: BlockNode[], width: number): number => {
        let total = 0;
        for (let i = 0; i < list.length; i++) {
          const b = list[i];
          if (b.kind === 'paragraph' || b.kind === 'heading') {
            const effectiveInlines = cell.isHeader
              ? b.inlines.map((n) =>
                  n.kind === 'text' ? { ...n, style: { ...n.style, bold: true } } : n
                )
              : b.inlines;
            const lines = wrapInlines(effectiveInlines, Math.max(20, width));
            total += lines.reduce((sum, l) => sum + l.maxSize * cellLineSpacing, 0);
            const inlineImgs = effectiveInlines.filter((n): n is InlineImage => n.kind === 'image');
            for (const im of inlineImgs) {
              const img = embeddedImages.get(im.src);
              if (img) {
                total += computeScaledImageSize(img, Math.max(20, width), contentHeight * 0.4).height + 4;
              }
            }
          } else if (b.kind === 'image') {
            const img = embeddedImages.get(b.src);
            if (img) {
              total += computeScaledImageSize(img, Math.max(20, width), contentHeight * 0.4).height;
            }
          } else if (b.kind === 'list') {
            for (const item of b.items) {
              total += measureBlocks(item.blocks, Math.max(20, width - 12));
            }
          } else if (b.kind === 'table') {
            total += b.rows.length * (baseFontSize * 1.6);
          }
          if (i < list.length - 1) total += 3;
        }
        return total;
      };

      height += measureBlocks(cell.blocks, innerWidth);
      return Math.max(baseFontSize * 1.6 + padY * 2, height);
    };

    const drawCellContents = (
      targetPage: PDFPage,
      cell: TableCellNode,
      x: number,
      topY: number,
      innerWidth: number
    ) => {
      let yCursor = topY;
      const cellLineSpacing = 1.28;

      const drawList = (list: BlockNode[], xPos: number, width: number) => {
        for (let i = 0; i < list.length; i++) {
          const b = list[i];
          if (b.kind === 'paragraph' || b.kind === 'heading') {
            const effectiveInlines = cell.isHeader
              ? b.inlines.map((n) =>
                  n.kind === 'text' ? { ...n, style: { ...n.style, bold: true } } : n
                )
              : b.inlines;
            const lines = wrapInlines(effectiveInlines, Math.max(20, width));
            if (lines.length > 0 && lines.some((l) => l.segments.length > 0)) {
              yCursor = drawWrappedLines(targetPage, lines, xPos, yCursor, cellLineSpacing);
            }
            for (const im of effectiveInlines) {
              if (im.kind === 'image') {
                const img = embeddedImages.get(im.src);
                if (img) {
                  const sz = computeScaledImageSize(img, Math.max(20, width), contentHeight * 0.4);
                  targetPage.drawImage(img, {
                    x: xPos,
                    y: yCursor - sz.height,
                    width: sz.width,
                    height: sz.height,
                  });
                  stats.images += 1;
                  yCursor -= sz.height + 4;
                }
              }
            }
          } else if (b.kind === 'image') {
            const img = embeddedImages.get(b.src);
            if (img) {
              const sz = computeScaledImageSize(img, Math.max(20, width), contentHeight * 0.4);
              targetPage.drawImage(img, {
                x: xPos,
                y: yCursor - sz.height,
                width: sz.width,
                height: sz.height,
              });
              stats.images += 1;
              yCursor -= sz.height;
            }
          } else if (b.kind === 'list') {
            b.items.forEach((item, idx) => {
              const marker = b.ordered ? `${b.start + idx}.` : '-';
              targetPage.drawText(marker, {
                x: xPos,
                y: yCursor - baseFontSize * 0.85,
                size: Math.max(8, baseFontSize * 0.9),
                font: fonts.regular,
                color: rgb(0.25, 0.25, 0.28),
              });
              drawList(item.blocks, xPos + 12, Math.max(20, width - 12));
            });
          }
          if (i < list.length - 1) yCursor -= 3;
        }
      };

      drawList(cell.blocks, x, innerWidth);
    };

    onProgress?.(62, 'Laying out pages…');
    let page = pdfDoc.addPage([pageWidth, pageHeight]);
    let cursorY = pageHeight - margin;

    const addNewPage = () => {
      page = pdfDoc.addPage([pageWidth, pageHeight]);
      cursorY = pageHeight - margin;
    };

    const ensureSpace = (neededHeight: number) => {
      if (cursorY - neededHeight < margin && cursorY < pageHeight - margin - 2) {
        addNewPage();
      }
    };

    const renderImageBlock = (src: string, x: number, maxWidth: number) => {
      const img = embeddedImages.get(src);
      if (!img) return;
      const sz = computeScaledImageSize(img, maxWidth, contentHeight * 0.85);
      ensureSpace(sz.height);
      const drawX = x + Math.max(0, (maxWidth - sz.width) / 2);
      page.drawImage(img, {
        x: drawX,
        y: cursorY - sz.height,
        width: sz.width,
        height: sz.height,
      });
      stats.images += 1;
      cursorY -= sz.height + baseFontSize * 0.7;
    };

    const renderParagraphLines = (
      lines: WrappedLine[],
      x: number,
      lineSpacing: number,
      options?: { isQuote?: boolean; isPre?: boolean; trailingGap?: number; color?: ReturnType<typeof rgb> }
    ) => {
      for (const line of lines) {
        const lineHeight = line.maxSize * lineSpacing;
        if (cursorY - lineHeight < margin && cursorY < pageHeight - margin - 2) {
          addNewPage();
        }
        if (options?.isPre) {
          page.drawRectangle({
            x: x - 4,
            y: cursorY - lineHeight,
            width: Math.max(40, contentWidth - (x - margin) + 8),
            height: lineHeight,
            color: rgb(0.955, 0.96, 0.97),
          });
        }
        if (options?.isQuote) {
          page.drawLine({
            start: { x: x - 10, y: cursorY },
            end: { x: x - 10, y: cursorY - lineHeight },
            thickness: 2,
            color: rgb(0.75, 0.78, 0.82),
          });
        }
        cursorY = drawWrappedLines(page, [line], x, cursorY, lineSpacing, options?.color);
      }
      if (options?.trailingGap) {
        cursorY -= options.trailingGap;
      }
    };

    const renderTable = (table: Extract<BlockNode, { kind: 'table' }>, x: number, width: number) => {
      const colWidths = measureTableColumnWidths(table.rows, width);
      const padX = 6;
      const padY = 5;
      const headerRows = table.rows.filter((r) => r.isHeaderRow);

      const drawRow = (row: TableRowNode) => {
        // Calculate cell spans and heights
        const cellRects: Array<{ cell: TableCellNode; cellX: number; cellW: number }> = [];
        let colIdx = 0;
        let offsetX = x;
        for (const cell of row.cells) {
          let cellW = 0;
          for (let s = 0; s < cell.colSpan && colIdx + s < colWidths.length; s++) {
            cellW += colWidths[colIdx + s];
          }
          if (cellW <= 0) cellW = width / Math.max(1, row.cells.length);
          cellRects.push({ cell, cellX: offsetX, cellW });
          offsetX += cellW;
          colIdx += cell.colSpan;
        }

        const rowHeight = cellRects.reduce(
          (maxH, item) => Math.max(maxH, measureCellHeight(item.cell, item.cellW - padX * 2, padY)),
          baseFontSize * 1.6 + padY * 2
        );

        const wrappedAcrossPage = cursorY - rowHeight < margin && cursorY < pageHeight - margin - 2;
        if (wrappedAcrossPage) {
          addNewPage();
          if (!row.isHeaderRow && headerRows.length > 0 && rowHeight < contentHeight * 0.8) {
            for (const hr of headerRows) {
              drawRow(hr);
            }
          }
        }

        for (const item of cellRects) {
          page.drawRectangle({
            x: item.cellX,
            y: cursorY - rowHeight,
            width: item.cellW,
            height: rowHeight,
            color: item.cell.isHeader ? rgb(0.94, 0.955, 0.975) : undefined,
            borderColor: rgb(0.78, 0.8, 0.84),
            borderWidth: 0.5,
          });
          drawCellContents(page, item.cell, item.cellX + padX, cursorY - padY, item.cellW - padX * 2);
        }

        cursorY -= rowHeight;
      };

      for (const row of table.rows) {
        drawRow(row);
      }
      cursorY -= baseFontSize * 0.8;
    };

    const renderBlock = (block: BlockNode, x: number, width: number) => {
      switch (block.kind) {
        case 'heading': {
          stats.headings += 1;
          const topGap = block.level === 1 ? baseFontSize * 0.6 : baseFontSize * 0.95;
          if (cursorY < pageHeight - margin - 4) {
            cursorY -= topGap;
          }
          const lines = wrapInlines(block.inlines, width);
          const estHeight =
            lines.reduce((sum, l) => sum + l.maxSize * 1.25, 0) + baseFontSize * 1.6;
          ensureSpace(Math.min(estHeight, contentHeight * 0.5));
          renderParagraphLines(lines, x, 1.25, {
            trailingGap: baseFontSize * (block.level <= 2 ? 0.5 : 0.35),
            color: rgb(0.08, 0.09, 0.11),
          });
          if (block.level === 1 || block.level === 2) {
            page.drawLine({
              start: { x, y: cursorY + baseFontSize * 0.25 },
              end: { x: x + width, y: cursorY + baseFontSize * 0.25 },
              thickness: block.level === 1 ? 0.9 : 0.5,
              color: rgb(0.84, 0.86, 0.89),
            });
            cursorY -= baseFontSize * 0.3;
          }
          break;
        }
        case 'paragraph': {
          stats.paragraphs += 1;
          const indent = block.isQuote ? 16 : 0;
          const availW = Math.max(40, width - indent);
          const textLines = wrapInlines(block.inlines, availW);
          const hasText = textLines.some((l) => l.segments.length > 0);
          if (hasText) {
            renderParagraphLines(textLines, x + indent, block.isPre ? 1.32 : 1.4, {
              isQuote: block.isQuote,
              isPre: block.isPre,
              trailingGap: baseFontSize * 0.55,
              color: block.isQuote ? rgb(0.28, 0.3, 0.34) : rgb(0.11, 0.11, 0.12),
            });
          }
          for (const node of block.inlines) {
            if (node.kind === 'image') {
              renderImageBlock(node.src, x + indent, availW);
            }
          }
          break;
        }
        case 'image': {
          renderImageBlock(block.src, x, width);
          break;
        }
        case 'list': {
          stats.lists += 1;
          const markerColWidth = block.ordered ? 22 : 14;
          const itemIndent = 16;
          block.items.forEach((item, idx) => {
            const marker = block.ordered ? `${block.start + idx}.` : '-';
            ensureSpace(baseFontSize * 1.4);
            const markerSize = Math.max(8, baseFontSize * 0.95);
            const markerFont = fonts.regular;
            const markerX = x + itemIndent - 8;
            page.drawText(marker, {
              x: markerX,
              y: cursorY - markerSize * 0.85,
              size: markerSize,
              font: markerFont,
              color: rgb(0.25, 0.26, 0.3),
            });
            const innerX = x + itemIndent + markerColWidth - 8;
            const innerW = Math.max(40, width - (innerX - x));
            for (const sub of item.blocks) {
              renderBlock(sub, innerX, innerW);
            }
          });
          cursorY -= baseFontSize * 0.25;
          break;
        }
        case 'table': {
          stats.tables += 1;
          cursorY -= baseFontSize * 0.25;
          renderTable(block, x, width);
          break;
        }
        case 'hr': {
          ensureSpace(14);
          cursorY -= 6;
          page.drawLine({
            start: { x, y: cursorY },
            end: { x: x + width, y: cursorY },
            thickness: 0.75,
            color: rgb(0.8, 0.82, 0.86),
          });
          cursorY -= 10;
          break;
        }
      }
    };

    for (let i = 0; i < blocks.length; i++) {
      renderBlock(blocks[i], margin, contentWidth);
      if (i % 8 === 0 || i === blocks.length - 1) {
        const pct = 62 + Math.round(((i + 1) / blocks.length) * 28);
        onProgress?.(pct, `Rendering page ${pdfDoc.getPageCount()}…`);
      }
    }

    onProgress?.(94, 'Saving PDF…');
    const saved = await pdfDoc.save();
    const pageCount = pdfDoc.getPageCount();
    const cleanedName = (options.outputFilename ?? '').trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
    const outputName = cleanedName
      ? cleanedName.toLowerCase().endsWith('.pdf')
        ? cleanedName
        : `${cleanedName}.pdf`
      : `${getBaseFilename(file.name)}.pdf`;

    onProgress?.(100, `Created PDF with ${pageCount} page${pageCount === 1 ? '' : 's'}`);
    return {
      name: outputName,
      blob: new Blob([saved.slice().buffer], { type: 'application/pdf' }),
      pageCount,
      stats,
      warnings,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}
