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
import {
  GUIDES_INDEX_PATH,
  GUIDE_META_LIST,
  buildGuideArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuidesIndexBreadcrumbJsonLd,
  findGuideMetaByPath,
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

export const GUIDE_ENTRIES: GuideEntry[] = GUIDE_META_LIST.map((meta) => ({
  ...meta,
  sections: SECTIONS_BY_SLUG[meta.slug] ?? [],
}));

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
  splitGuideTextWithToolLinks,
};
