import { sections as compressPdfPrivately } from './articles/compress-pdf-privately';
import { sections as convertWordToPdfOffline } from './articles/convert-word-to-pdf-offline';
import { sections as createAndScanQrCodesPrivately } from './articles/create-and-scan-qr-codes-privately';
import { sections as hindiOcrPdfAndImages } from './articles/hindi-ocr-pdf-and-images';
import { sections as isItSafeToUseOnlinePdfTools } from './articles/is-it-safe-to-use-online-pdf-tools';
import { sections as joinPdfsForJobApplication } from './articles/join-pdfs-for-job-application';
import { sections as marathiOcrPdfAndImages } from './articles/marathi-ocr-pdf-and-images';
import { sections as mergePdfsWithoutUploading } from './articles/merge-pdfs-without-uploading';
import { sections as reducePdfUnder200kb } from './articles/reduce-pdf-under-200kb';
import { sections as reducePhotoSizeTo50kb } from './articles/reduce-photo-size-to-50kb';
import { sections as removeBackgroundFromPhoto } from './articles/remove-background-from-photo';
import { sections as removePhotoLocationGps } from './articles/remove-photo-location-gps';
import { sections as resizeSignatureImageExamForms } from './articles/resize-signature-image-exam-forms';
import { sections as hiJoinPdfsForJobApplication } from './articles/hi/join-pdfs-for-job-application';
import { sections as hiReducePdfUnder200kb } from './articles/hi/reduce-pdf-under-200kb';
import { sections as hiReducePhotoSizeTo50kb } from './articles/hi/reduce-photo-size-to-50kb';
import { sections as mrJoinPdfsForJobApplication } from './articles/mr/join-pdfs-for-job-application';
import { sections as mrReducePdfUnder200kb } from './articles/mr/reduce-pdf-under-200kb';
import { sections as mrReducePhotoSizeTo50kb } from './articles/mr/reduce-photo-size-to-50kb';
import {
  GUIDES_INDEX_PATH,
  GUIDE_META_LIST,
  buildGuideArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuidesIndexBreadcrumbJsonLd,
  findGuideMetaByPath,
  getLocalizedGuideMeta,
  splitGuideTextWithToolLinks,
} from './meta';
import type { GuideEntry, GuideLink, GuideMeta, GuideSection, GuideTextSegment } from './types';

const SECTIONS_BY_SLUG: Record<string, GuideSection[]> = {
  'merge-pdfs-without-uploading': mergePdfsWithoutUploading,
  'compress-pdf-privately': compressPdfPrivately,
  'remove-photo-location-gps': removePhotoLocationGps,
  'convert-word-to-pdf-offline': convertWordToPdfOffline,
  'remove-background-from-photo': removeBackgroundFromPhoto,
  'is-it-safe-to-use-online-pdf-tools': isItSafeToUseOnlinePdfTools,
  'reduce-photo-size-to-50kb': reducePhotoSizeTo50kb,
  'reduce-pdf-under-200kb': reducePdfUnder200kb,
  'join-pdfs-for-job-application': joinPdfsForJobApplication,
  'resize-signature-image-exam-forms': resizeSignatureImageExamForms,
  'hindi-ocr-pdf-and-images': hindiOcrPdfAndImages,
  'marathi-ocr-pdf-and-images': marathiOcrPdfAndImages,
  'create-and-scan-qr-codes-privately': createAndScanQrCodesPrivately,
};

const LOCALIZED_SECTIONS_BY_SLUG: Record<'hi' | 'mr', Record<string, GuideSection[]>> = {
  hi: {
    'reduce-photo-size-to-50kb': hiReducePhotoSizeTo50kb,
    'reduce-pdf-under-200kb': hiReducePdfUnder200kb,
    'join-pdfs-for-job-application': hiJoinPdfsForJobApplication,
  },
  mr: {
    'reduce-photo-size-to-50kb': mrReducePhotoSizeTo50kb,
    'reduce-pdf-under-200kb': mrReducePdfUnder200kb,
    'join-pdfs-for-job-application': mrJoinPdfsForJobApplication,
  },
};

export const GUIDE_ENTRIES: GuideEntry[] = GUIDE_META_LIST.map((meta) => ({
  ...meta,
  sections: SECTIONS_BY_SLUG[meta.slug] ?? [],
}));

export function getLocalizedGuideEntry(
  entry: GuideEntry,
  locale: 'en' | 'hi' | 'mr'
): GuideEntry {
  if (locale === 'en') {
    return entry;
  }
  const localizedSections = LOCALIZED_SECTIONS_BY_SLUG[locale][entry.slug];
  if (!localizedSections) {
    return entry;
  }
  return {
    ...getLocalizedGuideMeta(entry, locale),
    sections: localizedSections,
  };
}

export function findGuideByPath(path: string): GuideEntry | undefined {
  return GUIDE_ENTRIES.find((guide) => guide.path === path);
}

export type { GuideEntry, GuideLink, GuideMeta, GuideSection, GuideTextSegment };
export {
  GUIDES_INDEX_PATH,
  GUIDE_META_LIST,
  buildGuideArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuidesIndexBreadcrumbJsonLd,
  findGuideMetaByPath,
  getLocalizedGuideMeta,
  splitGuideTextWithToolLinks,
};
