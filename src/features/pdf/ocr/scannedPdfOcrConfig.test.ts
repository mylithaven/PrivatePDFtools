import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  buildBatchPdfOcrFilenames,
  buildOcrCombinedText,
  formatCombinedPdfOcrText,
  getOcrDownloadName,
  isLargePdfForOcr,
  sanitizePdfOcrFilename,
  SLOW_PDF_OCR_PAGE_THRESHOLD,
  summarizePdfOcrStats,
} from './scannedPdfOcrConfig';

test('buildOcrCombinedText handles null, single page, and multi-page headers', () => {
  assert.equal(buildOcrCombinedText(null, true), '');
  assert.equal(
    buildOcrCombinedText({ pages: [{ pageNumber: 1, text: 'Hello', confidence: 95 }] }, true),
    'Hello'
  );

  const twoPages = {
    pages: [
      { pageNumber: 1, text: 'First page', confidence: 90 },
      { pageNumber: 2, text: '', confidence: 0 },
      { pageNumber: 3, text: 'Third page', confidence: 92 },
    ],
  };
  assert.equal(buildOcrCombinedText(twoPages, false), 'First page\n\nThird page');
  assert.equal(
    buildOcrCombinedText(twoPages, true),
    '--- Page 1 ---\nFirst page\n\n--- Page 2 ---\n\n\n--- Page 3 ---\nThird page'
  );
});

test('getOcrDownloadName strips .pdf extension and falls back when missing or empty', () => {
  assert.equal(getOcrDownloadName(null, '-ocr.txt'), 'ocr-pdf-text-ocr.txt');
  assert.equal(getOcrDownloadName('scan.PDF', '-ocr.txt'), 'scan-ocr.txt');
  assert.equal(getOcrDownloadName('.pdf', '-hindi-ocr.txt'), 'document-hindi-ocr.txt');
  assert.equal(getOcrDownloadName('notes.pdf', '-marathi-ocr.txt'), 'notes-marathi-ocr.txt');
});

test('isLargePdfForOcr warns strictly above 30 pages', () => {
  assert.equal(SLOW_PDF_OCR_PAGE_THRESHOLD, 30);
  assert.equal(isLargePdfForOcr(null), false);
  assert.equal(isLargePdfForOcr(30), false);
  assert.equal(isLargePdfForOcr(31), true);
  assert.equal(isLargePdfForOcr(120), true);
});

test('buildBatchPdfOcrFilenames deduplicates colliding PDF names cleanly', () => {
  assert.deepEqual(
    buildBatchPdfOcrFilenames(['Scan.pdf', 'Scan.PDF', 'notes.pdf'], '-ocr.txt'),
    ['Scan-ocr.txt', 'Scan-ocr-2.txt', 'notes-ocr.txt']
  );
});

test('sanitizePdfOcrFilename strips unsafe characters and ensures .txt extension', () => {
  assert.equal(sanitizePdfOcrFilename('  my:file?.txt ', '-ocr.txt'), 'my-file-.txt');
  assert.equal(sanitizePdfOcrFilename('   ', '-hindi-ocr.txt', 'fallback'), 'fallback-hindi-ocr.txt');
});

test('formatCombinedPdfOcrText skips empty PDFs and applies per-file heading', () => {
  const text = formatCombinedPdfOcrText(
    [
      {
        id: '1',
        sourceName: 'a.pdf',
        outputName: 'a-ocr.txt',
        result: {
          pages: [
            { pageNumber: 1, text: 'Alpha', confidence: 90 },
            { pageNumber: 2, text: 'Beta', confidence: 80 },
          ],
          pageCount: 2,
          confidence: 85,
          wordCount: 2,
          characterCount: 9,
          hasText: true,
        },
      },
      {
        id: '2',
        sourceName: 'blank.pdf',
        outputName: 'blank-ocr.txt',
        result: {
          pages: [{ pageNumber: 1, text: '', confidence: 0 }],
          pageCount: 1,
          confidence: 0,
          wordCount: 0,
          characterCount: 0,
          hasText: false,
        },
      },
      {
        id: '3',
        sourceName: 'b.pdf',
        outputName: 'b-ocr.txt',
        result: {
          pages: [{ pageNumber: 1, text: 'Gamma', confidence: 95 }],
          pageCount: 1,
          confidence: 95,
          wordCount: 1,
          characterCount: 5,
          hasText: true,
        },
      },
    ],
    true,
    '=== {name} ==='
  );

  assert.equal(
    text,
    '=== a.pdf ===\n--- Page 1 ---\nAlpha\n\n--- Page 2 ---\nBeta\n\n=== b.pdf ===\nGamma'
  );
});

test('summarizePdfOcrStats aggregates words/chars and averages confidence', () => {
  assert.deepEqual(summarizePdfOcrStats([]), {
    wordCount: 0,
    characterCount: 0,
    avgConfidence: 0,
  });

  const stats = summarizePdfOcrStats([
    {
      id: '1',
      sourceName: 'a.pdf',
      outputName: 'a-ocr.txt',
      result: {
        pages: [],
        pageCount: 1,
        confidence: 80,
        wordCount: 10,
        characterCount: 50,
        hasText: true,
      },
    },
    {
      id: '2',
      sourceName: 'b.pdf',
      outputName: 'b-ocr.txt',
      result: {
        pages: [],
        pageCount: 2,
        confidence: 91,
        wordCount: 20,
        characterCount: 100,
        hasText: true,
      },
    },
  ]);

  assert.deepEqual(stats, { wordCount: 30, characterCount: 150, avgConfidence: 86 });
});
