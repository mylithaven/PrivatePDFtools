import test from 'node:test';
import assert from 'node:assert/strict';
import {
  QR_RESULTS_CSV_NAME,
  QR_RESULTS_TXT_NAME,
  escapeQrCsvCell,
  formatQrResultsCsv,
  formatQrResultsText,
  getSafeHttpUrl,
} from './qrReaderBatchHelpers.ts';

test('getSafeHttpUrl allows only http and https URLs', () => {
  assert.equal(getSafeHttpUrl('https://example.com/a?b=1'), 'https://example.com/a?b=1');
  assert.equal(getSafeHttpUrl(' http://example.org '), 'http://example.org/');
  assert.equal(getSafeHttpUrl('javascript:alert(1)'), null);
  assert.equal(getSafeHttpUrl('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(getSafeHttpUrl('file:///etc/passwd'), null);
  assert.equal(getSafeHttpUrl('not a url'), null);
});

test('formatQrResultsText formats found codes, multiple codes, and missing-code rows', () => {
  assert.equal(QR_RESULTS_TXT_NAME, 'qr-results.txt');
  const text = formatQrResultsText([
    { fileName: 'ticket.png', status: 'found', values: ['https://example.com'], statusLabel: 'Found' },
    { fileName: 'blank.png', status: 'none', values: [], statusLabel: 'No code found' },
    { fileName: 'sheet.png', status: 'found', values: ['A', 'B'], statusLabel: 'Found' },
  ]);
  assert.equal(
    text,
    'ticket.png: https://example.com\nblank.png: No code found\nsheet.png: A | B'
  );
});

test('formatQrResultsCsv escapes quotes/newlines and neutralizes spreadsheet formula injection', () => {
  assert.equal(QR_RESULTS_CSV_NAME, 'qr-results.csv');
  assert.equal(escapeQrCsvCell('=SUM(A1:A2)'), "'=SUM(A1:A2)");
  assert.equal(escapeQrCsvCell('+1+2'), "'+1+2");
  assert.equal(escapeQrCsvCell('-cmd'), "'-cmd");
  assert.equal(escapeQrCsvCell('@import'), "'@import");
  assert.equal(escapeQrCsvCell('a,"b"'), '"a,""b"""');

  const csv = formatQrResultsCsv([
    {
      fileName: 'evil,1.png',
      status: 'found',
      values: ['=HYPERLINK("https://bad.example","click")'],
      statusLabel: 'Found',
    },
    {
      fileName: 'multi.png',
      status: 'found',
      values: ['first', 'second'],
      statusLabel: 'Found',
    },
    {
      fileName: 'empty.png',
      status: 'none',
      values: [],
      statusLabel: 'No code found',
    },
  ]);

  assert.equal(
    csv,
    [
      'image,status,decoded_text',
      '"evil,1.png",Found,"\'=HYPERLINK(""https://bad.example"",""click"")"',
      'multi.png,Found,"first\nsecond"',
      'empty.png,No code found,',
    ].join('\n')
  );
});
