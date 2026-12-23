import { ToolkitError } from '../../lib/errors';
import {
  HEADING_SCALES,
  IMAGE_TOKEN_PREFIX,
  defaultStyle,
  type BlockNode,
  type ExtractedImage,
  type InlineNode,
  type InlineRun,
  type ListItemNode,
  type TableCellNode,
  type TableRowNode,
  type TextStyle,
} from './types';

let mammothPromise: Promise<typeof import('mammoth')> | null = null;

export async function loadMammoth(): Promise<typeof import('mammoth')> {
  if (!mammothPromise) {
    mammothPromise = import('mammoth').then((mod) => {
      const maybeDefault = (mod as { default?: typeof import('mammoth') }).default;
      return maybeDefault && typeof maybeDefault.convertToHtml === 'function' ? maybeDefault : mod;
    });
  }
  return mammothPromise;
}

export async function extractDocxHtml(
  mammoth: typeof import('mammoth'),
  arrayBuffer: ArrayBuffer
): Promise<{
  htmlResult: Awaited<ReturnType<typeof mammoth.convertToHtml>>;
  extractedImages: Map<string, ExtractedImage>;
}> {
  const extractedImages = new Map<string, ExtractedImage>();
  let imageCounter = 0;

  try {
    const htmlResult = await mammoth.convertToHtml(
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
    return { htmlResult, extractedImages };
  } catch (err) {
    throw new ToolkitError(
      'INVALID_FILE',
      'Could not read this .docx file. It may be corrupted, password-protected, or not a real .docx document.',
      err
    );
  }
}

export function collectInlines(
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
      const colSpan =
        Number.isFinite(rawSpan) && rawSpan >= 1 ? Math.min(20, Math.floor(rawSpan)) : 1;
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

function parseList(
  listEl: Element,
  ordered: boolean,
  baseSize: number,
  depth: number
): BlockNode | null {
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

export function parseBlocksFromElement(
  container: Element,
  baseSize: number,
  listDepth: number
): BlockNode[] {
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
