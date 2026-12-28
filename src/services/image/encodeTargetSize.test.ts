import assert from 'node:assert/strict';
import test from 'node:test';
import { ToolkitError } from '../../lib/errors';
import { findTargetQualityBlob } from './encodeTargetSize';

function makeMockBlob(size: number, type = 'image/jpeg'): Blob {
  return new Blob([new Uint8Array(size)], { type });
}

test('findTargetQualityBlob returns maxQuality immediately when it already fits targetBytes', async () => {
  const tried: number[] = [];
  const result = await findTargetQualityBlob({
    targetBytes: 50_000,
    format: 'image/jpeg',
    encodeAtQuality: async (q) => {
      tried.push(q);
      return makeMockBlob(Math.round(q * 40_000));
    },
  });

  assert.equal(tried.length, 1);
  assert.equal(result.targetMet, true);
  assert.equal(result.quality, 0.96);
  assert.ok(result.blob.size <= 50_000);
});

test('findTargetQualityBlob binary searches highest fitting quality under targetBytes', async () => {
  const result = await findTargetQualityBlob({
    targetBytes: 50_000,
    format: 'image/jpeg',
    encodeAtQuality: async (q) => makeMockBlob(Math.round(q * 100_000)),
  });

  assert.equal(result.targetMet, true);
  assert.ok(result.blob.size <= 50_000);
  assert.ok(result.quality >= 0.48 && result.quality <= 0.505);
});

test('findTargetQualityBlob returns smallest blob with targetMet=false when target is unreachable', async () => {
  const result = await findTargetQualityBlob({
    targetBytes: 5_000,
    format: 'image/jpeg',
    encodeAtQuality: async (q) => makeMockBlob(10_000 + Math.round(q * 40_000)),
  });

  assert.equal(result.targetMet, false);
  assert.ok(result.blob.size >= 10_000);
});

test('findTargetQualityBlob rejects unsupported WebP fallback and invalid targets cleanly', async () => {
  await assert.rejects(
    findTargetQualityBlob({
      targetBytes: 50_000,
      format: 'image/webp',
      encodeAtQuality: async () => makeMockBlob(10_000, 'image/png'),
    }),
    (err) => err instanceof ToolkitError && err.code === 'UNSUPPORTED_FORMAT'
  );

  await assert.rejects(
    findTargetQualityBlob({
      targetBytes: 0,
      format: 'image/jpeg',
      encodeAtQuality: async () => makeMockBlob(10_000),
    }),
    (err) => err instanceof ToolkitError && err.code === 'INVALID_FILE'
  );
});

test('findTargetQualityBlob aborts cleanly when signal is aborted', async () => {
  const controller = new AbortController();
  controller.abort();

  await assert.rejects(
    findTargetQualityBlob({
      targetBytes: 20_000,
      format: 'image/jpeg',
      signal: controller.signal,
      encodeAtQuality: async () => makeMockBlob(10_000),
    }),
    (err) => err instanceof Error && err.name === 'AbortError'
  );
});
