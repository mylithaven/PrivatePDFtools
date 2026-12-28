import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  cleanRecognizedText,
  computeOcrTextStats,
  formatStatusLabel,
  getOcrOfflineAssets,
  normalizeOcrConfidence,
} from './ocrConfig';

test('formatStatusLabel maps known Tesseract statuses and language labels', () => {
  assert.equal(formatStatusLabel('loading tesseract core', 'eng'), 'Loading OCR engine…');
  assert.equal(
    formatStatusLabel('Loading Language Traineddata', 'hin'),
    'Loading local Hindi language data…'
  );
  assert.equal(formatStatusLabel('recognizing text', 'mar'), 'Recognizing text…');
  assert.equal(formatStatusLabel('something else', 'eng'), 'Processing image…');
});

test('cleanRecognizedText, computeOcrTextStats, and normalizeOcrConfidence work cleanly', () => {
  const cleaned = cleanRecognizedText('  Hello   \r\nWorld\t \n  ');
  assert.equal(cleaned, 'Hello\nWorld');
  assert.deepEqual(computeOcrTextStats(cleaned), { characterCount: 10, wordCount: 2 });
  assert.deepEqual(computeOcrTextStats(''), { characterCount: 0, wordCount: 0 });

  assert.equal(normalizeOcrConfidence(87.6), 88);
  assert.equal(normalizeOcrConfidence(-5), 0);
  assert.equal(normalizeOcrConfidence(120), 100);
  assert.equal(normalizeOcrConfidence(Number.NaN), 0);
});

test('getOcrOfflineAssets returns base assets plus requested language traineddata', () => {
  const marAssets = getOcrOfflineAssets('mar');
  assert.equal(marAssets.length, 5);
  assert.equal(marAssets[4], '/tesseract/lang/mar.traineddata.gz');
});
