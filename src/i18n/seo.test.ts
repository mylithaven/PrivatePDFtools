import assert from 'node:assert/strict';
import test from 'node:test';
import { IMAGE_TOOL_CONTENT } from '../features/image/imageToolContent';
import { PDF_TOOL_CONTENT } from '../features/pdf/pdfToolContent';
import { SITE_URL, STATIC_PAGE_SEO, TOOL_ROUTE_META, buildToolBreadcrumbJsonLd } from '../routeMeta';
import {
  GUIDE_META_LIST,
  buildGuideBreadcrumbJsonLd,
  buildGuidesIndexBreadcrumbJsonLd,
  getLocalizedGuideMeta,
} from '../guides/meta';
import { buildStaticPageJsonLd } from '../lib/homeSeo';
import { hiSeo } from './hiSeo';
import { mrSeo } from './mrSeo';
import {
  HREFLANG_CODES,
  TRANSLATED_SEO_PATHS,
  buildHreflangAlternates,
  hasTranslatedSeo,
  isRouteIndexable,
  localizePath,
  registerLocaleSeo,
  resolveLocalizedSeo,
} from './seo';

registerLocaleSeo('hi', hiSeo);
registerLocaleSeo('mr', mrSeo);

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

const PHASE_2A_TOOL_PATHS = [
  '/pdf/redact',
  '/pdf/editor',
  '/image/id-card-merger',
  '/image/passport-photo-sheet',
  '/image/watermark',
  '/image/screenshot-splitter',
  '/qr/qr-reader',
  '/qr/wifi-qr',
  '/qr/contact-qr',
  '/qr/barcode-generator',
] as const;

const PHASE_2B_TOOL_PATHS = [
  '/private/password-generator',
  '/private/sha256',
  '/private/clean-url',
  '/private/lock-file',
  '/private/email-header',
] as const;

const PHASE_2C_TOOL_PATHS = [
  '/convert/markdown-to-pdf',
  '/image/hindi-ocr',
  '/image/marathi-ocr',
  '/image/favicon',
] as const;

const PHASE_3A_TOOL_PATHS = [
  '/pdf/extract',
  '/pdf/reorder',
  '/pdf/duplicate-pages',
  '/pdf/reverse',
  '/pdf/page-tools',
  '/pdf/crop',
  '/pdf/to-text',
  '/pdf/text-to-pdf',
  '/pdf/metadata',
  '/pdf/compare',
  '/pdf/bookmarks',
] as const;

const PHASE_3B_TOOL_PATHS = [
  '/utilities/zip-editor',
  '/utilities/diff-checker',
  '/developer/base64',
  '/developer/csv-json',
  '/developer/jwt-decoder',
  '/developer/uuid-ulid',
  '/developer/timestamp-converter',
] as const;

const HUB_AND_GUIDES_PATHS = [
  '/pdf',
  '/convert',
  '/image',
  '/qr',
  '/utilities',
  '/developer',
  '/private',
  '/guides',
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
  const nonToolPaths = new Set<string>(['/', '/smartdrop', '/about', '/privacy', ...HUB_AND_GUIDES_PATHS]);
  const guideMap = { ...PDF_TOOL_CONTENT, ...IMAGE_TOOL_CONTENT };
  const routeMetaMap = new Map(TOOL_ROUTE_META.map((item) => [item.path, item]));

  for (const routePath of Object.keys(hiSeo)) {
    if (nonToolPaths.has(routePath) || routePath.startsWith('/guides/')) continue;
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

test('all 7 hubs, /guides, /image/heic-converter, and Batch 2/3 + Phase 2A/2B/2C/3A/3B tool pages are indexable in hi/mr with full hreflang', () => {
  for (const routePath of [
    ...HUB_AND_GUIDES_PATHS,
    '/image/heic-converter',
    ...BATCH_2_TOOL_PATHS,
    ...BATCH_3_TOOL_PATHS,
    ...PHASE_2A_TOOL_PATHS,
    ...PHASE_2B_TOOL_PATHS,
    ...PHASE_2C_TOOL_PATHS,
    ...PHASE_3A_TOOL_PATHS,
    ...PHASE_3B_TOOL_PATHS,
  ]) {
    assert.ok(hiSeo[routePath]?.title && hiSeo[routePath]?.description, `Missing hiSeo for ${routePath}`);
    assert.ok(mrSeo[routePath]?.title && mrSeo[routePath]?.description, `Missing mrSeo for ${routePath}`);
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

test('all 13 translated Hindi and Marathi guides are indexable, emit hreflang alternates, and use Devanagari titles', () => {
  const translatedGuidePaths = [
    '/guides/reduce-photo-size-to-50kb',
    '/guides/reduce-pdf-under-200kb',
    '/guides/join-pdfs-for-job-application',
    '/guides/compress-pdf-privately',
    '/guides/is-it-safe-to-use-online-pdf-tools',
    '/guides/resize-signature-image-exam-forms',
    '/guides/hindi-ocr-pdf-and-images',
    '/guides/marathi-ocr-pdf-and-images',
    '/guides/merge-pdfs-without-uploading',
    '/guides/remove-photo-location-gps',
    '/guides/convert-word-to-pdf-offline',
    '/guides/remove-background-from-photo',
    '/guides/create-and-scan-qr-codes-privately',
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

test('tool, guides index, and guide article BreadcrumbList JSON-LD localize root labels and URLs for hi and mr', () => {
  const mergeTool = TOOL_ROUTE_META.find((tool) => tool.path === '/pdf/merge');
  assert.ok(mergeTool, 'Missing /pdf/merge route metadata');

  for (const locale of ['en', 'hi', 'mr'] as const) {
    const toolLd = buildToolBreadcrumbJsonLd(mergeTool, locale) as {
      itemListElement: Array<{ position: number; name: string; item: string }>;
    };
    assert.equal(toolLd.itemListElement.length, 3);
    assert.equal(toolLd.itemListElement[0].name, locale === 'en' ? 'Home' : 'होम');
    assert.equal(
      toolLd.itemListElement[0].item,
      locale === 'en' ? `${SITE_URL}/` : `${SITE_URL}/${locale}`
    );
    assert.equal(toolLd.itemListElement[1].name, locale === 'en' ? 'PDF Tools' : 'PDF टूल्स');
    assert.equal(
      toolLd.itemListElement[2].item,
      locale === 'en' ? `${SITE_URL}/pdf/merge` : `${SITE_URL}/${locale}/pdf/merge`
    );

    const guidesIndexLd = buildGuidesIndexBreadcrumbJsonLd(SITE_URL, locale) as {
      itemListElement: Array<{ position: number; name: string; item: string }>;
    };
    assert.equal(guidesIndexLd.itemListElement[0].name, locale === 'en' ? 'Home' : 'होम');
    assert.equal(guidesIndexLd.itemListElement[1].name, locale === 'en' ? 'Guides' : 'गाइड्स');
    assert.equal(
      guidesIndexLd.itemListElement[1].item,
      locale === 'en' ? `${SITE_URL}/guides` : `${SITE_URL}/${locale}/guides`
    );

    const guide = GUIDE_META_LIST.find((g) => g.path === '/guides/reduce-photo-size-to-50kb');
    assert.ok(guide, 'Missing /guides/reduce-photo-size-to-50kb meta');
    const localizedGuide = getLocalizedGuideMeta(guide, locale);
    const guideLd = buildGuideBreadcrumbJsonLd(SITE_URL, localizedGuide, locale) as {
      itemListElement: Array<{ position: number; name: string; item: string }>;
    };
    assert.equal(guideLd.itemListElement[0].name, locale === 'en' ? 'Home' : 'होम');
    assert.equal(guideLd.itemListElement[1].name, locale === 'en' ? 'Guides' : 'गाइड्स');
    assert.equal(guideLd.itemListElement[2].name, localizedGuide.title);
    assert.equal(
      guideLd.itemListElement[2].item,
      locale === 'en'
        ? `${SITE_URL}/guides/reduce-photo-size-to-50kb`
        : `${SITE_URL}/${locale}/guides/reduce-photo-size-to-50kb`
    );
  }
});

test('/privacy and /about emit localized WebPage and AboutPage JSON-LD in en, hi, and mr', () => {
  for (const pagePath of ['/privacy', '/about'] as const) {
    const meta = STATIC_PAGE_SEO.find((page) => page.path === pagePath);
    assert.ok(meta, `Missing STATIC_PAGE_SEO for ${pagePath}`);
    const expectedType = pagePath === '/privacy' ? 'WebPage' : 'AboutPage';

    for (const locale of ['en', 'hi', 'mr'] as const) {
      const { title, description } = resolveLocalizedSeo(
        pagePath,
        locale,
        meta.seoTitle,
        meta.seoDescription
      );
      const ld = buildStaticPageJsonLd(SITE_URL, pagePath, locale, title, description);
      assert.equal(ld['@context'], 'https://schema.org');
      assert.equal(ld['@type'], expectedType);
      assert.equal(ld.name, title);
      assert.equal(ld.description, description);
      assert.equal(ld.url, `${SITE_URL}${localizePath(pagePath, locale)}`);
      assert.equal(ld.inLanguage, HREFLANG_CODES[locale]);
    }
  }
});

test('TRANSLATED_SEO_PATHS matches every hiSeo and mrSeo entry with non-empty title and description', () => {
  for (const [locale, entries] of [
    ['hi', hiSeo],
    ['mr', mrSeo],
  ] as const) {
    const expected = Object.keys(entries)
      .filter((routePath) => Boolean(entries[routePath]?.title?.trim() && entries[routePath]?.description?.trim()))
      .sort();
    const actual = Array.from(TRANSLATED_SEO_PATHS[locale]).sort();
    assert.deepEqual(actual, expected, `TRANSLATED_SEO_PATHS.${locale} drifted from ${locale}Seo`);

    for (const routePath of expected) {
      assert.equal(hasTranslatedSeo(routePath, locale), true, `hasTranslatedSeo failed for ${locale} ${routePath}`);
    }
    assert.equal(hasTranslatedSeo('/does-not-exist', locale), false);
  }
});
