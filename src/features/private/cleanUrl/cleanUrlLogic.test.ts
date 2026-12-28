import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isTrackingParam, parseAndCleanUrl, toggleKeyInSet } from './cleanUrlLogic';

test('isTrackingParam detects utm prefixes and exact known tracking keys case-insensitively', () => {
  assert.equal(isTrackingParam('UTM_CAMPAIGN'), true);
  assert.equal(isTrackingParam('fbclid'), true);
  assert.equal(isTrackingParam('page'), false);
});

test('toggleKeyInSet returns a new Set with the key added or removed', () => {
  const initial = new Set(['0-utm_source']);
  const added = toggleKeyInSet(initial, '1-gclid');
  assert.equal(initial.has('1-gclid'), false);
  assert.equal(added.has('0-utm_source'), true);
  assert.equal(added.has('1-gclid'), true);

  const removed = toggleKeyInSet(added, '0-utm_source');
  assert.equal(removed.has('0-utm_source'), false);
  assert.equal(removed.has('1-gclid'), true);
});

test('parseAndCleanUrl reports missingDomain and handles empty input and flag params', () => {
  const empty = parseAndCleanUrl('   ');
  assert.equal(empty.error, null);
  assert.equal(empty.cleanedUrl, '');

  const missingDomain = parseAndCleanUrl('https://localhost/page?utm_source=x');
  assert.equal(missingDomain.errorCode, 'missingDomain');

  const flagParam = parseAndCleanUrl('https://example.com/item?printable&utm_source=mail');
  assert.equal(flagParam.error, null);
  assert.equal(flagParam.cleanedUrl, 'https://example.com/item?printable');
  assert.equal(flagParam.keptParams[0]?.hasEquals, false);
});
