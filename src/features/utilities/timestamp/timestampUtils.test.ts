import assert from 'node:assert/strict';
import test from 'node:test';
import {
  formatIstAndUtc,
  formatRelativeTime,
  parseDateInputToMs,
  parseUnixTimestampInput,
} from './timestampUtils';

test('parseUnixTimestampInput auto-detects seconds vs milliseconds and handles negatives/decimals', () => {
  const sec = parseUnixTimestampInput('1735689600', 'auto');
  assert.equal(sec.ok, true);
  if (!sec.ok) return;
  assert.equal(sec.value.detectedUnit, 'seconds');
  assert.equal(sec.value.ms, 1735689600000);
  assert.equal(sec.value.date.toISOString(), '2025-01-01T00:00:00.000Z');

  const ms = parseUnixTimestampInput('1735689600123', 'auto');
  assert.equal(ms.ok, true);
  if (!ms.ok) return;
  assert.equal(ms.value.detectedUnit, 'milliseconds');
  assert.equal(ms.value.ms, 1735689600123);

  const frac = parseUnixTimestampInput('1735689600.5', 'seconds');
  assert.equal(frac.ok, true);
  if (frac.ok) assert.equal(frac.value.ms, 1735689600500);

  const neg = parseUnixTimestampInput('-86400', 'seconds');
  assert.equal(neg.ok, true);
  if (neg.ok) assert.equal(neg.value.date.toISOString(), '1969-12-31T00:00:00.000Z');

  assert.equal(parseUnixTimestampInput('abc', 'auto').ok, false);
});

test('parseDateInputToMs converts IST and UTC dates accurately and rejects impossible dates', () => {
  const utc = parseDateInputToMs('2025-01-01T00:00:00', 'utc');
  assert.equal(utc.ok, true);
  if (!utc.ok) return;
  assert.equal(utc.ms, 1735689600000);

  const ist = parseDateInputToMs('2025-01-01T05:30:00', 'ist');
  assert.equal(ist.ok, true);
  if (!ist.ok) return;
  assert.equal(ist.ms, 1735689600000);

  const formatted = formatIstAndUtc(utc.date);
  assert.ok(formatted.ist.includes('01 Jan 2025, 05:30:00 IST'));
  assert.ok(formatted.utc.includes('01 Jan 2025, 00:00:00 UTC'));

  assert.equal(parseDateInputToMs('2026-02-30T10:00:00', 'utc').ok, false);
  assert.equal(formatRelativeTime(10000, 10000), 'just now');
  assert.equal(formatRelativeTime(10000 + 7200 * 1000, 10000), 'in 2 hours');
  assert.equal(formatRelativeTime(10000 - 3 * 86400 * 1000, 10000), '3 days ago');
});
