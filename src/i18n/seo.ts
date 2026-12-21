import { hiSeo } from './hi';
import { mrSeo } from './mr';

export type Locale = 'en' | 'hi' | 'mr';

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALES: readonly Locale[] = ['en', 'hi', 'mr'] as const;

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  hi: 'हिन्दी',
  mr: 'मराठी',
};

export const HREFLANG_CODES: Record<Locale, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  mr: 'mr-IN',
};

export const OG_LOCALES: Record<Locale, string> = {
  en: 'en_IN',
  hi: 'hi_IN',
  mr: 'mr_IN',
};

export interface AlternateLink {
  hreflang: string;
  href: string;
}

export interface LocaleSeoEntry {
  title?: string;
  description?: string;
}

const NON_DEFAULT_LOCALES: readonly Exclude<Locale, 'en'>[] = ['hi', 'mr'];

const LOCALE_SEO: Record<Exclude<Locale, 'en'>, Partial<Record<string, LocaleSeoEntry>>> = {
  hi: hiSeo,
  mr: mrSeo,
};

export function getLocaleFromPath(pathname: string): Locale {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  for (const loc of NON_DEFAULT_LOCALES) {
    if (normalized === `/${loc}` || normalized.startsWith(`/${loc}/`)) {
      return loc;
    }
  }
  return DEFAULT_LOCALE;
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  for (const loc of NON_DEFAULT_LOCALES) {
    if (normalized === `/${loc}`) {
      return '/';
    }
    if (normalized.startsWith(`/${loc}/`)) {
      return normalized.slice(loc.length + 1) || '/';
    }
  }
  return normalized.replace(/\/+$/, '') || '/';
}

export function localizePath(path: string, locale: Locale): string {
  const bare = stripLocalePrefix(path);
  if (locale === DEFAULT_LOCALE) {
    return bare;
  }
  return bare === '/' ? `/${locale}` : `/${locale}${bare}`;
}

export function buildHreflangAlternates(siteUrl: string, routePath: string): AlternateLink[] {
  const bare = stripLocalePrefix(routePath);
  const enHref = `${siteUrl}${localizePath(bare, 'en')}`;
  const hiHref = `${siteUrl}${localizePath(bare, 'hi')}`;
  const mrHref = `${siteUrl}${localizePath(bare, 'mr')}`;
  return [
    { hreflang: HREFLANG_CODES.en, href: enHref },
    { hreflang: HREFLANG_CODES.hi, href: hiHref },
    { hreflang: HREFLANG_CODES.mr, href: mrHref },
    { hreflang: 'x-default', href: enHref },
  ];
}

function formatFallbackTitle(baseTitle: string, label: string): string {
  const suffix = ' | Private Toolkit';
  if (baseTitle.endsWith(suffix)) {
    return `${baseTitle.slice(0, -suffix.length)} (${label})${suffix}`;
  }
  return `${baseTitle} (${label})`;
}

/**
 * Reads per-route SEO title and description from the locale translation file.
 * When a route has no translated title/description yet, generates a unique
 * language-tagged fallback so en, hi, and mr pages never share identical meta tags.
 */
export function resolveLocalizedSeo(
  routePath: string,
  locale: Locale,
  fallbackTitle: string,
  fallbackDescription: string
): { title: string; description: string } {
  if (locale === 'en') {
    return { title: fallbackTitle, description: fallbackDescription };
  }

  const bare = stripLocalePrefix(routePath);
  const entry = LOCALE_SEO[locale][bare];
  const label = LOCALE_LABELS[locale];

  const title = entry?.title?.trim() || formatFallbackTitle(fallbackTitle, label);
  const description = entry?.description?.trim() || `${label}: ${fallbackDescription}`;

  return { title, description };
}
