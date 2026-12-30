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
  // Allowed http / https URLs
  assert.equal(getSafeHttpUrl('https://example.com/a?b=1'), 'https://example.com/a?b=1');
  assert.equal(getSafeHttpUrl('https://example.com/a?b=1#hash'), 'https://example.com/a?b=1#hash');
  assert.equal(getSafeHttpUrl(' http://example.org '), 'http://example.org/');
  assert.equal(getSafeHttpUrl('HTTPS://EXAMPLE.COM/Path'), 'https://example.com/Path');
  assert.equal(getSafeHttpUrl('https://example.com:8443/ok'), 'https://example.com:8443/ok');

  // Blocked dangerous schemes (including uppercase and tab/newline obfuscation)
  assert.equal(getSafeHttpUrl('javascript:alert(1)'), null);
  assert.equal(getSafeHttpUrl('JAVASCRIPT:alert(1)'), null);
  assert.equal(getSafeHttpUrl('java\tscript:alert(1)'), null);
  assert.equal(getSafeHttpUrl('java\nscript:alert(1)'), null);
  assert.equal(getSafeHttpUrl('  java\rscript:alert(1)'), null);
  assert.equal(getSafeHttpUrl('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(getSafeHttpUrl('DATA:text/plain;base64,SGVsbG8='), null);
  assert.equal(getSafeHttpUrl('file:///etc/passwd'), null);
  assert.equal(getSafeHttpUrl('FILE:///C:/Windows/System32'), null);
  assert.equal(getSafeHttpUrl('vbscript:msgbox(1)'), null);
  assert.equal(getSafeHttpUrl('blob:https://example.com/550e8400-e29b-41d4-a716-446655440000'), null);

  // Blocked non-web / payment / relative / malformed values
  assert.equal(getSafeHttpUrl('ftp://example.com/file'), null);
  assert.equal(getSafeHttpUrl('tel:+919876543210'), null);
  assert.equal(getSafeHttpUrl('mailto:user@example.com'), null);
  assert.equal(getSafeHttpUrl('upi://pay?pa=test@upi&pn=Shop'), null);
  assert.equal(getSafeHttpUrl('//evil.example/path'), null);
  assert.equal(getSafeHttpUrl('http://'), null);
  assert.equal(getSafeHttpUrl(''), null);
  assert.equal(getSafeHttpUrl('   '), null);
  assert.equal(getSafeHttpUrl('example.com'), null);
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
