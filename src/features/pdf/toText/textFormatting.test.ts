import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildCombinedTxtFilename,
  formatCombinedPdfTexts,
  formatSinglePdfText,
  type PdfToTextExtractedEntry,
} from './textFormatting';

const sampleMultiPage: PdfToTextExtractedEntry = {
  id: '1',
  sourceName: 'report.pdf',
  outputName: 'report.txt',
  extracted: {
    pages: [
      { pageNumber: 1, text: 'First page content.' },
      { pageNumber: 2, text: '   ' },
      { pageNumber: 3, text: 'Third page content.' },
    ],
    pageCount: 3,
    characterCount: 35,
    wordCount: 6,
    hasText: true,
  },
};

const sampleSinglePage: PdfToTextExtractedEntry = {
  id: '2',
  sourceName: 'notes.pdf',
  outputName: 'notes.txt',
  extracted: {
    pages: [{ pageNumber: 1, text: 'Quick note.' }],
    pageCount: 1,
    characterCount: 10,
    wordCount: 2,
    hasText: true,
  },
};

const sampleScanned: PdfToTextExtractedEntry = {
  id: '3',
  sourceName: 'scan.pdf',
  outputName: 'scan.txt',
  extracted: {
    pages: [{ pageNumber: 1, text: '' }],
    pageCount: 1,
    characterCount: 0,
    wordCount: 0,
    hasText: false,
  },
};

test('formatSinglePdfText formats pages with and without page headers and omits empty pages', () => {
  const withHeaders = formatSinglePdfText(
    {
      ...sampleMultiPage.extracted,
      pages: [
        { pageNumber: 1, text: 'Alpha' },
        { pageNumber: 2, text: '' },
        { pageNumber: 3, text: 'Gamma' },
      ],
    },
    { includePageHeaders: true, pageHeaderTemplate: '--- Page {page} ---' }
  );
  assert.equal(withHeaders, '--- Page 1 ---\nAlpha\n\n--- Page 3 ---\nGamma');

  const withoutHeaders = formatSinglePdfText(sampleSinglePage.extracted, {
    includePageHeaders: true,
    pageHeaderTemplate: '--- Page {page} ---',
  });
  assert.equal(withoutHeaders, 'Quick note.');

  assert.equal(
    formatSinglePdfText(sampleScanned.extracted, {
      includePageHeaders: true,
      pageHeaderTemplate: '--- Page {page} ---',
    }),
    ''
  );
});

test('formatCombinedPdfTexts joins files with headings and skips scanned PDFs', () => {
  const combined = formatCombinedPdfTexts(
    [sampleMultiPage, sampleScanned, sampleSinglePage],
    {
      includePageHeaders: true,
      pageHeaderTemplate: '--- Page {page} ---',
      fileHeadingTemplate: '=== {name} ===',
    }
  );
  assert.equal(
    combined,
    '=== report.pdf ===\n\n--- Page 1 ---\nFirst page content.\n\n--- Page 3 ---\nThird page content.\n\n\n=== notes.pdf ===\n\nQuick note.'
  );
});

test('buildCombinedTxtFilename sanitizes invalid characters and falls back cleanly', () => {
  assert.equal(buildCombinedTxtFilename('my:batch*notes.txt'), 'mybatchnotes.txt');
  assert.equal(buildCombinedTxtFilename('   '), 'combined-text.txt');
});
