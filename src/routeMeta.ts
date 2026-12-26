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

export function getToolSection(tool: ToolRouteMeta): ToolSectionInfo {
  if (tool.path.startsWith('/convert/')) {
    return { label: 'Convert', path: '/convert' };
  }
  switch (tool.category) {
    case 'pdf':
      return { label: 'PDF Tools', path: '/pdf' };
    case 'image':
      return { label: 'Image Tools', path: '/image' };
    case 'qr':
      return { label: 'QR Tools', path: '/qr' };
    case 'utilities':
      return { label: 'More Tools', path: '/utilities' };
    case 'developer':
      return { label: 'Developer Tools', path: '/developer' };
    case 'private':
      return { label: 'Privacy Tools', path: '/private' };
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

export function buildToolBreadcrumbJsonLd(tool: ToolRouteMeta): Record<string, unknown> {
  const section = getToolSection(tool);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: section.label,
        item: `${SITE_URL}${section.path}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tool.title,
        item: `${SITE_URL}${tool.path}`,
      },
    ],
  };
}
