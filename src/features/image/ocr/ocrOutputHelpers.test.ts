import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildBatchOcrFilenames,
  formatCombinedOcrText,
  sanitizeOcrFilename,
  summarizeOcrStats,
  type ImageOcrExtractedEntry,
} from './ocrOutputHelpers';

test('buildBatchOcrFilenames deduplicates colliding names and applies language suffix', () => {
  assert.deepEqual(
    buildBatchOcrFilenames(['scan.png', 'Notes.JPG', 'Scan.png'], '-hindi.txt'),
    ['scan-hindi.txt', 'Notes-hindi.txt', 'Scan-hindi-2.txt']
  );

  assert.deepEqual(
    buildBatchOcrFilenames(['photo.webp'], '-marathi.txt', {
      singleCustomFilename: 'form:page*1-marathi.txt',
    }),
    ['formpage1-marathi.txt']
  );
});

test('sanitizeOcrFilename removes invalid characters and falls back when empty', () => {
  assert.equal(sanitizeOcrFilename('   ', '.txt', 'combined-ocr'), 'combined-ocr.txt');
  assert.equal(sanitizeOcrFilename('bill:2026?.txt', '.txt'), 'bill2026.txt');
  assert.equal(sanitizeOcrFilename('page-1.txt', '-hindi.txt'), 'page-1-hindi.txt');
});

test('formatCombinedOcrText joins non-empty entries with headings and skips empty images', () => {
  const entries: ImageOcrExtractedEntry[] = [
    {
      id: '1',
      sourceName: 'page-1.png',
      outputName: 'page-1.txt',
      result: { text: 'Hello world', confidence: 92, wordCount: 2, characterCount: 10 },
    },
    {
      id: '2',
      sourceName: 'blank.png',
      outputName: 'blank.txt',
      result: { text: '   ', confidence: 0, wordCount: 0, characterCount: 0 },
    },
    {
      id: '3',
      sourceName: 'page-2.png',
      outputName: 'page-2.txt',
      result: { text: 'Second page text', confidence: 84, wordCount: 3, characterCount: 14 },
    },
  ];

  assert.equal(
    formatCombinedOcrText(entries, '=== {name} ==='),
    '=== page-1.png ===\n\nHello world\n\n\n=== page-2.png ===\n\nSecond page text'
  );
  assert.deepEqual(summarizeOcrStats(entries), {
    wordCount: 5,
    characterCount: 24,
    avgConfidence: 88,
  });
});
