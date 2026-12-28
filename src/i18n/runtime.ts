import { en, type TranslationKey } from './en';
import { DEFAULT_LOCALE, registerLocaleSeo, type Locale } from './seo';

export type TranslationDictionary = Partial<Record<TranslationKey, string>>;

const loadedDictionaries: Partial<Record<Locale, TranslationDictionary>> = {
  en,
};

const pendingLoads: Partial<Record<Locale, Promise<TranslationDictionary>>> = {};

let currentLocale: Locale = DEFAULT_LOCALE;

export function hasLoadedDictionary(locale: Locale): boolean {
  return Boolean(loadedDictionaries[locale]);
}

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
    promise = import('./hi').then((m) => {
      registerLocaleSeo('hi', m.hiSeo);
      return m.hi;
    });
  } else if (locale === 'mr') {
    promise = import('./mr').then((m) => {
      registerLocaleSeo('mr', m.mrSeo);
      return m.mr;
    });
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
