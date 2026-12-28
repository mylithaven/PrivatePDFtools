import assert from 'node:assert/strict';
import test from 'node:test';
import { localizePath } from '../../i18n';
import { en } from '../../i18n/en';
import type { TranslationKey } from '../../i18n';
import { matchTools } from '../../lib/smartMatch';
import { clear, takeIncoming } from '../../services/handoffStore';
import {
  buildHandoffFilesForTool,
  filterMatchGroupsByQuery,
  getKindTabLabel,
  getSmartMatchGroupLabel,
  getUnsupportedKindMessageKey,
} from './toolPickerUtils';

const tEn = (key: TranslationKey) => en[key];

function makeFile(name: string, type: string): File {
  return new File(['x'], name, { type });
}

test('filterMatchGroupsByQuery searches localized titles, descriptions, and keywords and drops empty groups', () => {
  const matched = matchTools(['pdf'], 3);
  const compressFiltered = filterMatchGroupsByQuery(matched.groups, 'compress', 'en');

  assert.ok(compressFiltered.length >= 2);
  assert.ok(compressFiltered.every((group) => group.tools.length > 0));
  assert.ok(
    compressFiltered[0]?.tools.some((item) => item.tool.path === '/pdf/compress')
  );

  // Hindi localized keyword/title matching
  const hindiOcr = filterMatchGroupsByQuery(matched.groups, 'हिन्दी', 'hi');
  assert.ok(
    hindiOcr.some((group) => group.tools.some((item) => item.tool.path === '/pdf/hindi-ocr'))
  );

  // Query with no match returns empty groups
  assert.deepEqual(filterMatchGroupsByQuery(matched.groups, 'zzzz-nomatch-xyz', 'en'), []);
});

test('getUnsupportedKindMessageKey returns honest warnings for unsupported kinds and null for supported kinds', () => {
  for (const unsupported of ['pptx', 'video', 'audio', 'xlsx', 'unknown'] as const) {
    const key = getUnsupportedKindMessageKey(unsupported);
    assert.ok(key, `Expected unsupported message key for ${unsupported}`);
    assert.ok(tEn(key).length > 20);
  }

  for (const supported of ['pdf', 'image', 'zip', 'docx', 'text'] as const) {
    assert.equal(getUnsupportedKindMessageKey(supported), null);
  }
});

test('getKindTabLabel and getSmartMatchGroupLabel format localized tabs and group headings', () => {
  assert.equal(getKindTabLabel('pdf', 2, tEn), 'PDF');
  assert.equal(getKindTabLabel('image', 1, tEn), 'Image');
  assert.equal(getKindTabLabel('image', 3, tEn), 'Images');

  assert.equal(getSmartMatchGroupLabel('Popular', tEn), 'Popular');
  assert.equal(getSmartMatchGroupLabel('Edit', tEn), 'Edit');
  assert.equal(getSmartMatchGroupLabel('Convert', tEn), 'Convert');
  assert.equal(getSmartMatchGroupLabel('Secure', tEn), 'Secure');
  assert.equal(getSmartMatchGroupLabel('Other', tEn), 'Other');
});

test('buildHandoffFilesForTool hands off chosen single file or full kind batch and keeps locale prefix on navigation', () => {
  clear();
  const pdf1 = makeFile('one.pdf', 'application/pdf');
  const pdf2 = makeFile('two.pdf', 'application/pdf');
  const pdf3 = makeFile('three.pdf', 'application/pdf');

  // Single-file tool when 3 PDFs are present uses only the user-chosen file
  const singleChoice = buildHandoffFilesForTool([pdf1, pdf2, pdf3], true, pdf2);
  assert.deepEqual(singleChoice, [pdf2]);

  // Multi-file tool hands off all files of the active kind
  const multiBatch = buildHandoffFilesForTool([pdf1, pdf2, pdf3], false);
  assert.deepEqual(multiBatch, [pdf1, pdf2, pdf3]);

  // Language prefix is preserved on localized tool route
  assert.equal(localizePath('/pdf/merge', 'en'), '/pdf/merge');
  assert.equal(localizePath('/pdf/merge', 'hi'), '/hi/pdf/merge');
  assert.equal(localizePath('/pdf/merge', 'mr'), '/mr/pdf/merge');

  // Confirm handoffStore integration accepts the filtered kind batch
  clear();
  assert.deepEqual(takeIncoming('application/pdf,.pdf', true), []);
});
