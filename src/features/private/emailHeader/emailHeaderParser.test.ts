import assert from 'node:assert/strict';
import test from 'node:test';
import {
  SAMPLE_EMAIL_HEADERS,
  analyzeEmailHeaders,
  extractHeaderBlock,
  unfoldAndParseHeaders,
} from './emailHeaderParser';

test('extractHeaderBlock strips .eml body below blank line and handles CRLF and BOM', () => {
  const eml = '\uFEFFFrom: a@example.com\r\nSubject: Hi\r\n\r\nBody line\r\nFrom: fake@evil.com';
  const block = extractHeaderBlock(eml);
  assert.equal(block, 'From: a@example.com\nSubject: Hi');
  const headers = unfoldAndParseHeaders(eml);
  assert.equal(headers.length, 2);
  assert.equal(headers[0].value, 'a@example.com');
});

test('analyzeEmailHeaders orders Received hops oldest-to-newest with delays and parses SPF/DKIM/DMARC', () => {
  const result = analyzeEmailHeaders(SAMPLE_EMAIL_HEADERS);
  assert.equal(result.from, 'Example Sender <hello@sender.example.org>');
  assert.equal(result.replyTo, 'Example Support <support@sender.example.org>');
  assert.equal(result.returnPath, '<bounce@sender.example.org>');
  assert.equal(result.replyToDomainMismatch, false);

  // Sample has 3 Received lines; Hop 1 must be the earliest (laptop.internal)
  assert.equal(result.receivedHops.length, 3);
  assert.equal(result.receivedHops[0].hopNumber, 1);
  assert.ok(result.receivedHops[0].from?.includes('laptop.internal'));
  assert.ok(result.receivedHops[0].ips.includes('198.51.100.42'));
  assert.equal(result.receivedHops[1].delaySeconds, 4);
  assert.equal(result.receivedHops[1].delayLabel, '+4s');
  assert.equal(result.receivedHops[2].delaySeconds, 2);
  assert.equal(result.receivedHops[2].delayLabel, '+2s');

  assert.equal(result.spfSummary[0]?.result, 'pass');
  assert.equal(result.dkimSummary[0]?.result, 'pass');
  assert.equal(result.dmarcSummary[0]?.result, 'pass');
  assert.equal(result.spfSummary[0]?.authServId, 'mx.example.com');
});

test('analyzeEmailHeaders flags Reply-To domain mismatch and handles missing auth headers', () => {
  const raw = [
    'From: Billing <billing@bank.example.com>',
    'Reply-To: Scammer <reply@other-domain.example.net>',
    'Subject: Urgent invoice',
  ].join('\n');

  const result = analyzeEmailHeaders(raw);
  assert.equal(result.replyToDomainMismatch, true);
  assert.equal(result.receivedHops.length, 0);
  assert.equal(result.spfSummary.length, 0);
  assert.equal(result.dkimSummary.length, 0);
  assert.equal(result.dmarcSummary.length, 0);
});
