import { CORE_GUIDE_META } from './meta/corePrivacyAndWorkflows';
import { FORMS_OCR_QR_GUIDE_META } from './meta/formsOcrAndQr';
import {
  GUIDES_INDEX_PATH,
  buildGuideArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuidesIndexBreadcrumbJsonLd,
} from './meta/jsonLd';
import {
  GUIDE_TOOL_LINKS,
  getLocalizedGuideToolLabel,
  splitGuideTextWithToolLinks,
} from './toolLinks';
import type { GuideMeta } from './types';

export {
  GUIDES_INDEX_PATH,
  GUIDE_TOOL_LINKS,
  buildGuideArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuidesIndexBreadcrumbJsonLd,
  getLocalizedGuideToolLabel,
  splitGuideTextWithToolLinks,
};

export const GUIDE_META_LIST: GuideMeta[] = [
  ...CORE_GUIDE_META,
  ...FORMS_OCR_QR_GUIDE_META,
];

export function findGuideMetaByPath(path: string): GuideMeta | undefined {
  return GUIDE_META_LIST.find((guide) => guide.path === path);
}

export function getLocalizedGuideMeta(
  guide: GuideMeta,
  locale: 'en' | 'hi' | 'mr'
): GuideMeta {
  const localized = locale === 'hi' ? guide.hi : locale === 'mr' ? guide.mr : undefined;
  if (!localized) {
    return guide;
  }
  const secondaryLinks =
    localized.secondaryLinks ??
    guide.secondaryLinks?.map((link) => ({
      ...link,
      label: getLocalizedGuideToolLabel(link.path, link.label, locale),
    }));
  return {
    ...guide,
    title: localized.title,
    seoTitle: localized.seoTitle,
    seoDescription: localized.seoDescription,
    summary: localized.summary,
    toolLabel: localized.toolLabel,
    ...(secondaryLinks ? { secondaryLinks } : {}),
  };
}
