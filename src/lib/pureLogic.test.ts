import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parsePageRanges } from '../services/pdfService';
import { parseAndCleanUrl } from '../features/private/CleanUrlTool';
import {
  calculateAge,
  daysInMonth,
  isLeapYear,
  parseIsoDate,
} from '../features/utilities/AgeCalculatorTool';
import {
  base64ToBytes,
  bytesToBase64,
  parseDataUri,
} from './base64';
import { offsetToLineCol } from '../features/utilities/JsonFormatterTool';
import {
  computeEan13CheckDigit,
  validateBarcodeInput,
} from '../features/utilities/BarcodeGeneratorTool';
import { buildUpiPayload } from '../features/utilities/qrPayloads';

// --- parsePageRanges ---
test('parsePageRanges parses single pages, ranges, and whitespace', () => {
  assert.deepEqual(parsePageRanges('1, 3-5, 8', 10), [[1], [3, 4, 5], [8]]);
  assert.deepEqual(parsePageRanges(' 2 - 2 , , 4 ', 5), [[2], [4]]);
});

test('parsePageRanges throws on empty, out-of-bounds, reversed, or malformed input', () => {
  assert.throws(() => parsePageRanges('', 5));
  assert.throws(() => parsePageRanges('0', 5));
  assert.throws(() => parsePageRanges('6', 5));
  assert.throws(() => parsePageRanges('4-2', 5));
  assert.throws(() => parsePageRanges('1-2-3', 5));
  assert.throws(() => parsePageRanges('abc', 5));
});

// --- parseAndCleanUrl ---
test('parseAndCleanUrl drops tracking params while keeping raw encoding, order, and #fragment', () => {
  const input =
    'https://example.com/page?a=hello%20world&utm_source=news&b=1+2&flag&empty=&fbclid=xyz&c=x%2Fy#sec?keep=1&utm_campaign=z';
  const result = parseAndCleanUrl(input);

  assert.equal(result.error, null);
  assert.equal(
    result.cleanedUrl,
    'https://example.com/page?a=hello%20world&b=1+2&flag&empty=&c=x%2Fy#sec?keep=1&utm_campaign=z'
  );
  assert.deepEqual(
    result.removedParams.map((p) => p.key),
    ['utm_source', 'fbclid']
  );
  assert.deepEqual(
    result.keptParams.map((p) => p.key),
    ['a', 'b', 'flag', 'empty', 'c']
  );
});

test('parseAndCleanUrl respects keptTrackingKeys and preserves schemeless links and shortener flag', () => {
  const kept = parseAndCleanUrl(
    'example.com/item?utm_source=email&utm_medium=cpc&id=42#top',
    new Set(['utm_source'])
  );
  assert.equal(kept.error, null);
  assert.equal(kept.cleanedUrl, 'example.com/item?utm_source=email&id=42#top');

  const short = parseAndCleanUrl('https://bit.ly/abc123?utm_source=x');
  assert.equal(short.isShortener, true);
  assert.equal(short.cleanedUrl, 'https://bit.ly/abc123');
});

test('parseAndCleanUrl rejects non-http(s) schemes and toggles duplicate tracking keys per occurrence', () => {
  const jsUrl = parseAndCleanUrl('javascript://example.com/%0aalert(1)?utm_source=x');
  assert.equal(jsUrl.errorCode, 'invalidUrl');
  assert.equal(jsUrl.cleanedUrl, '');

  const ftpUrl = parseAndCleanUrl('ftp://files.example.com/doc.pdf?utm_source=x');
  assert.equal(ftpUrl.errorCode, 'invalidUrl');
  assert.equal(ftpUrl.cleanedUrl, '');

  const dup = parseAndCleanUrl(
    'https://example.com/item?utm_source=first&utm_source=second&id=42',
    new Set(['0-utm_source'])
  );
  assert.equal(dup.error, null);
  assert.equal(dup.cleanedUrl, 'https://example.com/item?utm_source=first&id=42');
  assert.deepEqual(
    dup.removedParams.map((p) => p.id),
    ['1-utm_source']
  );
});

// --- Age calculation ---
test('age helpers handle leap years, date parsing, and birthday flags', () => {
  assert.equal(isLeapYear(2000), true);
  assert.equal(isLeapYear(1900), false);
  assert.equal(isLeapYear(2024), true);
  assert.equal(daysInMonth(2024, 2), 29);
  assert.equal(daysInMonth(2023, 2), 28);
  assert.equal(parseIsoDate('2023-02-29'), null);
  assert.deepEqual(parseIsoDate('2024-02-29'), { y: 2024, m: 2, d: 29 });

  const exact = calculateAge({ y: 2000, m: 2, d: 29 }, { y: 2025, m: 2, d: 28 });
  assert.ok(exact);
  assert.equal(exact.years, 24);
  assert.equal(exact.isLeapDayBirth, true);
  assert.equal(exact.isBirthdayToday, true);

  const age = calculateAge({ y: 1995, m: 6, d: 15 }, { y: 2025, m: 8, d: 20 });
  assert.ok(age);
  assert.equal(age.years, 30);
  assert.equal(age.months, 2);
  assert.equal(age.days, 5);

  assert.equal(calculateAge({ y: 2025, m: 1, d: 2 }, { y: 2025, m: 1, d: 1 }), null);
});

// --- Base64 helpers ---
test('Base64 helpers round-trip UTF-8 text (including Devanagari) in standard and URL-safe modes', () => {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const sample = 'Hello? नमस्ते! मराठी/हिन्दी+test';
  const rawBytes = encoder.encode(sample);

  const standard = bytesToBase64(rawBytes, false);
  const urlSafe = bytesToBase64(rawBytes, true);
  assert.equal(urlSafe.includes('+'), false);
  assert.equal(urlSafe.includes('/'), false);
  assert.equal(urlSafe.includes('='), false);

  assert.equal(decoder.decode(base64ToBytes(standard)), sample);
  assert.equal(decoder.decode(base64ToBytes(urlSafe)), sample);
  assert.equal(decoder.decode(base64ToBytes(`  ${standard.slice(0, 8)}\n${standard.slice(8)} `)), sample);
  assert.throws(() => base64ToBytes('invalid!@#'));
  assert.throws(() => base64ToBytes('a'));
});

test('parseDataUri extracts mime type and base64 payload', () => {
  assert.deepEqual(parseDataUri('data:image/png;base64,iVBORw=='), {
    mime: 'image/png',
    base64: 'iVBORw==',
  });
  assert.deepEqual(parseDataUri('  abc123  '), { mime: null, base64: 'abc123' });
});

// --- JSON offsetToLineCol ---
test('offsetToLineCol maps character offsets and clamps out-of-range offsets', () => {
  const text = '{\n  "a": 1,\n  "b": 2\n}';
  assert.deepEqual(offsetToLineCol(text, 0), { line: 1, column: 1 });
  assert.deepEqual(offsetToLineCol(text, 2), { line: 2, column: 1 });
  assert.deepEqual(offsetToLineCol(text, 6), { line: 2, column: 5 });
  assert.deepEqual(offsetToLineCol(text, -5), { line: 1, column: 1 });
  assert.deepEqual(offsetToLineCol(text, 999), { line: 4, column: 2 });
});

// --- EAN-13 check digit ---
test('computeEan13CheckDigit and validateBarcodeInput verify EAN-13 check digits', () => {
  assert.equal(computeEan13CheckDigit('400638133393'), 1);
  assert.equal(computeEan13CheckDigit('590123412345'), 7);
  assert.equal(computeEan13CheckDigit('978030640615'), 7);

  const valid = validateBarcodeInput('EAN13', '4006381333931');
  assert.equal(valid.valid, true);
  assert.equal(valid.normalizedValue, '4006381333931');

  const wrong = validateBarcodeInput('EAN13', '4006381333930');
  assert.equal(wrong.valid, false);
  assert.equal(wrong.suggestedValue, '4006381333931');

  const twelve = validateBarcodeInput('EAN13', '400638133393');
  assert.equal(twelve.valid, false);
  assert.equal(twelve.suggestedValue, '4006381333931');
});

// --- UPI QR payload ---
test('buildUpiPayload keeps @ unencoded in pa, encodes other values, and preserves pa, pn, am, cu, tn order', () => {
  const full = buildUpiPayload({
    upiId: 'fresh.shop@okaxis',
    name: 'Fresh & Co',
    amount: '150.5',
    note: 'Order #42',
  });
  assert.equal(full.error, null);
  assert.equal(
    full.payload,
    'upi://pay?pa=fresh.shop@okaxis&pn=Fresh%20%26%20Co&am=150.50&cu=INR&tn=Order%20%2342'
  );

  const minimal = buildUpiPayload({
    upiId: 'user@ybl',
    name: 'Asha',
    amount: '',
  });
  assert.equal(minimal.error, null);
  assert.equal(minimal.payload, 'upi://pay?pa=user@ybl&pn=Asha&cu=INR');

  assert.match(
    buildUpiPayload({ upiId: 'invalid', name: 'Asha', amount: '' }).error ?? '',
    /valid UPI ID/i
  );
  assert.match(
    buildUpiPayload({ upiId: 'user@ybl', name: 'Asha', amount: '-5' }).error ?? '',
    /positive amount/i
  );
});
