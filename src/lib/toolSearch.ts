import { GUIDE_META_LIST } from '../guides/meta';
import type { GuideMeta } from '../guides/types';
import {
  STATIC_PAGE_SEO,
  TOOL_ROUTE_META,
  getToolSection,
  type StaticPageSeoMeta,
  type ToolRouteMeta,
} from '../routeMeta';
import {
  EVERYDAY_SYNONYMS,
  EXTRA_TOOL_KEYWORDS,
  FILLER_WORDS,
  GUIDE_KEYWORDS,
  STATIC_PAGE_KEYWORDS,
} from './toolSearchKeywords';

export type SiteSearchKind = 'tool' | 'guide' | 'page';

export interface SiteSearchResult {
  kind: SiteSearchKind;
  path: string;
  title: string;
  description: string;
  badge: string;
  category?: ToolRouteMeta['category'];
  group?: string;
  keywords: string[];
  searchBody: string;
}

export const POPULAR_SEARCH_EXAMPLES = [
  'Rotate PDF',
  '50 KB photo',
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
  '/qr/qr-generator',
] as const;

export function getPopularTools(
  category?: 'pdf' | 'image' | 'qr',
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

function getToolBadge(tool: ToolRouteMeta): string {
  if (tool.path.startsWith('/convert/')) return 'Convert';
  switch (tool.category) {
    case 'pdf':
      return 'PDF';
    case 'image':
      return 'Image';
    case 'qr':
      return 'QR Tools';
    case 'utilities':
      return 'More Tools';
    case 'developer':
      return 'Developer Tools';
    case 'private':
      return 'Privacy Tools';
  }
}

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/[^\p{L}\p{M}\p{N}.+]+/gu, ' ').trim();
}

function withUnitSpacingVariants(value: string): string {
  const normalized = normalizeText(value);
  return normalized.replace(/\b(\d+)\s*(kb|mb|px|dpi)\b/g, '$1$2 $1 $2');
}

function splitWords(value: string): string[] {
  return value.split(/[\s./+-]+/).filter(Boolean);
}

function getTokens(query: string): string[] {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);
  const meaningful = words.filter((w, index) => {
    if (FILLER_WORDS.has(w)) return false;
    if (w === 'to' && index > 0 && words[index - 1] === 'how') return false;
    return true;
  });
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
  const unitMatch = /^(\d+)(kb|mb|px|dpi)$/.exec(token);
  if (unitMatch) {
    expanded.add(`${unitMatch[1]} ${unitMatch[2]}`);
    expanded.add(unitMatch[1]);
    expanded.add(unitMatch[2]);
  }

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

function buildToolSearchItem(tool: ToolRouteMeta): SiteSearchResult {
  const section = getToolSection(tool);
  const badge = getToolBadge(tool);
  const extra = EXTRA_TOOL_KEYWORDS[tool.path] ?? [];
  const keywords = Array.from(
    new Set([
      ...tool.keywords,
      section.label,
      tool.group,
      badge,
      ...(tool.path.startsWith('/convert/') ? ['convert'] : []),
      ...extra,
    ])
  );

  return {
    kind: 'tool',
    path: tool.path,
    title: tool.title,
    description: tool.description,
    badge,
    category: tool.category,
    group: tool.group,
    keywords,
    searchBody: withUnitSpacingVariants(
      `${tool.staticDescription} ${tool.seoDescription} ${section.label} ${tool.group}`
    ),
  };
}

function buildGuideSearchItem(guide: GuideMeta): SiteSearchResult {
  const extra = GUIDE_KEYWORDS[guide.slug] ?? [];
  const keywords = Array.from(
    new Set([
      'guide',
      'guides',
      'how to',
      guide.toolLabel,
      guide.slug.replace(/-/g, ' '),
      ...extra,
    ])
  );

  return {
    kind: 'guide',
    path: guide.path,
    title: guide.title,
    description: guide.summary,
    badge: 'Guide',
    keywords,
    searchBody: withUnitSpacingVariants(`${guide.seoDescription} ${guide.summary}`),
  };
}

function buildStaticPageSearchItem(page: StaticPageSeoMeta): SiteSearchResult {
  const keywords = STATIC_PAGE_KEYWORDS[page.path] ?? [];
  return {
    kind: 'page',
    path: page.path,
    title: page.heading,
    description: page.staticDescription,
    badge: 'Page',
    keywords,
    searchBody: withUnitSpacingVariants(`${page.seoTitle} ${page.seoDescription} ${page.staticDescription}`),
  };
}

const ALL_TOOL_ITEMS: SiteSearchResult[] = TOOL_ROUTE_META.map(buildToolSearchItem);
const ALL_PAGE_ITEMS: SiteSearchResult[] = STATIC_PAGE_SEO.map(buildStaticPageSearchItem);
const ALL_GUIDE_ITEMS: SiteSearchResult[] = GUIDE_META_LIST.map(buildGuideSearchItem);

export const ALL_SITE_SEARCH_ITEMS: SiteSearchResult[] = [
  ...ALL_TOOL_ITEMS,
  ...ALL_PAGE_ITEMS,
  ...ALL_GUIDE_ITEMS,
];

function scoreSiteItem(item: SiteSearchResult, normalizedQuery: string, tokens: string[]): number {
  const title = withUnitSpacingVariants(item.title);
  const desc = withUnitSpacingVariants(item.description);
  const badge = normalizeText(item.badge);
  const group = normalizeText(item.group ?? '');
  const category = normalizeText(item.category ?? '');
  const keywords = item.keywords.map(withUnitSpacingVariants);
  const body = item.searchBody;
  const fullBlob = `${title} ${desc} ${group} ${badge} ${category} ${keywords.join(' ')} ${body}`;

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
  } else if (body.includes(normalizedQuery)) {
    score += 24;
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

    if (badge === token || category === token || group === token) {
      score += 12;
      tokenMatched = true;
    } else if (related.some((term) => badge === term || category === term || group === term)) {
      score += 8;
      tokenMatched = true;
    }

    if (!tokenMatched && body.includes(token)) {
      score += 8;
      tokenMatched = true;
    } else if (!tokenMatched && fullBlob.includes(token)) {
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

  if (item.kind === 'tool') {
    score += 3;
  }

  return score;
}

export function searchSite(query: string): SiteSearchResult[] {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) {
    return ALL_SITE_SEARCH_ITEMS;
  }

  const tokens = getTokens(normalizedQuery);
  if (tokens.length === 0) {
    return ALL_SITE_SEARCH_ITEMS;
  }

  return ALL_SITE_SEARCH_ITEMS
    .map((item, index) => ({
      item,
      index,
      score: scoreSiteItem(item, normalizedQuery, tokens),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.index - b.index))
    .map((entry) => entry.item);
}

export function searchTools(query: string, category?: 'pdf' | 'image' | 'qr'): ToolRouteMeta[] {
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

  const allowedPaths = new Set(pool.map((t) => t.path));
  const toolMap = new Map(pool.map((t) => [t.path, t]));

  return ALL_TOOL_ITEMS
    .filter((item) => allowedPaths.has(item.path))
    .map((item, index) => ({
      tool: toolMap.get(item.path)!,
      index,
      score: scoreSiteItem(item, normalizedQuery, tokens),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.index - b.index))
    .map((entry) => entry.tool);
}
