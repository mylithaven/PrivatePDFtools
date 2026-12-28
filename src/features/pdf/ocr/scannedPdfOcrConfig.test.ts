import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildOcrCombinedText, getOcrDownloadName } from './scannedPdfOcrConfig';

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
