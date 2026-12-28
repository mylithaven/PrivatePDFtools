import assert from 'node:assert/strict';
import test from 'node:test';
import { downloadFilesSequentially } from './download';

test('downloadFilesSequentially invokes trigger for each item in order', async () => {
  const received: string[] = [];
  const items = [
    { blob: new Blob(['a']), name: 'first.pdf' },
    { blob: new Blob(['b']), name: 'second.pdf' },
    { blob: new Blob(['c']), name: 'third.pdf' },
  ];

  downloadFilesSequentially(items, 10, (_blob, name) => {
    received.push(name);
  });

  await new Promise((resolve) => setTimeout(resolve, 60));
  assert.deepEqual(received, ['first.pdf', 'second.pdf', 'third.pdf']);
});

test('downloadFilesSequentially returns a no-op cancel handler for empty lists', () => {
  let called = 0;
  const cancel = downloadFilesSequentially([], 10, () => {
    called += 1;
  });
  cancel();
  assert.equal(called, 0);
});

test('downloadFilesSequentially stops pending triggers when cancelled', async () => {
  const received: string[] = [];
  const items = [
    { blob: new Blob(['a']), name: 'one.jpg' },
    { blob: new Blob(['b']), name: 'two.jpg' },
    { blob: new Blob(['c']), name: 'three.jpg' },
  ];

  const cancel = downloadFilesSequentially(items, 30, (_blob, name) => {
    received.push(name);
  });

  await new Promise((resolve) => setTimeout(resolve, 15));
  cancel();
  await new Promise((resolve) => setTimeout(resolve, 90));

  assert.deepEqual(received, ['one.jpg']);
});
