import assert from 'node:assert/strict';
import test from 'node:test';
import {
  IMAGE_PDF_SCALE_TIERS,
  buildImagePdfTierPlan,
  sanitizePdfFilename,
  scaleDimensionsToMaxEdge,
  selectSmallestImagePdfCandidate,
} from './imagesToPdf';
import {
  buildPdfToImageBaseNames,
  buildPdfToImageFilename,
  getPdfImageExtension,
} from './pdfToImages';

test('buildPdfToImageBaseNames deduplicates colliding PDF names case-insensitively', () => {
  assert.deepEqual(
    buildPdfToImageBaseNames(['notes.pdf', 'invoice.pdf', 'notes.pdf', 'Notes.PDF', '']),
    ['notes', 'invoice', 'notes-2', 'Notes-3', 'document-5']
  );
});

test('buildPdfToImageFilename pads page numbers and applies format extension', () => {
  assert.equal(getPdfImageExtension('image/jpeg'), 'jpg');
  assert.equal(getPdfImageExtension('image/png'), 'png');
  assert.equal(getPdfImageExtension('image/webp'), 'webp');

  assert.equal(buildPdfToImageFilename('report', 1, 12, 'image/jpeg'), 'report-page-01.jpg');
  assert.equal(buildPdfToImageFilename('report', 12, 12, 'image/webp'), 'report-page-12.webp');
  assert.equal(buildPdfToImageFilename('report-2', 3, 5, 'image/png'), 'report-2-page-3.png');
});

test('buildImagePdfTierPlan adapts starting scale/quality tier from target byte budget', () => {
  const generous = buildImagePdfTierPlan(1024 * 1024, 3);
  assert.deepEqual(generous, IMAGE_PDF_SCALE_TIERS);

  const tight = buildImagePdfTierPlan(120 * 1024, 4);
  assert.ok(tight.length < IMAGE_PDF_SCALE_TIERS.length);
  assert.equal(tight[0]?.maxEdgePx, 1100);
  assert.equal(tight[tight.length - 1]?.maxEdgePx, 640);
});

test('scaleDimensionsToMaxEdge preserves aspect ratio and avoids upscaling', () => {
  assert.deepEqual(scaleDimensionsToMaxEdge(1200, 800, null), { width: 1200, height: 800 });
  assert.deepEqual(scaleDimensionsToMaxEdge(1200, 800, 1600), { width: 1200, height: 800 });
  assert.deepEqual(scaleDimensionsToMaxEdge(4000, 2000, 1000), { width: 1000, height: 500 });
  assert.deepEqual(scaleDimensionsToMaxEdge(1500, 3000, 1500), { width: 750, height: 1500 });
});

test('selectSmallestImagePdfCandidate picks smallest blob for honest fallback', () => {
  const picked = selectSmallestImagePdfCandidate([
    { blob: { size: 420_000 }, usedQuality: 0.56 },
    { blob: { size: 195_000 }, usedQuality: 0.12 },
    { blob: { size: 260_000 }, usedQuality: 0.3 },
  ]);
  assert.equal(picked.blob.size, 195_000);
  assert.equal(picked.usedQuality, 0.12);
});

test('sanitizePdfFilename normalizes names and defaults empty strings', () => {
  assert.equal(sanitizePdfFilename('  '), 'images.pdf');
  assert.equal(sanitizePdfFilename('notes:2026*'), 'notes2026.pdf');
  assert.equal(sanitizePdfFilename('scan.PDF'), 'scan.PDF');
});
