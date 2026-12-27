import { hiSeoImageQrUtilitiesPrivate } from './hiSeo/imageQrUtilitiesPrivate';
import { hiSeoPagesAndGuides } from './hiSeo/pagesAndGuides';
import { hiSeoPdfAndConvert } from './hiSeo/pdfAndConvert';
import type { LocaleSeoEntry } from './seo';

// Per-route Hindi SEO metadata keyed by bare English path (e.g. '/', '/pdf/merge').
// Empty routes fall back to a unique Hindi-tagged title and description.
export const hiSeo: Partial<Record<string, LocaleSeoEntry>> = {
  ...hiSeoPagesAndGuides,
  ...hiSeoPdfAndConvert,
  ...hiSeoImageQrUtilitiesPrivate,
};
