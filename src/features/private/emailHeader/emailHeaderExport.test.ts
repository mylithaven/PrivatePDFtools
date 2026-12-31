import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildEmailHeaderBatchTextReport,
  buildEmailHeaderJsonReport,
  buildEmailHeaderTextReport,
} from './emailHeaderExport';
import { SAMPLE_EMAIL_HEADERS, analyzeEmailHeaders } from './emailHeaderParser';

test('buildEmailHeaderTextReport formats headers, auth results, and hops accurately', () => {
  const analysis = analyzeEmailHeaders(SAMPLE_EMAIL_HEADERS);
  const report = buildEmailHeaderTextReport({ label: 'sample.eml', analysis });

  assert.match(report, /=== sample\.eml ===/);
  assert.match(report, /cannot verify signatures itself/i);
  assert.match(report, /From: Example Sender <hello@sender\.example\.org>/);
  assert.match(report, /Reply-To domain mismatch: No/);
  assert.match(report, /mx\.example\.com \| SPF: pass \| DKIM: pass \| DMARC: pass/);
  assert.match(report, /Received hops \(3, oldest -> newest\):/);
  assert.match(report, /\[\+4s\]/);
  assert.match(report, /IPs: 198\.51\.100\.42/);
});

test('buildEmailHeaderTextReport handles empty auth results and hops and reports reply-to mismatch', () => {
  const raw = [
    'From: Alerts <alerts@bank.example>',
    'Reply-To: Support <phish@other.example>',
    'Subject: Check account',
  ].join('\n');
  const analysis = analyzeEmailHeaders(raw);
  const report = buildEmailHeaderTextReport({ label: 'minimal.txt', analysis });

  assert.match(report, /Reply-To domain mismatch: Yes/);
  assert.match(report, /Recorded Authentication-Results:\n  \(none found\)/);
  assert.match(report, /Received hops \(0, oldest -> newest\):\n  \(none found\)/);
});

test('buildEmailHeaderBatchTextReport combines multiple entries separated by blank lines', () => {
  const a1 = analyzeEmailHeaders('From: a@one.example\nSubject: First');
  const a2 = analyzeEmailHeaders('From: b@two.example\nSubject: Second');
  const combined = buildEmailHeaderBatchTextReport([
    { label: 'first.eml', analysis: a1 },
    { label: 'second.eml', analysis: a2 },
  ]);

  assert.match(combined, /=== first\.eml ===/);
  assert.match(combined, /=== second\.eml ===/);
  assert.match(combined, /\n\n=== second\.eml ===/);
});

test('buildEmailHeaderJsonReport emits structured JSON with delaySeconds and counts', () => {
  const analysis = analyzeEmailHeaders(SAMPLE_EMAIL_HEADERS);
  const jsonText = buildEmailHeaderJsonReport([{ label: 'sample.eml', analysis }]);
  const parsed = JSON.parse(jsonText) as {
    count: number;
    messages: Array<{
      source: string;
      replyToDomainMismatch: boolean;
      receivedHops: Array<{ delaySeconds: number | null; ips: string[] }>;
      headerCount: number;
    }>;
  };

  assert.equal(parsed.count, 1);
  assert.equal(parsed.messages[0]?.source, 'sample.eml');
  assert.equal(parsed.messages[0]?.replyToDomainMismatch, false);
  assert.equal(parsed.messages[0]?.receivedHops.length, 3);
  assert.equal(parsed.messages[0]?.receivedHops[1]?.delaySeconds, 4);
  assert.ok((parsed.messages[0]?.headerCount ?? 0) >= 8);
});
