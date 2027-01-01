import type { Locale } from '../i18n/seo';
import type { ToolRouteMeta } from '../routeMeta';
import { EVERYDAY_SYNONYMS, FILLER_WORDS } from './toolSearchKeywords';
import { LOCALIZED_EVERYDAY_SYNONYMS, LOCALIZED_FILLER_WORDS } from './toolSearchLocalizedKeywords';

export function getToolBadge(tool: ToolRouteMeta, locale: Locale = 'en'): string {
  if (tool.path.startsWith('/convert/')) {
    return locale === 'hi' ? 'कन्वर्ट' : locale === 'mr' ? 'कन्व्हर्ट' : 'Convert';
  }
  switch (tool.category) {
    case 'pdf':
      return 'PDF';
    case 'image':
      return locale === 'hi' ? 'फ़ोटो' : locale === 'mr' ? 'फोटो' : 'Image';
    case 'qr':
      return locale === 'hi' || locale === 'mr' ? 'QR टूल्स' : 'QR Tools';
    case 'utilities':
      return locale === 'hi' ? 'और टूल्स' : locale === 'mr' ? 'आणखी टूल्स' : 'More Tools';
    case 'developer':
      return locale === 'hi'
        ? 'डेवलपर टूल्स'
        : locale === 'mr'
          ? 'डेव्हलपर टूल्स'
          : 'Developer Tools';
    case 'private':
      return locale === 'hi'
        ? 'प्राइवेसी टूल्स'
        : locale === 'mr'
          ? 'प्रायव्हसी टूल्स'
          : 'Privacy Tools';
  }
}

export function getGuideBadge(locale: Locale = 'en'): string {
  return locale === 'hi' || locale === 'mr' ? 'गाइड' : 'Guide';
}

export function getPageBadge(locale: Locale = 'en'): string {
  return locale === 'hi' || locale === 'mr' ? 'पेज' : 'Page';
}

export function normalizeText(value: string): string {
  return value.toLowerCase().replace(/[^\p{L}\p{M}\p{N}.+]+/gu, ' ').trim();
}

export function withUnitSpacingVariants(value: string): string {
  const normalized = normalizeText(value);
  return normalized.replace(/\b(\d+)\s*(kb|mb|px|dpi)\b/g, '$1$2 $1 $2');
}

export function splitWords(value: string): string[] {
  return value.split(/[\s./+-]+/).filter(Boolean);
}

export function getTokens(query: string): string[] {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);
  const meaningful = words.filter((w, index) => {
    if (FILLER_WORDS.has(w) || LOCALIZED_FILLER_WORDS.has(w)) return false;
    if (w === 'to' && index > 0 && words[index - 1] === 'how') return false;
    return true;
  });
  return meaningful.length > 0 ? meaningful : words;
}

export function getMaxEditDistance(token: string): number {
  if (token.length >= 7) return 2;
  if (token.length >= 5) return 1;
  return 0;
}

/**
 * Bounded Damerau-Levenshtein distance with early exit.
 * Treats adjacent character swaps (e.g. "sgin" / "backgorund") as distance 1.
 */
export function editDistanceWithin(a: string, b: string, maxDist: number): number {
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

export function getFuzzyBestDistance(token: string, words: string[], maxDist: number): number | null {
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

const COMBINED_SYNONYMS: Record<string, string[]> = {
  ...EVERYDAY_SYNONYMS,
  ...LOCALIZED_EVERYDAY_SYNONYMS,
};
const SYNONYM_KEYS = Object.keys(COMBINED_SYNONYMS);

export function expandTokenWithSynonyms(token: string): string[] {
  const expanded = new Set<string>([token]);
  const unitMatch = /^(\d+)(kb|mb|px|dpi)$/.exec(token);
  if (unitMatch) {
    expanded.add(`${unitMatch[1]} ${unitMatch[2]}`);
    expanded.add(unitMatch[1]);
    expanded.add(unitMatch[2]);
  }

  const direct = COMBINED_SYNONYMS[token];
  if (direct) {
    for (const term of direct) expanded.add(term);
  } else {
    const maxDist = getMaxEditDistance(token);
    if (maxDist > 0) {
      for (const key of SYNONYM_KEYS) {
        if (key.length >= 5 && editDistanceWithin(token, key, maxDist) <= maxDist) {
          expanded.add(key);
          for (const term of COMBINED_SYNONYMS[key]) expanded.add(term);
        }
      }
    }
  }
  return Array.from(expanded);
}
