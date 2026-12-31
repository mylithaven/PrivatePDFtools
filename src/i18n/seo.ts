export type Locale = 'en' | 'hi' | 'mr';

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALES: readonly Locale[] = ['en', 'hi', 'mr'] as const;

export const LOCALES_PUBLISHED: readonly Locale[] = ['en', 'hi', 'mr'] as const;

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

type NonDefaultLocale = Exclude<Locale, 'en'>;
type LocaleSeoMap = Partial<Record<string, LocaleSeoEntry>>;

const NON_DEFAULT_LOCALES: readonly NonDefaultLocale[] = ['hi', 'mr'];

const SHARED_TRANSLATED_SEO_PATHS = [
  '/',
  '/about',
  '/convert',
  '/convert/markdown-to-pdf',
  '/convert/pdf-to-word',
  '/convert/word-to-pdf',
  '/developer',
  '/developer/base64',
  '/developer/csv-json',
  '/developer/json-formatter',
  '/developer/jwt-decoder',
  '/developer/timestamp-converter',
  '/developer/uuid-ulid',
  '/guides',
  '/guides/compress-pdf-privately',
  '/guides/convert-word-to-pdf-offline',
  '/guides/create-and-scan-qr-codes-privately',
  '/guides/hindi-ocr-pdf-and-images',
  '/guides/is-it-safe-to-use-online-pdf-tools',
  '/guides/join-pdfs-for-job-application',
  '/guides/marathi-ocr-pdf-and-images',
  '/guides/merge-pdfs-without-uploading',
  '/guides/reduce-pdf-under-200kb',
  '/guides/reduce-photo-size-to-50kb',
  '/guides/remove-background-from-photo',
  '/guides/remove-photo-location-gps',
  '/guides/resize-signature-image-exam-forms',
  '/image',
  '/image/blur',
  '/image/compress',
  '/image/convert',
  '/image/editor',
  '/image/favicon',
  '/image/heic-converter',
  '/image/hindi-ocr',
  '/image/id-card-merger',
  '/image/marathi-ocr',
  '/image/metadata',
  '/image/ocr',
  '/image/passport-photo-sheet',
  '/image/remove-background',
  '/image/resize',
  '/image/screenshot-splitter',
  '/image/watermark',
  '/pdf',
  '/pdf/bookmarks',
  '/pdf/compare',
  '/pdf/compress',
  '/pdf/crop',
  '/pdf/delete-pages',
  '/pdf/duplicate-pages',
  '/pdf/editor',
  '/pdf/extract',
  '/pdf/hindi-ocr',
  '/pdf/images-to-pdf',
  '/pdf/lock',
  '/pdf/marathi-ocr',
  '/pdf/merge',
  '/pdf/metadata',
  '/pdf/ocr',
  '/pdf/page-tools',
  '/pdf/redact',
  '/pdf/reorder',
  '/pdf/reverse',
  '/pdf/rotate',
  '/pdf/sign',
  '/pdf/split',
  '/pdf/text-to-pdf',
  '/pdf/to-images',
  '/pdf/to-text',
  '/pdf/unlock',
  '/pdf/watermark',
  '/privacy',
  '/private',
  '/private/clean-url',
  '/private/email-header',
  '/private/lock-file',
  '/private/password-generator',
  '/private/sha256',
  '/qr',
  '/qr/barcode-generator',
  '/qr/contact-qr',
  '/qr/qr-generator',
  '/qr/qr-reader',
  '/qr/upi-qr',
  '/qr/wifi-qr',
  '/smartdrop',
  '/utilities',
  '/utilities/age-calculator',
  '/utilities/diff-checker',
  '/utilities/word-counter',
  '/utilities/zip',
  '/utilities/zip-editor',
] as const;

export const TRANSLATED_SEO_PATHS: Record<NonDefaultLocale, ReadonlySet<string>> = {
  hi: new Set(SHARED_TRANSLATED_SEO_PATHS),
  mr: new Set(SHARED_TRANSLATED_SEO_PATHS),
};

const LOCALE_SEO: Partial<Record<NonDefaultLocale, LocaleSeoMap>> = {};

export function registerLocaleSeo(locale: NonDefaultLocale, entries: LocaleSeoMap): void {
  LOCALE_SEO[locale] = entries;
}

export function getLoadedLocaleSeo(locale: Locale): LocaleSeoMap | undefined {
  if (locale === 'en') {
    return undefined;
  }
  return LOCALE_SEO[locale];
}

export function hasLoadedLocaleSeo(locale: Locale): boolean {
  return locale === 'en' || Boolean(LOCALE_SEO[locale]);
}

export function isLocalePublished(locale: Locale): boolean {
  return LOCALES_PUBLISHED.includes(locale);
}

export function hasTranslatedSeo(routePath: string, locale: Locale): boolean {
  if (locale === 'en') {
    return true;
  }
  const bare = stripLocalePrefix(routePath);
  return TRANSLATED_SEO_PATHS[locale].has(bare);
}

export function isRouteIndexable(routePath: string, locale: Locale): boolean {
  if (!isLocalePublished(locale)) {
    return false;
  }
  return hasTranslatedSeo(routePath, locale);
}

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
  const indexableLocales = LOCALES_PUBLISHED.filter((loc) => hasTranslatedSeo(bare, loc));

  if (indexableLocales.length <= 1) {
    return [];
  }

  const alternates: AlternateLink[] = indexableLocales.map((loc) => ({
    hreflang: HREFLANG_CODES[loc],
    href: `${siteUrl}${localizePath(bare, loc)}`,
  }));

  if (indexableLocales.includes(DEFAULT_LOCALE)) {
    alternates.push({
      hreflang: 'x-default',
      href: `${siteUrl}${localizePath(bare, DEFAULT_LOCALE)}`,
    });
  }

  return alternates;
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
  const entry = LOCALE_SEO[locale]?.[bare];
  const label = LOCALE_LABELS[locale];

  const title = entry?.title?.trim() || formatFallbackTitle(fallbackTitle, label);
  const description = entry?.description?.trim() || `${label}: ${fallbackDescription}`;

  return { title, description };
}
