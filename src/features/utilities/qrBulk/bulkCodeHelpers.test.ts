import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildBulkPngFilenames,
  MAX_BULK_LINES,
  parseBulkLines,
  replaceBulkLineValue,
  sanitizeBulkFilenameSlug,
  validateBulkBarcodeLines,
} from './bulkCodeHelpers';

test('parseBulkLines skips empty lines, preserves line numbers, and flags >200 limit', () => {
  const parsed = parseBulkLines('https://a.com\r\n\n  SKU-1  \r\n\n   \nhello');
  assert.equal(parsed.totalNonEmpty, 3);
  assert.equal(parsed.exceedsLimit, false);
  assert.deepEqual(parsed.lines, [
    { lineNumber: 1, value: 'https://a.com' },
    { lineNumber: 3, value: 'SKU-1' },
    { lineNumber: 6, value: 'hello' },
  ]);

  const over = Array.from({ length: MAX_BULK_LINES + 5 }, (_, i) => `CODE-${i + 1}`).join('\n');
  const overRes = parseBulkLines(over);
  assert.equal(overRes.totalNonEmpty, 205);
  assert.equal(overRes.lines.length, MAX_BULK_LINES);
  assert.equal(overRes.exceedsLimit, true);
});

test('sanitizeBulkFilenameSlug and buildBulkPngFilenames produce safe unique PNG names', () => {
  assert.equal(sanitizeBulkFilenameSlug('https://www.example.com/a?b=1'), 'example-com-a-b-1');
  assert.equal(sanitizeBulkFilenameSlug('../../etc/passwd'), 'etc-passwd');
  assert.equal(sanitizeBulkFilenameSlug('!!!'), 'item');
  assert.equal(sanitizeBulkFilenameSlug(`https://${'a'.repeat(75)}`).length, 60);

  const lines = [
    { lineNumber: 1, value: 'https://example.com' },
    { lineNumber: 2, value: 'https://example.com' },
    { lineNumber: 3, value: 'http://EXAMPLE.COM' },
    { lineNumber: 4, value: '!!!' },
    { lineNumber: 5, value: 'CON' },
  ];
  const names = buildBulkPngFilenames(lines, 'qr');
  assert.deepEqual(names, [
    'qr-example-com.png',
    'qr-example-com-2.png',
    'qr-EXAMPLE-COM-3.png',
    'qr-line-4.png',
    'qr-CON.png',
  ]);
  assert.equal(new Set(names.map((n) => n.toLowerCase())).size, names.length);
});

test('validateBulkBarcodeLines checks EAN-13 check digits and errors per line', () => {
  const raw = [
    '5901234123457', // line 1: valid EAN-13
    '',              // line 2: blank skipped
    '5901234123450', // line 3: wrong check digit (expected 7, got 0)
    '590123412345',  // line 4: 12 digits (expected 7)
    '12345',         // line 5: wrong length
    '89012ABC',      // line 6: non-digits
  ].join('\n');

  const res = validateBulkBarcodeLines(raw, 'EAN13');
  assert.equal(res.totalNonEmpty, 5);
  assert.equal(res.validItems.length, 1);
  assert.equal(res.invalidItems.length, 4);

  assert.equal(res.validItems[0].lineNumber, 1);
  assert.equal(res.validItems[0].normalizedValue, '5901234123457');

  assert.equal(res.invalidItems[0].lineNumber, 3);
  assert.equal(res.invalidItems[0].errorCode, 'eanInvalidCheck');
  assert.equal(res.invalidItems[0].expectedCheckDigit, 7);
  assert.equal(res.invalidItems[0].actualCheckDigit, 0);
  assert.equal(res.invalidItems[0].suggestedValue, '5901234123457');

  assert.equal(res.invalidItems[1].lineNumber, 4);
  assert.equal(res.invalidItems[1].errorCode, 'ean12Digits');
  assert.equal(res.invalidItems[1].suggestedValue, '5901234123457');

  assert.equal(res.invalidItems[2].lineNumber, 5);
  assert.equal(res.invalidItems[2].errorCode, 'eanWrongLength');
  assert.equal(res.invalidItems[2].digitCount, 5);

  assert.equal(res.invalidItems[3].lineNumber, 6);
  assert.equal(res.invalidItems[3].errorCode, 'digitsOnly');

  const fixed = replaceBulkLineValue(raw, 3, '5901234123457');
  assert.equal(fixed.split('\n')[2], '5901234123457');
});

test('validateBulkBarcodeLines validates CODE128 ASCII per line', () => {
  const res = validateBulkBarcodeLines('ITEM-001\nSKU-₹10\nBOX-A2', 'CODE128');
  assert.equal(res.validItems.length, 2);
  assert.equal(res.invalidItems.length, 1);
  assert.equal(res.invalidItems[0].lineNumber, 2);
  assert.equal(res.invalidItems[0].errorCode, 'asciiOnly');
});
