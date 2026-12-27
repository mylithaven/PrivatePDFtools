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
import { sections as hiCompressPdfPrivately } from './articles/hi/compress-pdf-privately';
import { sections as hiConvertWordToPdfOffline } from './articles/hi/convert-word-to-pdf-offline';
import { sections as hiCreateAndScanQrCodesPrivately } from './articles/hi/create-and-scan-qr-codes-privately';
import { sections as hiHindiOcrPdfAndImages } from './articles/hi/hindi-ocr-pdf-and-images';
import { sections as hiIsItSafeToUseOnlinePdfTools } from './articles/hi/is-it-safe-to-use-online-pdf-tools';
import { sections as hiJoinPdfsForJobApplication } from './articles/hi/join-pdfs-for-job-application';
import { sections as hiMarathiOcrPdfAndImages } from './articles/hi/marathi-ocr-pdf-and-images';
import { sections as hiMergePdfsWithoutUploading } from './articles/hi/merge-pdfs-without-uploading';
import { sections as hiReducePdfUnder200kb } from './articles/hi/reduce-pdf-under-200kb';
import { sections as hiReducePhotoSizeTo50kb } from './articles/hi/reduce-photo-size-to-50kb';
import { sections as hiRemoveBackgroundFromPhoto } from './articles/hi/remove-background-from-photo';
import { sections as hiRemovePhotoLocationGps } from './articles/hi/remove-photo-location-gps';
import { sections as hiResizeSignatureImageExamForms } from './articles/hi/resize-signature-image-exam-forms';
import { sections as mrCompressPdfPrivately } from './articles/mr/compress-pdf-privately';
import { sections as mrConvertWordToPdfOffline } from './articles/mr/convert-word-to-pdf-offline';
import { sections as mrCreateAndScanQrCodesPrivately } from './articles/mr/create-and-scan-qr-codes-privately';
import { sections as mrHindiOcrPdfAndImages } from './articles/mr/hindi-ocr-pdf-and-images';
import { sections as mrIsItSafeToUseOnlinePdfTools } from './articles/mr/is-it-safe-to-use-online-pdf-tools';
import { sections as mrJoinPdfsForJobApplication } from './articles/mr/join-pdfs-for-job-application';
import { sections as mrMarathiOcrPdfAndImages } from './articles/mr/marathi-ocr-pdf-and-images';
import { sections as mrMergePdfsWithoutUploading } from './articles/mr/merge-pdfs-without-uploading';
import { sections as mrReducePdfUnder200kb } from './articles/mr/reduce-pdf-under-200kb';
import { sections as mrReducePhotoSizeTo50kb } from './articles/mr/reduce-photo-size-to-50kb';
import { sections as mrRemoveBackgroundFromPhoto } from './articles/mr/remove-background-from-photo';
import { sections as mrRemovePhotoLocationGps } from './articles/mr/remove-photo-location-gps';
import { sections as mrResizeSignatureImageExamForms } from './articles/mr/resize-signature-image-exam-forms';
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
    'merge-pdfs-without-uploading': hiMergePdfsWithoutUploading,
    'compress-pdf-privately': hiCompressPdfPrivately,
    'remove-photo-location-gps': hiRemovePhotoLocationGps,
    'convert-word-to-pdf-offline': hiConvertWordToPdfOffline,
    'remove-background-from-photo': hiRemoveBackgroundFromPhoto,
    'is-it-safe-to-use-online-pdf-tools': hiIsItSafeToUseOnlinePdfTools,
    'reduce-photo-size-to-50kb': hiReducePhotoSizeTo50kb,
    'reduce-pdf-under-200kb': hiReducePdfUnder200kb,
    'join-pdfs-for-job-application': hiJoinPdfsForJobApplication,
    'resize-signature-image-exam-forms': hiResizeSignatureImageExamForms,
    'hindi-ocr-pdf-and-images': hiHindiOcrPdfAndImages,
    'marathi-ocr-pdf-and-images': hiMarathiOcrPdfAndImages,
    'create-and-scan-qr-codes-privately': hiCreateAndScanQrCodesPrivately,
  },
  mr: {
    'merge-pdfs-without-uploading': mrMergePdfsWithoutUploading,
    'compress-pdf-privately': mrCompressPdfPrivately,
    'remove-photo-location-gps': mrRemovePhotoLocationGps,
    'convert-word-to-pdf-offline': mrConvertWordToPdfOffline,
    'remove-background-from-photo': mrRemoveBackgroundFromPhoto,
    'is-it-safe-to-use-online-pdf-tools': mrIsItSafeToUseOnlinePdfTools,
    'reduce-photo-size-to-50kb': mrReducePhotoSizeTo50kb,
    'reduce-pdf-under-200kb': mrReducePdfUnder200kb,
    'join-pdfs-for-job-application': mrJoinPdfsForJobApplication,
    'resize-signature-image-exam-forms': mrResizeSignatureImageExamForms,
    'hindi-ocr-pdf-and-images': mrHindiOcrPdfAndImages,
    'marathi-ocr-pdf-and-images': mrMarathiOcrPdfAndImages,
    'create-and-scan-qr-codes-privately': mrCreateAndScanQrCodesPrivately,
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
