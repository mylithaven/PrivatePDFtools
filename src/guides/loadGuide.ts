import { findGuideMetaByPath, getLocalizedGuideMeta } from './meta';
import type { GuideEntry, GuideSection } from './types';

type SectionLoader = () => Promise<GuideSection[]>;

const ARTICLE_LOADERS_BY_SLUG: Record<string, SectionLoader> = {
  'merge-pdfs-without-uploading': () =>
    import('./articles/merge-pdfs-without-uploading').then((m) => m.sections),
  'compress-pdf-privately': () =>
    import('./articles/compress-pdf-privately').then((m) => m.sections),
  'remove-photo-location-gps': () =>
    import('./articles/remove-photo-location-gps').then((m) => m.sections),
  'convert-word-to-pdf-offline': () =>
    import('./articles/convert-word-to-pdf-offline').then((m) => m.sections),
  'remove-background-from-photo': () =>
    import('./articles/remove-background-from-photo').then((m) => m.sections),
  'is-it-safe-to-use-online-pdf-tools': () =>
    import('./articles/is-it-safe-to-use-online-pdf-tools').then((m) => m.sections),
  'reduce-photo-size-to-50kb': () =>
    import('./articles/reduce-photo-size-to-50kb').then((m) => m.sections),
  'reduce-pdf-under-200kb': () =>
    import('./articles/reduce-pdf-under-200kb').then((m) => m.sections),
  'join-pdfs-for-job-application': () =>
    import('./articles/join-pdfs-for-job-application').then((m) => m.sections),
  'resize-signature-image-exam-forms': () =>
    import('./articles/resize-signature-image-exam-forms').then((m) => m.sections),
  'hindi-ocr-pdf-and-images': () =>
    import('./articles/hindi-ocr-pdf-and-images').then((m) => m.sections),
  'marathi-ocr-pdf-and-images': () =>
    import('./articles/marathi-ocr-pdf-and-images').then((m) => m.sections),
  'create-and-scan-qr-codes-privately': () =>
    import('./articles/create-and-scan-qr-codes-privately').then((m) => m.sections),
};

const LOCALIZED_ARTICLE_LOADERS_BY_SLUG: Record<'hi' | 'mr', Record<string, SectionLoader>> = {
  hi: {
    'merge-pdfs-without-uploading': () =>
      import('./articles/hi/merge-pdfs-without-uploading').then((m) => m.sections),
    'compress-pdf-privately': () =>
      import('./articles/hi/compress-pdf-privately').then((m) => m.sections),
    'remove-photo-location-gps': () =>
      import('./articles/hi/remove-photo-location-gps').then((m) => m.sections),
    'convert-word-to-pdf-offline': () =>
      import('./articles/hi/convert-word-to-pdf-offline').then((m) => m.sections),
    'remove-background-from-photo': () =>
      import('./articles/hi/remove-background-from-photo').then((m) => m.sections),
    'is-it-safe-to-use-online-pdf-tools': () =>
      import('./articles/hi/is-it-safe-to-use-online-pdf-tools').then((m) => m.sections),
    'reduce-photo-size-to-50kb': () =>
      import('./articles/hi/reduce-photo-size-to-50kb').then((m) => m.sections),
    'reduce-pdf-under-200kb': () =>
      import('./articles/hi/reduce-pdf-under-200kb').then((m) => m.sections),
    'join-pdfs-for-job-application': () =>
      import('./articles/hi/join-pdfs-for-job-application').then((m) => m.sections),
    'resize-signature-image-exam-forms': () =>
      import('./articles/hi/resize-signature-image-exam-forms').then((m) => m.sections),
    'hindi-ocr-pdf-and-images': () =>
      import('./articles/hi/hindi-ocr-pdf-and-images').then((m) => m.sections),
    'marathi-ocr-pdf-and-images': () =>
      import('./articles/hi/marathi-ocr-pdf-and-images').then((m) => m.sections),
    'create-and-scan-qr-codes-privately': () =>
      import('./articles/hi/create-and-scan-qr-codes-privately').then((m) => m.sections),
  },
  mr: {
    'merge-pdfs-without-uploading': () =>
      import('./articles/mr/merge-pdfs-without-uploading').then((m) => m.sections),
    'compress-pdf-privately': () =>
      import('./articles/mr/compress-pdf-privately').then((m) => m.sections),
    'remove-photo-location-gps': () =>
      import('./articles/mr/remove-photo-location-gps').then((m) => m.sections),
    'convert-word-to-pdf-offline': () =>
      import('./articles/mr/convert-word-to-pdf-offline').then((m) => m.sections),
    'remove-background-from-photo': () =>
      import('./articles/mr/remove-background-from-photo').then((m) => m.sections),
    'is-it-safe-to-use-online-pdf-tools': () =>
      import('./articles/mr/is-it-safe-to-use-online-pdf-tools').then((m) => m.sections),
    'reduce-photo-size-to-50kb': () =>
      import('./articles/mr/reduce-photo-size-to-50kb').then((m) => m.sections),
    'reduce-pdf-under-200kb': () =>
      import('./articles/mr/reduce-pdf-under-200kb').then((m) => m.sections),
    'join-pdfs-for-job-application': () =>
      import('./articles/mr/join-pdfs-for-job-application').then((m) => m.sections),
    'resize-signature-image-exam-forms': () =>
      import('./articles/mr/resize-signature-image-exam-forms').then((m) => m.sections),
    'hindi-ocr-pdf-and-images': () =>
      import('./articles/mr/hindi-ocr-pdf-and-images').then((m) => m.sections),
    'marathi-ocr-pdf-and-images': () =>
      import('./articles/mr/marathi-ocr-pdf-and-images').then((m) => m.sections),
    'create-and-scan-qr-codes-privately': () =>
      import('./articles/mr/create-and-scan-qr-codes-privately').then((m) => m.sections),
  },
};

const articleCache = new Map<string, Promise<GuideEntry | undefined>>();

export function loadGuideByPath(
  path: string,
  locale: 'en' | 'hi' | 'mr' = 'en'
): Promise<GuideEntry | undefined> {
  const meta = findGuideMetaByPath(path);
  if (!meta) {
    return Promise.resolve(undefined);
  }
  const localizedLoader =
    locale !== 'en' ? LOCALIZED_ARTICLE_LOADERS_BY_SLUG[locale][meta.slug] : undefined;
  const loader = localizedLoader ?? ARTICLE_LOADERS_BY_SLUG[meta.slug];
  if (!loader) {
    return Promise.resolve(undefined);
  }
  const effectiveLocale = localizedLoader ? locale : 'en';
  const cacheKey = `${effectiveLocale}:${meta.slug}`;
  let cached = articleCache.get(cacheKey);
  if (!cached) {
    const resolvedMeta = getLocalizedGuideMeta(meta, effectiveLocale);
    cached = loader().then((sections) => ({ ...resolvedMeta, sections }));
    articleCache.set(cacheKey, cached);
  }
  return cached;
}
