import assert from 'node:assert/strict';
import test from 'node:test';
import {
  SMALL_STRUCTURED_TEXT_MAX_BYTES,
  detectOcrLanguageFromFilenames,
  inspectSmallCsvFile,
  inspectSmallEmlAuth,
  inspectSmallJsonFile,
  isImageOcrCandidate,
} from './smartDropStructuredHints';

test('detectOcrLanguageFromFilenames spots hindi, marathi, english cues and avoids false positives', () => {
  assert.equal(detectOcrLanguageFromFilenames([new File([''], 'hindi_scan.pdf')]), 'hi');
  assert.equal(detectOcrLanguageFromFilenames([new File([''], 'हिन्दी-नोट्स.png')]), 'hi');
  assert.equal(detectOcrLanguageFromFilenames([new File([''], '01-marathi-form.pdf')]), 'mr');
  assert.equal(detectOcrLanguageFromFilenames([new File([''], 'मराठी_बिल.jpg')]), 'mr');
  assert.equal(detectOcrLanguageFromFilenames([new File([''], 'english_doc.pdf')]), 'en');
  assert.equal(detectOcrLanguageFromFilenames([new File([''], 'mr-smith-behind.pdf')]), null);
});

test('isImageOcrCandidate catches scans, screenshots, documents, tall screenshots, and skips icons or normal photos', () => {
  assert.equal(isImageOcrCandidate(new File([''], 'Screenshot_2026.png'), { width: 800, height: 600 }), true);
  assert.equal(isImageOcrCandidate(new File([''], 'hindi-receipt.jpg'), { width: 800, height: 1000 }), true);
  assert.equal(isImageOcrCandidate(new File([''], 'img_001.png'), { width: 500, height: 1200 }), true);
  assert.equal(isImageOcrCandidate(new File([''], 'IMG_1024.jpg'), { width: 1600, height: 1200 }), false);
  assert.equal(isImageOcrCandidate(new File([''], 'favicon.png'), { width: 64, height: 64 }), false);
});

test('inspectSmallJsonFile validates valid/invalid JSON with line & column when reported', async () => {
  const valid = new File(['\uFEFF{"ok":true,"items":[1,2]}'], 'data.json', {
    type: 'application/json',
  });
  const validRes = await inspectSmallJsonFile(valid);
  assert.equal(validRes.valid, true);

  const invalid = new File(['{\n  "name": "Ada",\n  "bad": \n}'], 'broken.json', {
    type: 'application/json',
  });
  const invalidRes = await inspectSmallJsonFile(invalid);
  assert.equal(invalidRes.valid, false);
});

test('inspectSmallCsvFile counts rows and columns for comma and semicolon CSV files', async () => {
  const csv = new File(['name;score;city\nAsha;95;Pune\nRohan;88;Nashik\n'], 'marks.csv', {
    type: 'text/csv',
  });
  const summary = await inspectSmallCsvFile(csv);
  assert.deepEqual(summary, { rowCount: 3, columnCount: 3 });

  const empty = new File(['   \n'], 'empty.csv', { type: 'text/csv' });
  assert.equal(await inspectSmallCsvFile(empty), null);
});

test('inspectSmallEmlAuth summarizes SPF, DKIM, and DMARC within bounded header slices', async () => {
  const rawEml = [
    'From: sender@example.org',
    'To: user@example.com',
    'Authentication-Results: mx.example.com;',
    '       spf=pass smtp.mailfrom=sender@example.org;',
    '       dkim=pass header.d=example.org;',
    '       dmarc=fail header.from=example.org',
    '',
    'Email body below header boundary',
  ].join('\r\n');

  const auth = await inspectSmallEmlAuth(new File([rawEml], 'alert.eml'));
  assert.deepEqual(auth, {
    spf: 'pass',
    dkim: 'pass',
    dmarc: 'fail',
    summary: 'SPF pass · DKIM pass · DMARC fail',
  });

  const plainEml = new File(['From: a@b.com\r\nSubject: Hi\r\n\r\nHello'], 'plain.eml');
  assert.equal(await inspectSmallEmlAuth(plainEml), null);

  assert.equal(SMALL_STRUCTURED_TEXT_MAX_BYTES, 2 * 1024 * 1024);
});
