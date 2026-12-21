import type { TranslationKey } from './en';
import type { LocaleSeoEntry } from './seo';

// Hindi translations (empty for now; missing keys fall back to English).
export const hi: Partial<Record<TranslationKey, string>> = {};

// Per-route Hindi SEO metadata keyed by bare English path (e.g. '/', '/pdf/merge').
// Empty routes fall back to a unique Hindi-tagged title and description.
export const hiSeo: Partial<Record<string, LocaleSeoEntry>> = {};
