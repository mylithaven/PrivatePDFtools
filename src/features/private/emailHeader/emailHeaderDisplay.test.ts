import assert from 'node:assert/strict';
import test from 'node:test';
import { buildSenderRows, getAuthBadgeColors } from './emailHeaderDisplay';
import { SAMPLE_EMAIL_HEADERS, analyzeEmailHeaders } from './emailHeaderParser';

test('getAuthBadgeColors maps pass, fail, softfail, and unknown statuses case-insensitively', () => {
  assert.deepEqual(getAuthBadgeColors('pass'), { bg: 'rgba(21, 128, 61, 0.12)', color: '#15803d' });
  assert.deepEqual(getAuthBadgeColors('BESTGUESSPASS'), { bg: 'rgba(21, 128, 61, 0.12)', color: '#15803d' });
  assert.deepEqual(getAuthBadgeColors('fail'), { bg: 'var(--color-error-soft)', color: 'var(--color-error)' });
  assert.deepEqual(getAuthBadgeColors('PermError'), { bg: 'var(--color-error-soft)', color: 'var(--color-error)' });
  assert.deepEqual(getAuthBadgeColors('softfail'), { bg: 'var(--color-warning-soft)', color: 'var(--color-warning)' });
  assert.deepEqual(getAuthBadgeColors('temperror'), { bg: 'var(--color-warning-soft)', color: 'var(--color-warning)' });
  assert.deepEqual(getAuthBadgeColors('none'), { bg: 'var(--color-surface)', color: 'var(--color-text-muted)' });
  assert.deepEqual(getAuthBadgeColors('neutral'), { bg: 'var(--color-surface)', color: 'var(--color-text-muted)' });
});

test('buildSenderRows returns all 7 identity rows in expected display order', () => {
  const analysis = analyzeEmailHeaders(SAMPLE_EMAIL_HEADERS);
  const rows = buildSenderRows(analysis);

  assert.deepEqual(
    rows.map((r) => r.label),
    ['From', 'Reply-To', 'Return-Path', 'To', 'Subject', 'Date', 'Message-ID']
  );
  assert.equal(rows[0].value, analysis.from);
  assert.equal(rows[1].value, analysis.replyTo);
  assert.equal(rows[2].value, analysis.returnPath);
  assert.equal(rows[3].value, analysis.to);
  assert.equal(rows[4].value, analysis.subject);
  assert.equal(rows[5].value, analysis.date);
  assert.equal(rows[6].value, analysis.messageId);
});
