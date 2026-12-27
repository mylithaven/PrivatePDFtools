import { mrSeoImageQrUtilitiesPrivate } from './mrSeo/imageQrUtilitiesPrivate';
import { mrSeoPagesAndGuides } from './mrSeo/pagesAndGuides';
import { mrSeoPdfAndConvert } from './mrSeo/pdfAndConvert';
import type { LocaleSeoEntry } from './seo';

// Per-route Marathi SEO metadata keyed by bare English path (e.g. '/', '/pdf/merge').
// Empty routes fall back to a unique Marathi-tagged title and description.
export const mrSeo: Partial<Record<string, LocaleSeoEntry>> = {
  ...mrSeoPagesAndGuides,
  ...mrSeoPdfAndConvert,
  ...mrSeoImageQrUtilitiesPrivate,
};
