import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getFaviconPreviewDisplaySize } from './faviconUiConstants';

test('getFaviconPreviewDisplaySize maps favicon sizes to compact preview dimensions', () => {
  assert.equal(getFaviconPreviewDisplaySize(16), 16);
  assert.equal(getFaviconPreviewDisplaySize(32), 32);
  assert.equal(getFaviconPreviewDisplaySize(180), 64);
  assert.equal(getFaviconPreviewDisplaySize(192), 72);
  assert.equal(getFaviconPreviewDisplaySize(512), 96);
});
