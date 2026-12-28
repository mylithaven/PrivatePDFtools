import { localizePath, type Locale } from '../../i18n/seo';
import type { GuideMeta } from '../types';
import { GUIDES_INDEX_PATH } from './paths';

export { GUIDES_INDEX_PATH };

export function buildGuidesIndexBreadcrumbJsonLd(
  siteUrl: string,
  locale: Locale = 'en'
): Record<string, unknown> {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  const homeLabel = locale === 'en' ? 'Home' : 'होम';
  const guidesLabel = locale === 'en' ? 'Guides' : 'गाइड्स';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${cleanUrl}${localizePath('/', locale)}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: guidesLabel,
        item: `${cleanUrl}${localizePath(GUIDES_INDEX_PATH, locale)}`,
      },
    ],
  };
}

const DEFAULT_GUIDE_DATE = '2026-12-24';

export function buildGuideArticleJsonLd(
  siteUrl: string,
  guide: Pick<GuideMeta, 'title' | 'seoDescription' | 'path' | 'datePublished' | 'dateModified'>
): Record<string, unknown> {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  const pageUrl = `${cleanUrl}${guide.path}`;
  const datePublished = guide.datePublished ?? DEFAULT_GUIDE_DATE;
  const dateModified = guide.dateModified ?? datePublished;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.seoDescription,
    datePublished,
    dateModified,
    url: pageUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    author: {
      '@type': 'Organization',
      name: 'Private Toolkit',
      url: `${cleanUrl}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Private Toolkit',
      url: `${cleanUrl}/`,
    },
  };
}

export function buildGuideBreadcrumbJsonLd(
  siteUrl: string,
  guide: Pick<GuideMeta, 'title' | 'path'>,
  locale: Locale = 'en'
): Record<string, unknown> {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  const homeLabel = locale === 'en' ? 'Home' : 'होम';
  const guidesLabel = locale === 'en' ? 'Guides' : 'गाइड्स';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${cleanUrl}${localizePath('/', locale)}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: guidesLabel,
        item: `${cleanUrl}${localizePath(GUIDES_INDEX_PATH, locale)}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: guide.title,
        item: `${cleanUrl}${localizePath(guide.path, locale)}`,
      },
    ],
  };
}
