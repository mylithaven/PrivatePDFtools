import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getBarcodeBaseFilename,
  sanitizeFilenamePart,
  validateBarcodeInput,
} from './barcodeLogic';

test('sanitizeFilenamePart and getBarcodeBaseFilename clean, clamp, and fall back safely', () => {
  assert.equal(sanitizeFilenamePart(' PRIV/2026:001 '), 'PRIV-2026-001');
  assert.equal(sanitizeFilenamePart('!!!'), 'barcode');
  assert.equal(sanitizeFilenamePart('a'.repeat(55)).length, 40);
  assert.equal(getBarcodeBaseFilename('CODE128', 'ITEM 42'), 'code128-ITEM-42');
  assert.equal(getBarcodeBaseFilename('EAN13', '8901234567890'), 'ean13-8901234567890');
});

test('validateBarcodeInput handles empty, CODE128 ASCII checks, and EAN-13 format errors', () => {
  const empty = validateBarcodeInput('CODE128', '   ');
  assert.equal(empty.valid, false);
  assert.equal(empty.error, null);

  const asciiOk = validateBarcodeInput('CODE128', 'PRIV-2026-001');
  assert.equal(asciiOk.valid, true);
  assert.equal(asciiOk.normalizedValue, 'PRIV-2026-001');

  const nonAscii = validateBarcodeInput('CODE128', 'SKU-₹10');
  assert.equal(nonAscii.valid, false);
  assert.ok(nonAscii.error);

  const nonDigits = validateBarcodeInput('EAN13', '89012ABC');
  assert.equal(nonDigits.valid, false);
  assert.match(nonDigits.error ?? '', /digits/i);

  const shortEan = validateBarcodeInput('EAN13', '12345');
  assert.equal(shortEan.valid, false);
  assert.match(shortEan.error ?? '', /currently 5/);
});
