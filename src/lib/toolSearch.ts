import { TOOL_ROUTE_META, type ToolRouteMeta } from '../routeMeta';

const FILLER_WORDS = new Set([
  'a',
  'an',
  'and',
  'can',
  'do',
  'file',
  'files',
  'for',
  'how',
  'i',
  'in',
  'is',
  'it',
  'make',
  'me',
  'my',
  'need',
  'of',
  'on',
  'or',
  'please',
  'the',
  'this',
  'tool',
  'tools',
  'want',
  'with',
  'your',
]);

// Map common everyday words to related search terms so non-technical phrasing finds the right tool.
const EVERYDAY_SYNONYMS: Record<string, string[]> = {
  shrink: ['compress', 'smaller', 'size'],
  smaller: ['compress', 'shrink', 'resize'],
  reduce: ['compress', 'smaller'],
  big: ['compress', 'smaller'],
  large: ['compress', 'smaller'],
  email: ['compress', 'smaller'],
  turn: ['rotate', '90', '180'],
  sideways: ['rotate'],
  upside: ['rotate'],
  remove: ['delete', 'strip', 'clear'],
  erase: ['delete'],
  cut: ['delete', 'crop', 'split'],
  drop: ['delete'],
  join: ['merge', 'combine'],
  combine: ['merge'],
  together: ['merge'],
  rearrange: ['reorder', 'move', 'sort'],
  arrange: ['reorder', 'merge'],
  sort: ['reorder'],
  swap: ['reorder'],
  backwards: ['reverse', 'flip'],
  flip: ['reverse', 'rotate', 'crop'],
  repeat: ['duplicate', 'copy'],
  clone: ['duplicate'],
  copy: ['duplicate', 'extract', 'text'],
  empty: ['blank'],
  blank: ['page-tools', 'empty'],
  a4: ['resize', 'page-tools', 'text-to-pdf'],
  letter: ['resize', 'page-tools', 'text-to-pdf'],
  picture: ['image', 'photo', 'jpg', 'png'],
  pictures: ['image', 'photo', 'jpg', 'png'],
  photo: ['image', 'jpg', 'png', 'exif', 'gps'],
  photos: ['image', 'jpg', 'png'],
  screenshot: ['image', 'ocr', 'text'],
  location: ['gps', 'exif', 'metadata'],
  gps: ['location', 'exif', 'metadata'],
  author: ['metadata', 'info'],
  hidden: ['metadata', 'exif', 'gps'],
  stamp: ['watermark'],
  draft: ['watermark'],
  confidential: ['watermark'],
  number: ['watermark', 'page numbers'],
  numbers: ['watermark', 'page numbers'],
  scan: ['ocr', 'scanned', 'qr'],
  scanned: ['ocr', 'scan'],
  read: ['ocr', 'text', 'qr'],
  qr: ['qrcode', 'barcode', 'scanner'],
  barcode: ['qr', 'scanner'],
  url: ['qr', 'link'],
  link: ['qr', 'url'],
};

export const POPULAR_SEARCH_EXAMPLES = [
  'Rotate PDF',
  'Make PDF smaller',
  'Delete pages',
  'JPG to PDF',
  'Remove photo location',
  'Copy text from image',
] as const;

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9.+]+/g, ' ').trim();
}

function getTokens(query: string): string[] {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);
  const meaningful = words.filter((w) => !FILLER_WORDS.has(w));
  return meaningful.length > 0 ? meaningful : words;
}

function scoreTool(tool: ToolRouteMeta, normalizedQuery: string, tokens: string[]): number {
  const title = normalizeText(tool.title);
  const desc = normalizeText(tool.description);
  const group = normalizeText(tool.group);
  const keywords = tool.keywords.map(normalizeText);
  const category = tool.category;
  const fullBlob = `${title} ${desc} ${group} ${keywords.join(' ')} ${category}`;

  let score = 0;

  // Direct phrase match
  if (title === normalizedQuery) {
    score += 120;
  } else if (title.startsWith(normalizedQuery)) {
    score += 90;
  } else if (title.includes(normalizedQuery)) {
    score += 70;
  } else if (keywords.some((k) => k === normalizedQuery || k.includes(normalizedQuery))) {
    score += 60;
  } else if (desc.includes(normalizedQuery)) {
    score += 45;
  }

  let matchedTokenCount = 0;

  for (const token of tokens) {
    const related = [token, ...(EVERYDAY_SYNONYMS[token] ?? [])];
    let tokenMatched = false;

    if (title.includes(token)) {
      score += 28;
      tokenMatched = true;
    } else if (related.some((term) => title.includes(term))) {
      score += 18;
      tokenMatched = true;
    }

    if (keywords.some((k) => k === token || k.includes(token))) {
      score += 22;
      tokenMatched = true;
    } else if (keywords.some((k) => related.some((term) => k.includes(term)))) {
      score += 14;
      tokenMatched = true;
    }

    if (desc.includes(token)) {
      score += 14;
      tokenMatched = true;
    } else if (related.some((term) => desc.includes(term))) {
      score += 9;
      tokenMatched = true;
    }

    if (category === token) {
      score += 8;
      tokenMatched = true;
    }

    if (!tokenMatched && fullBlob.includes(token)) {
      score += 5;
      tokenMatched = true;
    }

    if (tokenMatched) {
      matchedTokenCount += 1;
    }
  }

  // Require all meaningful tokens to match (via direct word or everyday synonym),
  // unless only 1 token matched out of 2+ and we want a strict AND match.
  if (matchedTokenCount < tokens.length) {
    return 0;
  }

  return score;
}

export function searchTools(query: string, category?: 'pdf' | 'image' | 'utilities'): ToolRouteMeta[] {
  const pool = category
    ? TOOL_ROUTE_META.filter((tool) => tool.category === category)
    : TOOL_ROUTE_META;

  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) {
    return pool;
  }

  const tokens = getTokens(normalizedQuery);
  if (tokens.length === 0) {
    return pool;
  }

  return pool
    .map((tool, index) => ({
      tool,
      index,
      score: scoreTool(tool, normalizedQuery, tokens),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.index - b.index))
    .map((entry) => entry.tool);
}
