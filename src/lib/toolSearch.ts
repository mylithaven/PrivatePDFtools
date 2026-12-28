import { GUIDE_META_LIST, getLocalizedGuideMeta } from '../guides/meta';
import type { GuideMeta } from '../guides/types';
import { getLoadedLocaleSeo, type Locale } from '../i18n/seo';
import {
  STATIC_PAGE_SEO,
  TOOL_ROUTE_META,
  getToolSection,
  type StaticPageSeoMeta,
  type ToolRouteMeta,
} from '../routeMeta';
import { getHubContent, getLocalizedToolSummary, isHubPath } from './hubSeo';
import {
  expandTokenWithSynonyms,
  getFuzzyBestDistance,
  getGuideBadge,
  getMaxEditDistance,
  getPageBadge,
  getTokens,
  getToolBadge,
  normalizeText,
  splitWords,
  withUnitSpacingVariants,
} from './toolSearchHelpers';
import {
  EXTRA_TOOL_KEYWORDS,
  GUIDE_KEYWORDS,
  STATIC_PAGE_KEYWORDS,
} from './toolSearchKeywords';
import {
  LOCALIZED_EXTRA_TOOL_KEYWORDS,
  LOCALIZED_GUIDE_PAGE_KEYWORDS,
  LOCALIZED_STATIC_PAGE_OVERRIDES,
  POPULAR_SEARCH_EXAMPLES_BY_LOCALE,
} from './toolSearchLocalizedKeywords';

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

export const POPULAR_SEARCH_EXAMPLES = POPULAR_SEARCH_EXAMPLES_BY_LOCALE.en;

export function getPopularSearchExamples(locale: Locale = 'en'): readonly string[] {
  return POPULAR_SEARCH_EXAMPLES_BY_LOCALE[locale];
}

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

function buildToolSearchItem(tool: ToolRouteMeta, locale: Locale = 'en'): SiteSearchResult {
  const section = getToolSection(tool, locale);
  const badge = getToolBadge(tool, locale);
  const summary = getLocalizedToolSummary(tool, locale);
  const extra = EXTRA_TOOL_KEYWORDS[tool.path] ?? [];
  const localizedExtra = LOCALIZED_EXTRA_TOOL_KEYWORDS[tool.path] ?? [];
  const localizedMeta = locale === 'hi' ? tool.hi : locale === 'mr' ? tool.mr : undefined;

  const keywords = Array.from(
    new Set([
      ...tool.keywords,
      tool.title,
      section.label,
      tool.group,
      badge,
      ...(tool.path.startsWith('/convert/') ? ['convert', 'कन्वर्ट', 'कन्व्हर्ट'] : []),
      ...extra,
      ...localizedExtra,
    ])
  );

  return {
    kind: 'tool',
    path: tool.path,
    title: summary.title,
    description: summary.description,
    badge,
    category: tool.category,
    group: tool.group,
    keywords,
    searchBody: withUnitSpacingVariants(
      `${summary.title} ${summary.description} ${localizedMeta?.heading ?? ''} ${localizedMeta?.staticDescription ?? ''} ${tool.title} ${tool.description} ${tool.staticDescription} ${tool.seoDescription} ${section.label} ${tool.group}`
    ),
  };
}

function buildGuideSearchItem(guide: GuideMeta, locale: Locale = 'en'): SiteSearchResult {
  const localized = getLocalizedGuideMeta(guide, locale);
  const extra = GUIDE_KEYWORDS[guide.slug] ?? [];
  const hiMetaKeywords = guide.hi?.keywords ?? [];
  const mrMetaKeywords = guide.mr?.keywords ?? [];

  const keywords = Array.from(
    new Set([
      'guide',
      'guides',
      'how to',
      ...LOCALIZED_GUIDE_PAGE_KEYWORDS,
      guide.toolLabel,
      localized.toolLabel,
      guide.slug.replace(/-/g, ' '),
      ...extra,
      ...hiMetaKeywords,
      ...mrMetaKeywords,
    ])
  );

  return {
    kind: 'guide',
    path: guide.path,
    title: localized.title,
    description: localized.summary,
    badge: getGuideBadge(locale),
    keywords,
    searchBody: withUnitSpacingVariants(
      `${localized.seoDescription} ${localized.summary} ${guide.title} ${guide.seoDescription} ${guide.summary}`
    ),
  };
}

function stripTitleBrandSuffix(title: string): string {
  return title.replace(/\s*\|\s*Private Toolkit$/, '').trim();
}

function buildStaticPageSearchItem(page: StaticPageSeoMeta, locale: Locale = 'en'): SiteSearchResult {
  const baseKeywords = STATIC_PAGE_KEYWORDS[page.path] ?? [];
  let title = page.heading;
  let description = page.staticDescription;

  if (locale !== 'en') {
    if (isHubPath(page.path)) {
      const hub = getHubContent(page.path, locale);
      title = hub.heading;
      description = hub.intro;
    } else {
      const override = LOCALIZED_STATIC_PAGE_OVERRIDES[page.path]?.[locale];
      const seoEntry = getLoadedLocaleSeo(locale)?.[page.path];
      title = override?.title ?? (seoEntry?.title ? stripTitleBrandSuffix(seoEntry.title) : page.heading);
      description = override?.description ?? seoEntry?.description ?? page.staticDescription;
    }
  }

  return {
    kind: 'page',
    path: page.path,
    title,
    description,
    badge: getPageBadge(locale),
    keywords: Array.from(new Set([...baseKeywords, page.heading, title])),
    searchBody: withUnitSpacingVariants(
      `${title} ${description} ${page.seoTitle} ${page.seoDescription} ${page.staticDescription}`
    ),
  };
}

interface LocaleSearchIndex {
  tools: SiteSearchResult[];
  all: SiteSearchResult[];
  hasLocaleSeo: boolean;
}

const INDEX_CACHE: Partial<Record<Locale, LocaleSearchIndex>> = {};

function getLocaleSearchIndex(locale: Locale): LocaleSearchIndex {
  const hasLocaleSeo = Boolean(getLoadedLocaleSeo(locale));
  const cached = INDEX_CACHE[locale];
  if (cached && cached.hasLocaleSeo === hasLocaleSeo) {
    return cached;
  }
  const tools = TOOL_ROUTE_META.map((tool) => buildToolSearchItem(tool, locale));
  const pages = STATIC_PAGE_SEO.map((page) => buildStaticPageSearchItem(page, locale));
  const guides = GUIDE_META_LIST.map((guide) => buildGuideSearchItem(guide, locale));
  const index: LocaleSearchIndex = {
    tools,
    all: [...tools, ...pages, ...guides],
    hasLocaleSeo,
  };
  INDEX_CACHE[locale] = index;
  return index;
}

export const ALL_SITE_SEARCH_ITEMS: SiteSearchResult[] = getLocaleSearchIndex('en').all;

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

export function searchSite(query: string, locale: Locale = 'en'): SiteSearchResult[] {
  const index = getLocaleSearchIndex(locale);
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) {
    return index.all;
  }

  const tokens = getTokens(normalizedQuery);
  if (tokens.length === 0) {
    return index.all;
  }

  return index.all
    .map((item, idx) => ({
      item,
      idx,
      score: scoreSiteItem(item, normalizedQuery, tokens),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.idx - b.idx))
    .map((entry) => entry.item);
}

export function searchTools(
  query: string,
  category?: 'pdf' | 'image' | 'qr',
  locale: Locale = 'en'
): ToolRouteMeta[] {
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
  const index = getLocaleSearchIndex(locale);

  return index.tools
    .filter((item) => allowedPaths.has(item.path))
    .map((item, idx) => ({
      tool: toolMap.get(item.path)!,
      idx,
      score: scoreSiteItem(item, normalizedQuery, tokens),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.idx - b.idx))
    .map((entry) => entry.tool);
}
