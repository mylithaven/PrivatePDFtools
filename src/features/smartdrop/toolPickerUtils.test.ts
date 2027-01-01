import assert from 'node:assert/strict';
import test from 'node:test';
import { localizePath } from '../../i18n';
import { en } from '../../i18n/en';
import type { TranslationKey } from '../../i18n';
import { groupFilesByKind } from '../../lib/fileKinds';
import { matchTools } from '../../lib/smartMatch';
import { clear, takeIncoming } from '../../services/handoffStore';
import { getQuickActionsForKind, getQuickActionsForKinds } from './quickActionConfig';
import {
  buildCrossKindMatchResult,
  buildHandoffFilesForTool,
  filterMatchGroupsByQuery,
  getKindTabLabel,
  getMatchingFilesForTool,
  getSmartMatchGroupLabel,
  getUnsupportedKindMessageKey,
} from './toolPickerUtils';

const tEn = (key: TranslationKey) => en[key];

function makeFile(name: string, type: string, content: BlobPart = 'x'): File {
  return new File([content], name, { type });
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

test('filterMatchGroupsByQuery and quick-action search support synonyms and edit-distance-1 typos', () => {
  const pdfMatched = matchTools(['pdf'], 2);

  // Everyday synonyms
  const shrinkResults = filterMatchGroupsByQuery(pdfMatched.groups, 'shrink', 'en');
  assert.ok(shrinkResults.some((g) => g.tools.some((i) => i.tool.path === '/pdf/compress')));

  const blackoutResults = filterMatchGroupsByQuery(pdfMatched.groups, 'blackout', 'en');
  assert.ok(blackoutResults.some((g) => g.tools.some((i) => i.tool.path === '/pdf/redact')));

  const censorResults = filterMatchGroupsByQuery(pdfMatched.groups, 'censor', 'en');
  assert.ok(censorResults.some((g) => g.tools.some((i) => i.tool.path === '/pdf/redact')));

  const appendResults = filterMatchGroupsByQuery(pdfMatched.groups, 'append', 'en');
  assert.ok(appendResults.some((g) => g.tools.some((i) => i.tool.path === '/pdf/merge')));

  // Edit-distance-1 typos (5+ chars)
  const typoCompress = filterMatchGroupsByQuery(pdfMatched.groups, 'comprss', 'en');
  assert.ok(typoCompress.some((g) => g.tools.some((i) => i.tool.path === '/pdf/compress')));

  const typoRotate = filterMatchGroupsByQuery(pdfMatched.groups, 'roate', 'en');
  assert.ok(typoRotate.some((g) => g.tools.some((i) => i.tool.path === '/pdf/rotate')));

  const typoEncrypt = filterMatchGroupsByQuery(pdfMatched.groups, 'encrpt', 'en');
  assert.ok(typoEncrypt.some((g) => g.tools.some((i) => i.tool.path === '/pdf/lock')));

  // Quick action search supports typos/synonyms as well
  const quickTypo = getQuickActionsForKind('pdf', 'comprss', tEn);
  assert.ok(quickTypo.some((a) => a.id === 'pdf-compress'));
});

test('buildCrossKindMatchResult respects per-kind minFiles and getMatchingFilesForTool isolates compatible files', async () => {
  const pdfFile = makeFile('one.pdf', 'application/pdf', '%PDF-1.4\n');
  const jpgHeader = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10]);
  const img1 = makeFile('a.jpg', 'image/jpeg', jpgHeader);
  const img2 = makeFile('b.jpg', 'image/jpeg', jpgHeader);

  const grouped = await groupFilesByKind([pdfFile, img1, img2]);

  const cross = buildCrossKindMatchResult(grouped);
  const allPaths = cross.groups.flatMap((g) => g.tools.map((t) => t.tool.path));

  // Total files = 3, but only 1 PDF -> /pdf/merge (minFiles: 2) must be excluded, while /image/id-card-merger (minFiles: 2, 2 images) is eligible
  assert.equal(allPaths.includes('/pdf/merge'), false);
  assert.equal(allPaths.includes('/image/id-card-merger'), true);

  const rotatePdf = cross.groups.flatMap((g) => g.tools).find((t) => t.tool.path === '/pdf/rotate');
  assert.ok(rotatePdf);
  assert.deepEqual(getMatchingFilesForTool(rotatePdf, grouped, [img1, img2]), [pdfFile]);

  const resizeImg = cross.groups.flatMap((g) => g.tools).find((t) => t.tool.path === '/image/resize');
  assert.ok(resizeImg);
  assert.deepEqual(getMatchingFilesForTool(resizeImg, grouped, [pdfFile]), [img1, img2]);

  const crossActions = getQuickActionsForKinds(['pdf', 'image'], 'resize', tEn);
  assert.ok(crossActions.some((a) => a.id === 'resize'));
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

  const singleChoice = buildHandoffFilesForTool([pdf1, pdf2, pdf3], true, pdf2);
  assert.deepEqual(singleChoice, [pdf2]);

  const multiBatch = buildHandoffFilesForTool([pdf1, pdf2, pdf3], false);
  assert.deepEqual(multiBatch, [pdf1, pdf2, pdf3]);

  assert.equal(localizePath('/pdf/merge', 'en'), '/pdf/merge');
  assert.equal(localizePath('/pdf/merge', 'hi'), '/hi/pdf/merge');
  assert.equal(localizePath('/pdf/merge', 'mr'), '/mr/pdf/merge');

  clear();
  assert.deepEqual(takeIncoming('application/pdf,.pdf', true), []);
});
