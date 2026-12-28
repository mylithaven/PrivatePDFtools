import type { Locale } from '../../i18n/seo';
import {
  CONVERT_GROUPS,
  DEVELOPER_GROUPS,
  IMAGE_GROUPS,
  PDF_GROUPS,
  PRIVACY_TOOL_GROUPS,
  QR_GROUPS,
  TOOL_ROUTE_META,
  UTILITY_GROUPS,
  type ToolGroup,
  type ToolRouteMeta,
} from '../../routeMeta';
import { HUB_TOOL_LABELS } from '../hubToolLabels';
import { GROUP_LABELS, HUB_CONTENT_BY_LOCALE, IMAGE_CONVERT_PATHS } from './hubContent';
import { HUB_PATHS, type HubPath, type HubToolSection, type LocalizedHubContent } from './types';

export function isConvertHubTool(tool: ToolRouteMeta): boolean {
  return (
    tool.group === 'To PDF' ||
    tool.group === 'From PDF' ||
    IMAGE_CONVERT_PATHS.has(tool.path)
  );
}

export function isHubPath(path: string): path is HubPath {
  return (HUB_PATHS as readonly string[]).includes(path);
}

export function getHubContent(hubPath: HubPath, locale: Locale): LocalizedHubContent {
  return HUB_CONTENT_BY_LOCALE[hubPath][locale];
}

export function getLocalizedGroupLabel(group: ToolGroup, locale: Locale): string {
  return GROUP_LABELS[group][locale] ?? group;
}

export function getLocalizedToolSummary(
  tool: ToolRouteMeta,
  locale: Locale
): { title: string; description: string } {
  if (locale === 'hi' || locale === 'mr') {
    const entry = HUB_TOOL_LABELS[tool.path]?.[locale];
    if (entry) {
      return entry;
    }
  }
  return { title: tool.title, description: tool.description };
}

export function getHubGroups(hubPath: HubPath): readonly ToolGroup[] {
  switch (hubPath) {
    case '/pdf':
      return [...PDF_GROUPS, ...CONVERT_GROUPS];
    case '/convert':
      return [...CONVERT_GROUPS, 'Convert'];
    case '/image':
      return IMAGE_GROUPS;
    case '/qr':
      return QR_GROUPS;
    case '/private':
      return PRIVACY_TOOL_GROUPS;
    case '/utilities':
      return UTILITY_GROUPS;
    case '/developer':
      return DEVELOPER_GROUPS;
  }
}

export function getHubToolSections(hubPath: HubPath, locale: Locale): HubToolSection[] {
  if (hubPath === '/convert') {
    const pdfConvertTools = TOOL_ROUTE_META.filter(
      (tool) => tool.group === 'To PDF' || tool.group === 'From PDF'
    );
    const imageConvertTools = TOOL_ROUTE_META.filter((tool) =>
      IMAGE_CONVERT_PATHS.has(tool.path)
    );
    const imagePrefix = locale === 'en' ? 'Image' : locale === 'hi' ? 'फ़ोटो' : 'फोटो';
    const sections: HubToolSection[] = [];
    for (const group of CONVERT_GROUPS) {
      const items = pdfConvertTools.filter((t) => t.group === group);
      if (items.length > 0) {
        sections.push({
          group,
          label: getLocalizedGroupLabel(group, locale),
          tools: items,
        });
      }
    }
    if (imageConvertTools.length > 0) {
      sections.push({
        group: 'Convert',
        label: `${imagePrefix} · ${getLocalizedGroupLabel('Convert', locale)}`,
        tools: imageConvertTools,
      });
    }
    return sections;
  }

  const categoryMap: Record<Exclude<HubPath, '/convert'>, ToolRouteMeta['category']> = {
    '/pdf': 'pdf',
    '/image': 'image',
    '/qr': 'qr',
    '/private': 'private',
    '/utilities': 'utilities',
    '/developer': 'developer',
  };
  const category = categoryMap[hubPath];
  const categoryTools = TOOL_ROUTE_META.filter((tool) => tool.category === category);
  const groups = getHubGroups(hubPath);
  const sections: HubToolSection[] = [];

  for (const group of groups) {
    const items = categoryTools.filter((tool) => tool.group === group);
    if (items.length > 0) {
      sections.push({
        group,
        label: getLocalizedGroupLabel(group, locale),
        tools: items,
      });
    }
  }
  return sections;
}

export function getHubTools(hubPath: HubPath): ToolRouteMeta[] {
  return getHubToolSections(hubPath, 'en').flatMap((section) => section.tools);
}
