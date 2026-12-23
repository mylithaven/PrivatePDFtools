import type { MdBlock, MdInline, MdListItem } from './types';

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
      const validOpen = nextChar !== ' ' && (marker === '*' || /[\s([{"']/.test(prevChar));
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
