import assert from 'node:assert/strict';
import test from 'node:test';
import { matchTools } from '../../lib/smartMatch';
import {
  applyPdfPageCountRanking,
  promoteHintMatchedTools,
} from './smartDropHintRanking';
import type { SmartDropHint } from './smartDropHints';

function makeFile(name: string): File {
  return new File([new Uint8Array([1, 2, 3])], name);
}

test('promoteHintMatchedTools promotes locked PDF and scanned PDF to Popular #1-#2 without duplicates', () => {
  const locked = makeFile('locked.pdf');
  const scanned = makeFile('scan.pdf');
  const base = matchTools(['pdf'], 2);

  const hints: SmartDropHint<File>[] = [
    { id: 'scanned-pdf', count: 1, targetPath: '/pdf/ocr', matchedFiles: [scanned] },
    { id: 'locked-pdf', count: 1, targetPath: '/pdf/unlock', matchedFiles: [locked] },
    { id: 'large-pdf', count: 1, targetPath: '/pdf/compress', matchedFiles: [locked] },
  ];

  const promoted = promoteHintMatchedTools(base, hints, [locked, scanned]);
  const popularPaths = promoted.byGroup.Popular.map((m) => m.tool.path);

  assert.equal(popularPaths[0], '/pdf/unlock');
  assert.equal(popularPaths[1], '/pdf/ocr');
  assert.equal(popularPaths.length, 6);
  assert.equal(new Set(popularPaths).size, popularPaths.length);
  assert.deepEqual(
    promoted.groups.find((g) => g.name === 'Popular')?.tools.map((m) => m.tool.path),
    popularPaths
  );
});

test('promoteHintMatchedTools promotes GPS photo and HEIC image ahead of standard image tools', () => {
  const gps = makeFile('trip.jpg');
  const heic = makeFile('iphone.heic');
  const base = matchTools(['image'], 2);

  const hints: SmartDropHint<File>[] = [
    { id: 'heic-image', count: 1, targetPath: '/image/heic-converter', matchedFiles: [heic] },
    { id: 'gps-photo', count: 1, targetPath: '/image/metadata', matchedFiles: [gps] },
  ];

  const promoted = promoteHintMatchedTools(base, hints, [gps, heic]);
  const popularPaths = promoted.byGroup.Popular.map((m) => m.tool.path);

  assert.equal(popularPaths[0], '/image/metadata');
  assert.equal(popularPaths[1], '/image/heic-converter');
  assert.equal(popularPaths.length, 6);
});

test('promoteHintMatchedTools ignores hints for other file tabs or without targetPath', () => {
  const pdf = makeFile('doc.pdf');
  const gpsPhoto = makeFile('trip.jpg');
  const base = matchTools(['pdf'], 1);

  const unrelatedHints: SmartDropHint<File>[] = [
    { id: 'gps-photo', count: 1, targetPath: '/image/metadata', matchedFiles: [gpsPhoto] },
    { id: 'extension-mismatch', count: 1, targetPath: null, matchedFiles: [pdf], detectedKinds: ['pdf'] },
    { id: 'duplicate-files', count: 1, targetPath: null, matchedFiles: [pdf], duplicateIndices: [0] },
  ];

  const result = promoteHintMatchedTools(base, unrelatedHints, [pdf]);
  assert.equal(result, base);
});

test('applyPdfPageCountRanking demotes /pdf/split out of Popular to end of Edit for a 1-page PDF', () => {
  const single = makeFile('one-page.pdf');
  const base = matchTools(['pdf'], 1);
  assert.ok(base.byGroup.Popular.some((m) => m.tool.path === '/pdf/split'));

  const pageCounts = new Map<File, number>([[single, 1]]);
  const ranked = applyPdfPageCountRanking(base, [single], pageCounts);
  const popularPaths = ranked.byGroup.Popular.map((m) => m.tool.path);
  const editPaths = ranked.byGroup.Edit.map((m) => m.tool.path);

  assert.equal(popularPaths.includes('/pdf/split'), false);
  assert.equal(popularPaths.length, 6);
  assert.equal(editPaths[editPaths.length - 1], '/pdf/split');
});

test('applyPdfPageCountRanking keeps /pdf/merge #1 and demotes /pdf/split when both PDFs are 1 page', () => {
  const a = makeFile('a.pdf');
  const b = makeFile('b.pdf');
  const base = matchTools(['pdf'], 2);

  const pageCounts = new Map<File, number>([
    [a, 1],
    [b, 1],
  ]);
  const ranked = applyPdfPageCountRanking(base, [a, b], pageCounts);
  const popularPaths = ranked.byGroup.Popular.map((m) => m.tool.path);

  assert.equal(popularPaths[0], '/pdf/merge');
  assert.equal(popularPaths.includes('/pdf/split'), false);
  assert.equal(popularPaths.length, 6);
});

test('applyPdfPageCountRanking highlights /pdf/watermark and /pdf/bookmarks after top 2 for multi-page PDFs', () => {
  const report = makeFile('report.pdf');
  const base = matchTools(['pdf'], 1);
  const origTop2 = base.byGroup.Popular.slice(0, 2).map((m) => m.tool.path);

  const pageCounts = new Map<File, number>([[report, 12]]);
  const ranked = applyPdfPageCountRanking(base, [report], pageCounts);
  const popularPaths = ranked.byGroup.Popular.map((m) => m.tool.path);

  assert.deepEqual(popularPaths.slice(0, 2), origTop2);
  assert.equal(popularPaths[2], '/pdf/watermark');
  assert.equal(popularPaths[3], '/pdf/bookmarks');
  assert.equal(popularPaths.length, 6);
  assert.equal(new Set(popularPaths).size, 6);
});

test('promoteHintMatchedTools keeps urgent hints at #1-#2 after applyPdfPageCountRanking', () => {
  const locked = makeFile('locked.pdf');
  const scanned = makeFile('scan.pdf');
  const base = matchTools(['pdf'], 2);

  const pageCounts = new Map<File, number>([
    [locked, 5],
    [scanned, 4],
  ]);
  const pageRanked = applyPdfPageCountRanking(base, [locked, scanned], pageCounts);
  const hints: SmartDropHint<File>[] = [
    { id: 'locked-pdf', count: 1, targetPath: '/pdf/unlock', matchedFiles: [locked] },
    { id: 'scanned-pdf', count: 1, targetPath: '/pdf/ocr', matchedFiles: [scanned] },
  ];

  const finalRanked = promoteHintMatchedTools(pageRanked, hints, [locked, scanned]);
  const popularPaths = finalRanked.byGroup.Popular.map((m) => m.tool.path);

  assert.equal(popularPaths[0], '/pdf/unlock');
  assert.equal(popularPaths[1], '/pdf/ocr');
  assert.equal(popularPaths.includes('/pdf/merge'), true);
  assert.equal(popularPaths.length, 6);
});
