import assert from 'node:assert/strict';
import test from 'node:test';
import { runSequentialBatch, type BatchProgress } from './batchRunner';

test('runSequentialBatch executes strictly one item at a time and reports progress', async () => {
  let active = 0;
  let maxActive = 0;
  const events: BatchProgress[] = [];

  const outcome = await runSequentialBatch(
    ['a', 'b', 'c'],
    async (item, index) => {
      active += 1;
      maxActive = Math.max(maxActive, active);
      await new Promise((resolve) => setTimeout(resolve, 5));
      active -= 1;
      return `${index}:${item.toUpperCase()}`;
    },
    undefined,
    (progress) => events.push(progress)
  );

  assert.equal(maxActive, 1);
  assert.equal(outcome.aborted, false);
  assert.deepEqual(outcome.results, ['0:A', '1:B', '2:C']);
  assert.deepEqual(events, [
    { completed: 1, total: 3, percent: 33, index: 0 },
    { completed: 2, total: 3, percent: 67, index: 1 },
    { completed: 3, total: 3, percent: 100, index: 2 },
  ]);
});

test('runSequentialBatch handles empty inputs and pre-aborted signals cleanly', async () => {
  const emptyOutcome = await runSequentialBatch([], async () => 1);
  assert.deepEqual(emptyOutcome, { results: [], aborted: false });

  const preAborted = new AbortController();
  preAborted.abort();
  let calls = 0;
  const abortedOutcome = await runSequentialBatch(
    [1, 2],
    async () => {
      calls += 1;
      return 1;
    },
    preAborted.signal
  );

  assert.equal(calls, 0);
  assert.deepEqual(abortedOutcome, { results: [], aborted: true });
});

test('runSequentialBatch stops cleanly mid-batch when AbortSignal fires', async () => {
  const controller = new AbortController();
  const seen: number[] = [];

  const outcome = await runSequentialBatch(
    [10, 20, 30, 40],
    async (item) => {
      seen.push(item);
      if (item === 20) {
        controller.abort();
      }
      return item * 2;
    },
    { signal: controller.signal }
  );

  assert.equal(outcome.aborted, true);
  assert.deepEqual(seen, [10, 20]);
  assert.deepEqual(outcome.results, [20]);
});

test('runSequentialBatch rethrows non-abort worker errors', async () => {
  await assert.rejects(
    runSequentialBatch(['ok', 'boom'], async (item) => {
      if (item === 'boom') {
        throw new Error('processing failure');
      }
      return item;
    }),
    /processing failure/
  );
});
