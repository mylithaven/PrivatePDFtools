import assert from 'node:assert/strict';
import test from 'node:test';
import { IMAGE_TOOL_CONTENT } from '../features/image/imageToolContent';
import { PDF_TOOL_CONTENT } from '../features/pdf/pdfToolContent';
import { GUIDE_META_LIST } from '../guides/meta';
import { SITE_URL, TOOL_ROUTE_META } from '../routeMeta';
import { hiSeo } from './hiSeo';
import { mrSeo } from './mrSeo';
import { buildHreflangAlternates, isRouteIndexable } from './seo';

const BATCH_2_TOOL_PATHS = [
  '/pdf/rotate',
  '/pdf/lock',
  '/pdf/to-images',
  '/pdf/images-to-pdf',
  '/image/resize',
  '/image/editor',
  '/image/convert',
  '/utilities/word-counter',
  '/developer/json-formatter',
  '/utilities/age-calculator',
] as const;

const BATCH_3_TOOL_PATHS = [
  '/pdf/unlock',
  '/pdf/sign',
  '/pdf/delete-pages',
  '/pdf/watermark',
  '/pdf/hindi-ocr',
  '/pdf/marathi-ocr',
  '/image/ocr',
  '/image/blur',
  '/qr/upi-qr',
  '/utilities/zip',
] as const;

test('all Hindi and Marathi SEO titles are <= 60 chars and descriptions are <= 155 chars', () => {
  for (const [localeName, entries] of [
    ['hi', hiSeo],
    ['mr', mrSeo],
  ] as const) {
    for (const [routePath, entry] of Object.entries(entries)) {
      assert.ok(entry?.title, `${localeName} ${routePath} missing title`);
      assert.ok(entry?.description, `${localeName} ${routePath} missing description`);
      assert.ok(
        entry.title.length <= 60,
        `${localeName} ${routePath} title exceeds 60 chars (${entry.title.length}): ${entry.title}`
      );
      assert.ok(
        entry.description.length <= 155,
        `${localeName} ${routePath} description exceeds 155 chars (${entry.description.length}): ${entry.description}`
      );
    }
  }
});

test('all indexable localized tool routes have complete heading, intro, steps, privacyLines, and FAQs', () => {
  const staticPaths = new Set(['/', '/about', '/privacy']);
  const guideMap = { ...PDF_TOOL_CONTENT, ...IMAGE_TOOL_CONTENT };
  const routeMetaMap = new Map(TOOL_ROUTE_META.map((item) => [item.path, item]));

  for (const routePath of Object.keys(hiSeo)) {
    if (staticPaths.has(routePath) || routePath.startsWith('/guides/')) continue;
    assert.ok(mrSeo[routePath]?.title && mrSeo[routePath]?.description, `Missing mrSeo for ${routePath}`);

    const meta = routeMetaMap.get(routePath);
    assert.ok(meta, `Missing TOOL_ROUTE_META for ${routePath}`);
    assert.ok(meta.hi?.heading && meta.hi?.staticDescription, `Missing hi routeMeta for ${routePath}`);
    assert.ok(meta.mr?.heading && meta.mr?.staticDescription, `Missing mr routeMeta for ${routePath}`);

    const guide = guideMap[routePath];
    assert.ok(guide, `Missing ToolGuideContent for ${routePath}`);
    for (const loc of ['hi', 'mr'] as const) {
      const body = guide[loc];
      assert.ok(body, `Missing ${loc} guide body for ${routePath}`);
      assert.equal(body.steps.length, 3, `${loc} ${routePath} must have 3 steps`);
      assert.equal(body.privacyLines.length, 2, `${loc} ${routePath} must have 2 privacyLines`);
      assert.equal(body.faqs.length, 3, `${loc} ${routePath} must have 3 FAQs`);
    }
  }
});

test('the translated Batch 2 and Batch 3 tool pages are indexable in hi/mr and emit full hreflang alternates', () => {
  for (const routePath of [...BATCH_2_TOOL_PATHS, ...BATCH_3_TOOL_PATHS]) {
    assert.equal(isRouteIndexable(routePath, 'en'), true);
    assert.equal(isRouteIndexable(routePath, 'hi'), true);
    assert.equal(isRouteIndexable(routePath, 'mr'), true);

    const alternates = buildHreflangAlternates(SITE_URL, routePath);
    assert.deepEqual(
      alternates.map((a) => a.hreflang),
      ['en-IN', 'hi-IN', 'mr-IN', 'x-default']
    );
  }
});

test('the 3 translated Hindi and Marathi guides are indexable, emit hreflang alternates, and use Devanagari titles', () => {
  const translatedGuidePaths = [
    '/guides/reduce-photo-size-to-50kb',
    '/guides/reduce-pdf-under-200kb',
    '/guides/join-pdfs-for-job-application',
  ] as const;

  const devanagariPattern = /[\u0900-\u097F]/;

  for (const routePath of translatedGuidePaths) {
    assert.equal(isRouteIndexable(routePath, 'en'), true);
    assert.equal(isRouteIndexable(routePath, 'hi'), true);
    assert.equal(isRouteIndexable(routePath, 'mr'), true);

    const alternates = buildHreflangAlternates(SITE_URL, routePath);
    assert.deepEqual(
      alternates.map((a) => a.hreflang),
      ['en-IN', 'hi-IN', 'mr-IN', 'x-default']
    );

    const meta = GUIDE_META_LIST.find((g) => g.path === routePath);
    assert.ok(meta, `Missing guide meta for ${routePath}`);
    for (const loc of ['hi', 'mr'] as const) {
      const localized = meta[loc];
      assert.ok(localized, `Missing ${loc} guide meta for ${routePath}`);
      assert.match(localized.title, devanagariPattern, `${loc} ${routePath} title must be Devanagari`);
      assert.match(localized.seoTitle, devanagariPattern, `${loc} ${routePath} seoTitle must be Devanagari`);
      assert.ok(localized.keywords && localized.keywords.length > 0, `${loc} ${routePath} should retain search keywords`);
    }
  }
});
