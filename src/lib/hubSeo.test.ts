import assert from 'node:assert/strict';
import test from 'node:test';
import { LOCALES } from '../i18n/seo';
import { SITE_URL, TOOL_ROUTE_META } from '../routeMeta';
import {
  HUB_PATHS,
  buildHubJsonLd,
  getHubContent,
  getHubTools,
  getLocalizedToolSummary,
} from './hubSeo';
import { HUB_TOOL_LABELS } from './hubToolLabels';
import { renderHubBodyHtml } from './staticPagePrerender';

test('every tool in TOOL_ROUTE_META has localized Hindi and Marathi hub labels', () => {
  for (const tool of TOOL_ROUTE_META) {
    const entry = HUB_TOOL_LABELS[tool.path];
    assert.ok(entry, `Missing HUB_TOOL_LABELS entry for ${tool.path}`);
    assert.ok(entry.hi.title.trim(), `Missing hi title for ${tool.path}`);
    assert.ok(entry.hi.description.trim(), `Missing hi description for ${tool.path}`);
    assert.ok(entry.mr.title.trim(), `Missing mr title for ${tool.path}`);
    assert.ok(entry.mr.description.trim(), `Missing mr description for ${tool.path}`);
  }
});

test('all six hub pages emit 2-3 sentence intros, complete tool lists, and CollectionPage + ItemList JSON-LD in all locales', () => {
  for (const hubPath of HUB_PATHS) {
    const tools = getHubTools(hubPath);
    assert.ok(tools.length >= 5, `${hubPath} should list its tools`);

    for (const locale of LOCALES) {
      const content = getHubContent(hubPath, locale);
      assert.ok(content.heading.trim());
      assert.ok(content.intro.trim());
      const sentenceCount = content.intro
        .split(/(?:[.!?](?=\s|$)|।)+/)
        .filter((s) => s.trim().length > 0).length;
      assert.ok(
        sentenceCount >= 2 && sentenceCount <= 3,
        `${hubPath} (${locale}) intro should have 2-3 sentences, got ${sentenceCount}`
      );

      const jsonLd = buildHubJsonLd(SITE_URL, hubPath, locale);
      assert.equal(jsonLd.length, 2);
      const collection = jsonLd[0] as Record<string, unknown>;
      const itemList = jsonLd[1] as Record<string, unknown>;
      assert.equal(collection['@type'], 'CollectionPage');
      assert.equal(itemList['@type'], 'ItemList');
      assert.equal(collection.description, content.intro);
      assert.equal(itemList.numberOfItems, tools.length);
      assert.deepEqual(collection.mainEntity, { '@id': itemList['@id'] });

      const items = itemList.itemListElement as Array<Record<string, unknown>>;
      assert.equal(items.length, tools.length);

      const escapeHtml = (s: string) =>
        s
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      const html = renderHubBodyHtml(hubPath, locale);
      for (const tool of tools) {
        const summary = getLocalizedToolSummary(tool, locale);
        assert.ok(
          html.includes(escapeHtml(summary.title)),
          `${hubPath} (${locale}) HTML missing title: ${summary.title}`
        );
        assert.ok(
          html.includes(escapeHtml(summary.description)),
          `${hubPath} (${locale}) HTML missing description: ${summary.description}`
        );
      }
    }
  }
});
