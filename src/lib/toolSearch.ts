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
  remove: ['delete', 'strip', 'clear', 'unlock', 'remove background'],
  erase: ['delete', 'redact'],
  cut: ['delete', 'crop', 'split', 'cutout'],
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
  hidden: ['metadata', 'exif', 'gps', 'redact'],
  stamp: ['watermark'],
  draft: ['watermark'],
  confidential: ['watermark', 'redact'],
  number: ['watermark', 'page numbers'],
  numbers: ['watermark', 'page numbers'],
  scan: ['ocr', 'scanned', 'qr'],
  scanned: ['ocr', 'scan'],
  read: ['ocr', 'text', 'qr'],
  // Newer tools: Word / DOCX
  word: ['docx', 'word to pdf', 'pdf to word'],
  docx: ['word', 'word to pdf', 'pdf to word'],
  doc: ['docx', 'word'],
  // Signature / Sign
  signature: ['sign', 'e-sign', 'initials'],
  sign: ['signature', 'e-sign', 'initials'],
  esign: ['sign', 'signature'],
  initials: ['sign', 'signature'],
  autograph: ['sign', 'signature'],
  // Redact / Blackout / Blur
  redact: ['black out', 'blackout', 'censor', 'mask', 'sensitive', 'hide'],
  blackout: ['redact', 'black out', 'censor', 'mask', 'blur'],
  censor: ['redact', 'black out', 'blur', 'pixelate'],
  mask: ['redact', 'black out', 'blur'],
  pixelate: ['blur', 'mosaic', 'redact'],
  mosaic: ['pixelate', 'blur'],
  sensitive: ['redact', 'black out', 'blur'],
  // Background removal
  transparent: ['remove background', 'cutout', 'background', 'png'],
  cutout: ['remove background', 'transparent', 'background'],
  background: ['remove background', 'transparent', 'cutout'],
  bg: ['remove background', 'transparent', 'cutout'],
  portrait: ['remove background', 'cutout', 'background'],
  // QR / Barcode
  qr: ['qrcode', 'barcode', 'scanner', 'qr code'],
  qrcode: ['qr', 'barcode', 'scanner'],
  barcode: ['qr', 'qrcode', 'scanner'],
  url: ['qr', 'link'],
  link: ['qr', 'url'],
  // Unlock / Password
  unlock: ['password', 'decrypt', 'unprotect', 'remove password'],
  decrypt: ['unlock', 'password', 'unprotect'],
  password: ['unlock', 'decrypt', 'unprotect'],
  unprotect: ['unlock', 'password', 'decrypt'],
  locked: ['unlock', 'password'],
  // Crop
  crop: ['trim', 'margins', 'borders', 'cut'],
  trim: ['crop', 'margins', 'borders'],
  margin: ['crop', 'trim', 'margins'],
  margins: ['crop', 'trim', 'borders'],
  border: ['crop', 'trim', 'borders'],
  borders: ['crop', 'trim'],
  // Favicon
  favicon: ['icon', 'app icon', 'pwa icon', 'site icon', 'apple touch icon'],
  favicons: ['favicon', 'icon', 'app icon'],
  icon: ['favicon', 'app icon', 'pwa icon'],
  icons: ['favicon', 'app icon', 'pwa icon'],
  pwa: ['favicon', 'app icon', 'pwa icon'],
  // Markdown
  markdown: ['md', 'readme', 'markdown to pdf'],
  md: ['markdown', 'readme', 'markdown to pdf'],
  readme: ['markdown', 'md'],
};

export const POPULAR_SEARCH_EXAMPLES = [
  'Rotate PDF',
  'Make PDF smaller',
  'Word to PDF',
  'Sign PDF',
  'Remove background',
  'QR code',
] as const;

export const POPULAR_TOOL_PATHS = [
  '/pdf/merge',
  '/pdf/compress',
  '/convert/word-to-pdf',
  '/pdf/sign',
  '/image/compress',
  '/utilities/qr-generator',
] as const;

export function getPopularTools(
  category?: 'pdf' | 'image' | 'utilities',
  limit = 6
): ToolRouteMeta[] {
  const pool = category
    ? TOOL_ROUTE_META.filter((tool) => tool.category === category)
    : TOOL_ROUTE_META;

  const picked: ToolRouteMeta[] = [];
  for (const path of POPULAR_TOOL_PATHS) {
    const match = pool.find((t) => t.path === path);
    if (match) picked.push(match);
    if (picked.length >= limit) return picked;
  }

  for (const tool of pool) {
    if (!picked.some((p) => p.path === tool.path)) {
      picked.push(tool);
      if (picked.length >= limit) break;
    }
  }

  return picked;
}

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9.+]+/g, ' ').trim();
}

function splitWords(value: string): string[] {
  return value.split(/[\s./+-]+/).filter(Boolean);
}

function getTokens(query: string): string[] {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);
  const meaningful = words.filter((w) => !FILLER_WORDS.has(w));
  return meaningful.length > 0 ? meaningful : words;
}

function getMaxEditDistance(token: string): number {
  if (token.length >= 7) return 2;
  if (token.length >= 5) return 1;
  return 0;
}

/**
 * Bounded Damerau-Levenshtein distance with early exit.
 * Treats adjacent character swaps (e.g. "sgin" / "backgorund") as distance 1.
 */
function editDistanceWithin(a: string, b: string, maxDist: number): number {
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > maxDist) return maxDist + 1;
  if (a === b) return 0;

  const dp: number[][] = Array.from({ length: la + 1 }, () => new Array<number>(lb + 1).fill(0));
  for (let i = 0; i <= la; i += 1) dp[i][0] = i;
  for (let j = 0; j <= lb; j += 1) dp[0][j] = j;

  for (let i = 1; i <= la; i += 1) {
    let rowMin = maxDist + 1;
    for (let j = 1; j <= lb; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (
        i > 1 &&
        j > 1 &&
        a[i - 1] === b[j - 2] &&
        a[i - 2] === b[j - 1]
      ) {
        val = Math.min(val, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
  }

  return dp[la][lb];
}

function getFuzzyBestDistance(token: string, words: string[], maxDist: number): number | null {
  if (maxDist <= 0) return null;
  let best: number | null = null;
  for (const w of words) {
    if (w.length < 4) continue;
    const dist = editDistanceWithin(token, w, maxDist);
    if (dist <= maxDist && (best === null || dist < best)) {
      best = dist;
      if (dist === 1) break;
    }
  }
  return best;
}

const SYNONYM_KEYS = Object.keys(EVERYDAY_SYNONYMS);

function expandTokenWithSynonyms(token: string): string[] {
  const expanded = new Set<string>([token]);
  const direct = EVERYDAY_SYNONYMS[token];
  if (direct) {
    for (const term of direct) expanded.add(term);
  } else {
    const maxDist = getMaxEditDistance(token);
    if (maxDist > 0) {
      for (const key of SYNONYM_KEYS) {
        if (key.length >= 5 && editDistanceWithin(token, key, maxDist) <= maxDist) {
          expanded.add(key);
          for (const term of EVERYDAY_SYNONYMS[key]) expanded.add(term);
        }
      }
    }
  }
  return Array.from(expanded);
}

function scoreTool(tool: ToolRouteMeta, normalizedQuery: string, tokens: string[]): number {
  const title = normalizeText(tool.title);
  const desc = normalizeText(tool.description);
  const group = normalizeText(tool.group);
  const keywords = tool.keywords.map(normalizeText);
  const category = tool.category;
  const fullBlob = `${title} ${desc} ${group} ${keywords.join(' ')} ${category}`;

  const titleWords = splitWords(title);
  const descWords = splitWords(desc);
  const keywordWords = keywords.flatMap(splitWords);

  const matchesTerm = (text: string, words: string[], term: string): boolean => {
    if (term.includes(' ')) return text.includes(term);
    return words.includes(term);
  };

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
    const related = expandTokenWithSynonyms(token);
    let tokenMatched = false;

    if (title.includes(token)) {
      score += 28;
      tokenMatched = true;
    } else if (related.some((term) => matchesTerm(title, titleWords, term))) {
      score += 18;
      tokenMatched = true;
    }

    if (keywords.some((k) => k === token || k.includes(token))) {
      score += 22;
      tokenMatched = true;
    } else if (related.some((term) => keywords.some((k) => matchesTerm(k, splitWords(k), term)))) {
      score += 14;
      tokenMatched = true;
    }

    if (desc.includes(token)) {
      score += 14;
      tokenMatched = true;
    } else if (related.some((term) => matchesTerm(desc, descWords, term))) {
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

    // Typo tolerance fallback for 5+ letter tokens against title & keyword words
    if (!tokenMatched) {
      const maxDist = getMaxEditDistance(token);
      if (maxDist > 0) {
        const titleDist = getFuzzyBestDistance(token, titleWords, maxDist);
        const keywordDist = getFuzzyBestDistance(token, keywordWords, maxDist);
        if (titleDist !== null) {
          score += titleDist === 1 ? 12 : 8;
          tokenMatched = true;
        } else if (keywordDist !== null) {
          score += keywordDist === 1 ? 9 : 6;
          tokenMatched = true;
        }
      }
    }

    if (tokenMatched) {
      matchedTokenCount += 1;
    }
  }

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
