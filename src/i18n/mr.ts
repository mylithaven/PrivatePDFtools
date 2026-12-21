import type { TranslationKey } from './en';
import type { LocaleSeoEntry } from './seo';

// Marathi translations (empty for now; missing keys fall back to English).
export const mr: Partial<Record<TranslationKey, string>> = {};

// Per-route Marathi SEO metadata keyed by bare English path (e.g. '/', '/pdf/merge').
// Empty routes fall back to a unique Marathi-tagged title and description.
export const mrSeo: Partial<Record<string, LocaleSeoEntry>> = {};
