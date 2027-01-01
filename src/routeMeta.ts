import { localizePath, type Locale } from './i18n/seo';
import {
  SITE_URL,
  type ToolRouteMeta,
  type ToolSectionInfo,
} from './routeMeta/types';
import { PDF_TOOL_META } from './routeMeta/pdf';
import { CONVERT_TOOL_META } from './routeMeta/convert';
import { IMAGE_TOOL_META } from './routeMeta/image';
import { QR_TOOL_META } from './routeMeta/qr';
import { UTILITY_TOOL_META } from './routeMeta/utilities';
import { DEVELOPER_TOOL_META } from './routeMeta/developer';
import { PRIVATE_TOOL_META } from './routeMeta/private';

export {
  SITE_URL,
  PDF_GROUPS,
  CONVERT_GROUPS,
  IMAGE_GROUPS,
  QR_GROUPS,
  UTILITY_GROUPS,
  DEVELOPER_GROUPS,
  PRIVACY_TOOL_GROUPS,
  type StaticPageSeoMeta,
  type ToolGroup,
  type ToolInputMode,
  type ToolLayoutMode,
  type ToolRouteMeta,
  type ToolSectionInfo,
} from './routeMeta/types';
export { STATIC_PAGE_SEO } from './routeMeta/staticPages';

// Preserve the exact original route ordering so sitemap.xml stays byte-for-byte identical.
export const TOOL_ROUTE_META: ToolRouteMeta[] = [
  ...PDF_TOOL_META.slice(0, 19),
  ...CONVERT_TOOL_META.slice(0, 1),
  ...PDF_TOOL_META.slice(19, 23),
  ...CONVERT_TOOL_META.slice(1),
  ...PDF_TOOL_META.slice(23),
  ...IMAGE_TOOL_META,
  ...QR_TOOL_META,
  ...UTILITY_TOOL_META,
  ...DEVELOPER_TOOL_META,
  ...PRIVATE_TOOL_META,
];

export function getToolSection(tool: ToolRouteMeta, locale: Locale = 'en'): ToolSectionInfo {
  if (tool.path.startsWith('/convert/')) {
    return {
      label: locale === 'hi' ? 'कन्वर्ट' : locale === 'mr' ? 'कन्व्हर्ट' : 'Convert',
      path: '/convert',
    };
  }
  switch (tool.category) {
    case 'pdf':
      return {
        label: locale === 'en' ? 'PDF Tools' : 'PDF टूल्स',
        path: '/pdf',
      };
    case 'image':
      return {
        label: locale === 'hi' ? 'फ़ोटो टूल्स' : locale === 'mr' ? 'फोटो टूल्स' : 'Image Tools',
        path: '/image',
      };
    case 'qr':
      return {
        label: locale === 'en' ? 'QR Tools' : 'QR टूल्स',
        path: '/qr',
      };
    case 'utilities':
      return {
        label: locale === 'hi' ? 'और टूल्स' : locale === 'mr' ? 'आणखी टूल्स' : 'More Tools',
        path: '/utilities',
      };
    case 'developer':
      return {
        label:
          locale === 'hi'
            ? 'डेवलपर टूल्स'
            : locale === 'mr'
              ? 'डेव्हलपर टूल्स'
              : 'Developer Tools',
        path: '/developer',
      };
    case 'private':
      return {
        label:
          locale === 'hi'
            ? 'प्राइवेसी टूल्स'
            : locale === 'mr'
              ? 'प्रायव्हसी टूल्स'
              : 'Privacy Tools',
        path: '/private',
      };
  }
}

export function getRelatedTools(tool: ToolRouteMeta, limit = 4): ToolRouteMeta[] {
  const candidates = TOOL_ROUTE_META.filter((item) => item.path !== tool.path);
  const sameGroupAndCategory = candidates.filter(
    (item) => item.group === tool.group && item.category === tool.category
  );
  const sameCategory = candidates.filter(
    (item) => item.category === tool.category && item.group !== tool.group
  );
  const sameGroupOtherCategory = candidates.filter(
    (item) => item.group === tool.group && item.category !== tool.category
  );
  const remaining = candidates.filter(
    (item) => item.category !== tool.category && item.group !== tool.group
  );

  const ordered = [
    ...sameGroupAndCategory,
    ...sameGroupOtherCategory,
    ...sameCategory,
    ...remaining,
  ];
  return ordered.slice(0, Math.max(0, limit));
}

export function buildToolWebAppJsonLd(tool: ToolRouteMeta): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: `${tool.title} – Private Toolkit`,
    url: `${SITE_URL}${tool.path}`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    browserRequirements: 'Requires JavaScript. Runs locally in a modern web browser.',
    isAccessibleForFree: true,
    description: tool.seoDescription,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

export function buildToolBreadcrumbJsonLd(
  tool: ToolRouteMeta,
  locale: Locale = 'en'
): Record<string, unknown> {
  const section = getToolSection(tool, locale);
  const homeLabel = locale === 'en' ? 'Home' : 'होम';
  const toolLabel =
    locale === 'hi' && tool.hi
      ? tool.hi.heading
      : locale === 'mr' && tool.mr
        ? tool.mr.heading
        : tool.title;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${SITE_URL}${localizePath('/', locale)}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: section.label,
        item: `${SITE_URL}${localizePath(section.path, locale)}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: toolLabel,
        item: `${SITE_URL}${localizePath(tool.path, locale)}`,
      },
    ],
  };
}
