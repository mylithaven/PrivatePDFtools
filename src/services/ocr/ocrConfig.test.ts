import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  cleanRecognizedText,
  computeOcrTextStats,
  formatStatusLabel,
  getOcrOfflineAssets,
  normalizeOcrConfidence,
  OCR_LANGUAGES,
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

test('getOcrOfflineAssets returns Tesseract base assets, 7 PDF.js WASM runtime files, and language traineddata', () => {
  const expectedPdfjsWasm = [
    '/pdfjs-wasm/openjpeg.wasm',
    '/pdfjs-wasm/openjpeg_nowasm_fallback.js',
    '/pdfjs-wasm/jbig2.wasm',
    '/pdfjs-wasm/jbig2_nowasm_fallback.js',
    '/pdfjs-wasm/qcms_bg.wasm',
    '/pdfjs-wasm/quickjs-eval.wasm',
    '/pdfjs-wasm/quickjs-eval.js',
  ];

  const marAssets = getOcrOfflineAssets('mar');
  assert.equal(marAssets.length, 12);
  for (const url of expectedPdfjsWasm) {
    assert.ok(marAssets.includes(url), `missing ${url}`);
  }
  assert.ok(marAssets.every((url) => !url.includes('LICENSE_')));
  assert.equal(marAssets[marAssets.length - 1], '/tesseract/lang/mar.traineddata.gz');

  assert.equal(OCR_LANGUAGES.eng.totalOfflineSizeLabel, '~15 MB');
  assert.equal(OCR_LANGUAGES.hin.totalOfflineSizeLabel, '~14 MB');
  assert.equal(OCR_LANGUAGES.mar.totalOfflineSizeLabel, '~15 MB');
});
