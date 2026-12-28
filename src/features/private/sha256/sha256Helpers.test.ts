import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getSha256ComparisonState, getUtf8ByteCount } from './sha256Helpers';

const SAMPLE_HASH = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

test('getSha256ComparisonState normalizes case/whitespace and validates 64-char hex', () => {
  assert.deepEqual(getSha256ComparisonState(SAMPLE_HASH, `  ${SAMPLE_HASH.toUpperCase()}  `), {
    expectedNormalized: SAMPLE_HASH,
    hasComparison: true,
    isMatch: true,
    isValidHex64: true,
  });

  assert.deepEqual(getSha256ComparisonState(SAMPLE_HASH, 'abc123'), {
    expectedNormalized: 'abc123',
    hasComparison: true,
    isMatch: false,
    isValidHex64: false,
  });

  assert.deepEqual(getSha256ComparisonState('', ''), {
    expectedNormalized: '',
    hasComparison: false,
    isMatch: false,
    isValidHex64: true,
  });
});

test('getUtf8ByteCount counts multibyte UTF-8 characters accurately', () => {
  assert.equal(getUtf8ByteCount(''), 0);
  assert.equal(getUtf8ByteCount('abc'), 3);
  assert.equal(getUtf8ByteCount('नमस्ते'), 18);
});
