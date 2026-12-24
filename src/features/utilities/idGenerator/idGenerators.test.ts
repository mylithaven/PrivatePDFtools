import assert from 'node:assert/strict';
import test from 'node:test';
import { generateIdBatch, generateUlid, generateUuidV4 } from './idGenerators';

test('generateUuidV4 emits RFC 4122 v4 format and version/variant bits', () => {
  const id = generateUuidV4();
  assert.match(id, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);

  const batch = generateIdBatch({ type: 'uuid-v4', count: 10, uppercase: true, noHyphens: true });
  assert.equal(batch.length, 10);
  assert.equal(new Set(batch).size, 10);
  for (const item of batch) {
    assert.match(item, /^[0-9A-F]{32}$/);
    assert.equal(item[12], '4');
  }
});

test('generateUlid encodes valid 26-char Crockford Base32 and bulk ULIDs stay strictly sorted', () => {
  const ts = Date.UTC(2026, 5, 15, 12, 0, 0);
  const single = generateUlid(ts);
  assert.match(single, /^[0-9A-HJKMNP-TV-Z]{26}$/);

  const batch = generateIdBatch({ type: 'ulid', count: 25, uppercase: true }, ts);
  assert.equal(batch.length, 25);
  assert.equal(new Set(batch).size, 25);
  for (let i = 1; i < batch.length; i += 1) {
    assert.ok(batch[i] > batch[i - 1], `Expected ${batch[i]} > ${batch[i - 1]}`);
  }
});
