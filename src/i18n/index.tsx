import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { en, type TranslationKey } from './en';
import {
  getCurrentLocale,
  hasLoadedDictionary,
  loadLocaleDictionary,
  setCurrentLocale,
  t,
} from './runtime';
import {
  DEFAULT_LOCALE,
  HREFLANG_CODES,
  LOCALES,
  LOCALES_PUBLISHED,
  LOCALE_LABELS,
  OG_LOCALES,
  buildHreflangAlternates,
  getLocaleFromPath,
  hasLoadedLocaleSeo,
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

export { getCurrentLocale, loadLocaleDictionary, setCurrentLocale, t };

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
  const [, setDictVersion] = useState(0);
  const isLoaded = hasLoadedDictionary(locale);

  useEffect(() => {
    if (locale === 'en' || hasLoadedDictionary(locale)) {
      return;
    }
    let active = true;
    loadLocaleDictionary(locale).then(() => {
      if (active) {
        setDictVersion((v) => v + 1);
      }
    });
    return () => {
      active = false;
    };
  }, [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      t: (key: TranslationKey) => t(key, locale),
    }),
    [locale, isLoaded]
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
  hasLoadedLocaleSeo,
  hasTranslatedSeo,
  isLocalePublished,
  isRouteIndexable,
  localizePath,
  resolveLocalizedSeo,
  stripLocalePrefix,
};
