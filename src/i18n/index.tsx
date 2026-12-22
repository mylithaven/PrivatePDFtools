import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { en, type TranslationKey } from './en';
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

type TranslationDictionary = Partial<Record<TranslationKey, string>>;

const loadedDictionaries: Partial<Record<Locale, TranslationDictionary>> = {
  en,
};

const pendingLoads: Partial<Record<Locale, Promise<TranslationDictionary>>> = {};

export function loadLocaleDictionary(locale: Locale): Promise<TranslationDictionary> {
  const existing = loadedDictionaries[locale];
  if (existing) {
    return Promise.resolve(existing);
  }
  const pending = pendingLoads[locale];
  if (pending) {
    return pending;
  }

  let promise: Promise<TranslationDictionary>;
  if (locale === 'hi') {
    promise = import('./hi').then((m) => m.hi);
  } else if (locale === 'mr') {
    promise = import('./mr').then((m) => m.mr);
  } else {
    return Promise.resolve(en);
  }

  const tracked = promise.then((dict) => {
    loadedDictionaries[locale] = dict;
    delete pendingLoads[locale];
    return dict;
  });
  pendingLoads[locale] = tracked;
  return tracked;
}

let currentLocale: Locale = DEFAULT_LOCALE;

export function setCurrentLocale(locale: Locale): void {
  currentLocale = locale;
}

export function getCurrentLocale(): Locale {
  return currentLocale;
}

/**
 * Looks up a translation key in the specified (or active) locale,
 * falling back to English whenever a key is missing, blank, or not yet loaded.
 */
export function t(key: TranslationKey, locale: Locale = currentLocale): string {
  const dict = loadedDictionaries[locale];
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
  const [, setDictVersion] = useState(0);
  const isLoaded = Boolean(loadedDictionaries[locale]);

  useEffect(() => {
    if (locale === 'en' || loadedDictionaries[locale]) {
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
  hasTranslatedSeo,
  isLocalePublished,
  isRouteIndexable,
  localizePath,
  resolveLocalizedSeo,
  stripLocalePrefix,
};
