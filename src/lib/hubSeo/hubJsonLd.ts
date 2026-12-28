import { HREFLANG_CODES, localizePath, type Locale } from '../../i18n/seo';
import { getHubContent, getHubTools, getLocalizedToolSummary } from './hubQueries';
import type { HubPath } from './types';

export function buildHubJsonLd(
  siteUrl: string,
  hubPath: HubPath,
  locale: Locale = 'en'
): Array<Record<string, unknown>> {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  const content = getHubContent(hubPath, locale);
  const tools = getHubTools(hubPath);
  const pageUrl = `${cleanUrl}${localizePath(hubPath, locale)}`;

  const itemListElements = tools.map((tool, index) => {
    const summary = getLocalizedToolSummary(tool, locale);
    return {
      '@type': 'ListItem',
      position: index + 1,
      name: summary.title,
      description: summary.description,
      url: `${cleanUrl}${localizePath(tool.path, locale)}`,
    };
  });

  const itemListId = `${pageUrl}#itemlist`;

  const itemList: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': itemListId,
    name: content.heading,
    url: pageUrl,
    numberOfItems: itemListElements.length,
    itemListElement: itemListElements,
  };

  const collectionPage: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${content.heading} – Private Toolkit`,
    description: content.intro,
    url: pageUrl,
    inLanguage: HREFLANG_CODES[locale],
    mainEntity: {
      '@id': itemListId,
    },
  };

  return [collectionPage, itemList];
}
