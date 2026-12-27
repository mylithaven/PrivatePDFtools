import assert from 'node:assert/strict';
import test from 'node:test';
import { HUB_TOOL_LABELS } from '../lib/hubToolLabels';
import {
  GUIDE_META_LIST,
  GUIDE_TOOL_LINKS,
  getLocalizedGuideMeta,
  splitGuideTextWithToolLinks,
} from './meta';
import type { GuideMeta } from './types';

test('splitGuideTextWithToolLinks keeps English matching and rejects partial words', () => {
  assert.deepEqual(splitGuideTextWithToolLinks('Open Merge PDF, Split PDF now.'), [
    { text: 'Open ' },
    { text: 'Merge PDF', href: '/pdf/merge' },
    { text: ', ' },
    { text: 'Split PDF', href: '/pdf/split' },
    { text: ' now.' },
  ]);

  assert.deepEqual(splitGuideTextWithToolLinks('Do not match Image CompressX here.', 'en'), [
    { text: 'Do not match Image CompressX here.' },
  ]);

  // Devanagari labels should not auto-link on the English locale.
  assert.deepEqual(splitGuideTextWithToolLinks('पहले PDF मर्ज करें।', 'en'), [
    { text: 'पहले PDF मर्ज करें।' },
  ]);
});

test('splitGuideTextWithToolLinks matches Hindi and Marathi tool names and English aliases', () => {
  assert.deepEqual(
    splitGuideTextWithToolLinks('पहले PDF मर्ज करें, फिर PDF छोटा करें (Compress)।', 'hi'),
    [
      { text: 'पहले ' },
      { text: 'PDF मर्ज करें', href: '/pdf/merge' },
      { text: ', फिर ' },
      { text: 'PDF छोटा करें (Compress)', href: '/pdf/compress' },
      { text: '।' },
    ]
  );

  // Stripped trailing parenthetical alias matches natural prose.
  assert.deepEqual(splitGuideTextWithToolLinks('बाद में PDF छोटा करें।', 'hi'), [
    { text: 'बाद में ' },
    { text: 'PDF छोटा करें', href: '/pdf/compress' },
    { text: '।' },
  ]);

  assert.deepEqual(splitGuideTextWithToolLinks('नंतर PDF साइज कमी करा आणि PDF जोडा.', 'mr'), [
    { text: 'नंतर ' },
    { text: 'PDF साइज कमी करा', href: '/pdf/compress' },
    { text: ' आणि ' },
    { text: 'PDF जोडा', href: '/pdf/merge' },
    { text: '.' },
  ]);

  // Existing English tool names inside Devanagari sentences keep linking.
  assert.deepEqual(splitGuideTextWithToolLinks('इस साइट पर Image Compress खोलें।', 'hi'), [
    { text: 'इस साइट पर ' },
    { text: 'Image Compress', href: '/image/compress' },
    { text: ' खोलें।' },
  ]);
  assert.deepEqual(splitGuideTextWithToolLinks('Merge PDF उघडा आणि पुढे जा.', 'mr'), [
    { text: 'Merge PDF', href: '/pdf/merge' },
    { text: ' उघडा आणि पुढे जा.' },
  ]);
});

test('splitGuideTextWithToolLinks respects Devanagari boundaries and adjacent links', () => {
  // Reject extended Devanagari words sharing the same prefix.
  assert.deepEqual(splitGuideTextWithToolLinks('हम PDF मर्ज करेंगे।', 'hi'), [
    { text: 'हम PDF मर्ज करेंगे।' },
  ]);
  assert.deepEqual(splitGuideTextWithToolLinks('आपण PDF जोडावे.', 'mr'), [
    { text: 'आपण PDF जोडावे.' },
  ]);

  // Match back-to-back links separated by punctuation or a single space.
  assert.deepEqual(splitGuideTextWithToolLinks('Merge PDF Split PDF', 'en'), [
    { text: 'Merge PDF', href: '/pdf/merge' },
    { text: ' ' },
    { text: 'Split PDF', href: '/pdf/split' },
  ]);
  assert.deepEqual(splitGuideTextWithToolLinks('PDF मर्ज करें, PDF स्प्लिट करें', 'hi'), [
    { text: 'PDF मर्ज करें', href: '/pdf/merge' },
    { text: ', ' },
    { text: 'PDF स्प्लिट करें', href: '/pdf/split' },
  ]);

  // Match longest label first.
  assert.deepEqual(splitGuideTextWithToolLinks('Use Hindi PDF OCR or Marathi PDF OCR.', 'en'), [
    { text: 'Use ' },
    { text: 'Hindi PDF OCR', href: '/pdf/hindi-ocr' },
    { text: ' or ' },
    { text: 'Marathi PDF OCR', href: '/pdf/marathi-ocr' },
    { text: '.' },
  ]);
});

test('every guide tool link path exists in HUB_TOOL_LABELS for hi and mr', () => {
  const paths = new Set(GUIDE_TOOL_LINKS.map((item) => item.path));
  for (const guide of GUIDE_META_LIST) {
    for (const link of guide.secondaryLinks ?? []) {
      paths.add(link.path);
    }
  }
  for (const path of paths) {
    assert.ok(HUB_TOOL_LABELS[path]?.hi?.title, `Missing hi HUB_TOOL_LABELS title for ${path}`);
    assert.ok(HUB_TOOL_LABELS[path]?.mr?.title, `Missing mr HUB_TOOL_LABELS title for ${path}`);
  }
});

test('getLocalizedGuideMeta localizes secondaryLinks for translated guides and respects overrides', () => {
  const translated = GUIDE_META_LIST.find((g) => g.path === '/guides/reduce-photo-size-to-50kb');
  assert.ok(translated);
  assert.deepEqual(
    getLocalizedGuideMeta(translated, 'en').secondaryLinks?.map((l) => l.label),
    ['Image Resize', 'Crop & Edit Image']
  );
  assert.deepEqual(
    getLocalizedGuideMeta(translated, 'hi').secondaryLinks?.map((l) => l.label),
    [HUB_TOOL_LABELS['/image/resize'].hi.title, HUB_TOOL_LABELS['/image/editor'].hi.title]
  );
  assert.deepEqual(
    getLocalizedGuideMeta(translated, 'mr').secondaryLinks?.map((l) => l.label),
    [HUB_TOOL_LABELS['/image/resize'].mr.title, HUB_TOOL_LABELS['/image/editor'].mr.title]
  );

  // Untranslated guides remain untouched so English headings never mix with localized footer links.
  const untranslated: GuideMeta = { ...translated, hi: undefined, mr: undefined };
  assert.equal(getLocalizedGuideMeta(untranslated, 'hi'), untranslated);
  assert.equal(getLocalizedGuideMeta(untranslated, 'mr'), untranslated);

  // Every real guide in GUIDE_META_LIST now carries both hi and mr localized metadata.
  for (const guide of GUIDE_META_LIST) {
    assert.ok(guide.hi, `Expected hi metadata for ${guide.path}`);
    assert.ok(guide.mr, `Expected mr metadata for ${guide.path}`);
  }

  // Explicit localized secondaryLinks override takes precedence.
  const customGuide: GuideMeta = {
    ...translated,
    hi: {
      ...translated.hi!,
      secondaryLinks: [{ path: '/image/resize', label: 'कस्टम लेबल' }],
    },
  };
  assert.deepEqual(getLocalizedGuideMeta(customGuide, 'hi').secondaryLinks, [
    { path: '/image/resize', label: 'कस्टम लेबल' },
  ]);
});
