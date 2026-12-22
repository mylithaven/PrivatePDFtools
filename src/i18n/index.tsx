import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { en, type TranslationKey } from './en';
import { hi } from './hi';
import { mr } from './mr';
import {
  DEFAULT_LOCALE,
  HREFLANG_CODES,
  LOCALES,
  LOCALES_PUBLISHED,
  LOCALE_LABELS,
  OG_LOCALES,
  buildHreflangAlternates,
  getLocaleFromPath,
  hasTranslatedSeo,
  isLocalePublished,
  isRouteIndexable,
  localizePath,
  resolveLocalizedSeo,
  stripLocalePrefix,
  type AlternateLink,
  type Locale,
  type LocaleSeoEntry,
} from './seo';

const DICTIONARIES: Record<Locale, Partial<Record<TranslationKey, string>>> = {
  en,
  hi,
  mr,
};

let currentLocale: Locale = DEFAULT_LOCALE;

export function setCurrentLocale(locale: Locale): void {
  currentLocale = locale;
}

export function getCurrentLocale(): Locale {
  return currentLocale;
}

/**
 * Looks up a translation key in the specified (or active) locale,
 * falling back to English whenever a key is missing or blank.
 */
export function t(key: TranslationKey, locale: Locale = currentLocale): string {
  const dict = DICTIONARIES[locale];
  const value = dict?.[key];
  return value !== undefined && value !== '' ? value : en[key];
}

interface I18nContextValue {
  locale: Locale;
  t: (key: TranslationKey) => string;
}

const I18nContext = createContext<I18nContextValue>({
  locale: DEFAULT_LOCALE,
  t: (key) => t(key, DEFAULT_LOCALE),
});

export interface I18nProviderProps {
  locale: Locale;
  children: ReactNode;
}

export function I18nProvider({ locale, children }: I18nProviderProps) {
  setCurrentLocale(locale);
  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      t: (key: TranslationKey) => t(key, locale),
    }),
    [locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}

export type { AlternateLink, Locale, LocaleSeoEntry, TranslationKey };
export {
  DEFAULT_LOCALE,
  HREFLANG_CODES,
  LOCALES,
  LOCALES_PUBLISHED,
  LOCALE_LABELS,
  OG_LOCALES,
  buildHreflangAlternates,
  en,
  getLocaleFromPath,
  hasTranslatedSeo,
  hi,
  isLocalePublished,
  isRouteIndexable,
  localizePath,
  mr,
  resolveLocalizedSeo,
  stripLocalePrefix,
};
