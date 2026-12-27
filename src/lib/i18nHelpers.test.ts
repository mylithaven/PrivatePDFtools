import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getCurrentLocale,
  loadLocaleDictionary,
  setCurrentLocale,
} from '../i18n/runtime';
import {
  ToolkitError,
  getFriendlyErrorMessage,
  type ToolkitErrorCode,
} from './errors';
import {
  getPopularSearchExamples,
  searchSite,
  searchTools,
} from './toolSearch';
import { POPULAR_SEARCH_EXAMPLES_BY_LOCALE } from './toolSearchLocalizedKeywords';

const ALL_ERROR_CODES: readonly ToolkitErrorCode[] = [
  'INVALID_FILE',
  'CORRUPTED_PDF',
  'ENCRYPTED_PDF',
  'WRONG_PASSWORD',
  'FILE_TOO_LARGE',
  'UNSUPPORTED_FORMAT',
  'UNKNOWN',
];

const DEVANAGARI_RE = /[\u0900-\u097F]/;

test('getFriendlyErrorMessage returns localized Devanagari copy for hi and mr and preserves custom messages', async () => {
  const previousLocale = getCurrentLocale();
  try {
    await Promise.all([loadLocaleDictionary('hi'), loadLocaleDictionary('mr')]);

    for (const code of ALL_ERROR_CODES) {
      const err = new ToolkitError(code);
      const enMsg = getFriendlyErrorMessage(err, 'en');
      const hiMsg = getFriendlyErrorMessage(err, 'hi');
      const mrMsg = getFriendlyErrorMessage(err, 'mr');

      assert.ok(enMsg.length > 0, `en message missing for ${code}`);
      assert.match(hiMsg, DEVANAGARI_RE, `hi message for ${code} should be Devanagari`);
      assert.match(mrMsg, DEVANAGARI_RE, `mr message for ${code} should be Devanagari`);
      assert.notEqual(hiMsg, enMsg, `hi message for ${code} should differ from en`);
      assert.notEqual(mrMsg, enMsg, `mr message for ${code} should differ from en`);
    }

    setCurrentLocale('hi');
    const activeErr = new ToolkitError('WRONG_PASSWORD');
    assert.match(getFriendlyErrorMessage(activeErr), DEVANAGARI_RE);

    const custom = new ToolkitError('UNKNOWN', 'Custom browser quota message');
    assert.equal(getFriendlyErrorMessage(custom, 'hi'), 'Custom browser quota message');
    assert.equal(getFriendlyErrorMessage(custom, 'mr'), 'Custom browser quota message');
  } finally {
    setCurrentLocale(previousLocale);
  }
});

test('searchSite matches all localized popular examples for hi and mr with localized titles and badges', () => {
  const expectedTopPaths = [
    '/pdf/rotate',
    '/image/compress',
    '/convert/word-to-pdf',
    '/pdf/sign',
    '/image/remove-background',
    '/qr/qr-generator',
  ] as const;

  for (const locale of ['hi', 'mr'] as const) {
    const examples = getPopularSearchExamples(locale);
    assert.deepEqual(examples, POPULAR_SEARCH_EXAMPLES_BY_LOCALE[locale]);

    examples.forEach((query, idx) => {
      const results = searchSite(query, locale);
      assert.ok(results.length > 0, `Expected searchSite(${locale}) matches for "${query}"`);
      assert.equal(
        results[0].path,
        expectedTopPaths[idx],
        `Expected top result for (${locale}) "${query}" to be ${expectedTopPaths[idx]}, got ${results[0].path}`
      );
      assert.match(
        `${results[0].title} ${results[0].description}`,
        DEVANAGARI_RE,
        `Top result for (${locale}) "${query}" should include localized copy`
      );
    });
  }
});

test('searchTools and searchSite support transliterated queries and guide search in hi and mr', () => {
  const hiMerge = searchTools('pdf jodo', 'pdf', 'hi');
  assert.ok(hiMerge.length > 0);
  assert.equal(hiMerge[0].path, '/pdf/merge');

  const mrCompress = searchTools('फोटो लहान', 'image', 'mr');
  assert.ok(mrCompress.length > 0);
  assert.equal(mrCompress[0].path, '/image/compress');

  const hiGuides = searchSite('गाइड 50 kb', 'hi');
  assert.ok(hiGuides.some((item) => item.kind === 'guide' && item.path === '/guides/reduce-photo-size-to-50kb'));
});
