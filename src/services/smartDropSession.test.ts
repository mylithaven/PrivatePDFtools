import assert from 'node:assert/strict';
import test from 'node:test';
import { MAX_SMART_DROP_FILES } from '../features/smartdrop/smartDropUtils';
import {
  addSmartDropFiles,
  clearSmartDropSession,
  getSmartDropSession,
  removeSmartDropFile,
  removeSmartDropIndices,
  setSmartDropSession,
} from './smartDropSession';

function makeFile(name: string): File {
  return new File(['data'], name, { type: 'application/pdf' });
}

test('smartDropSession reads non-destructively and returns defensive copies', () => {
  clearSmartDropSession();
  assert.deepEqual(getSmartDropSession(), { files: [], skippedCount: 0 });

  const a = makeFile('a.pdf');
  const b = makeFile('b.pdf');
  setSmartDropSession([a, b]);

  const firstRead = getSmartDropSession();
  assert.equal(firstRead.files.length, 2);
  assert.equal(firstRead.skippedCount, 0);

  // Mutating the returned array must not corrupt stored state.
  firstRead.files.pop();

  const secondRead = getSmartDropSession();
  assert.deepEqual(
    secondRead.files.map((f) => f.name),
    ['a.pdf', 'b.pdf']
  );
});

test('smartDropSession enforces the 100-file cap and records skippedCount', () => {
  clearSmartDropSession();
  const initial = Array.from({ length: MAX_SMART_DROP_FILES + 5 }, (_, i) =>
    makeFile(`file-${i}.pdf`)
  );

  const afterSet = setSmartDropSession(initial);
  assert.equal(afterSet.files.length, MAX_SMART_DROP_FILES);
  assert.equal(afterSet.skippedCount, 5);

  const afterAdd = addSmartDropFiles([makeFile('extra-1.pdf'), makeFile('extra-2.pdf')]);
  assert.equal(afterAdd.files.length, MAX_SMART_DROP_FILES);
  assert.equal(afterAdd.skippedCount, 2);

  clearSmartDropSession();
  const custom = addSmartDropFiles([makeFile('1.pdf'), makeFile('2.pdf'), makeFile('3.pdf')], 2);
  assert.deepEqual(
    custom.files.map((f) => f.name),
    ['1.pdf', '2.pdf']
  );
  assert.equal(custom.skippedCount, 1);
});

test('smartDropSession removes single or multiple files and clears cleanly', () => {
  clearSmartDropSession();
  setSmartDropSession([makeFile('a.pdf'), makeFile('b.pdf'), makeFile('c.pdf'), makeFile('d.pdf')]);

  const afterOutOfRange = removeSmartDropFile(99);
  assert.equal(afterOutOfRange.files.length, 4);

  const afterSingle = removeSmartDropFile(1);
  assert.deepEqual(
    afterSingle.files.map((f) => f.name),
    ['a.pdf', 'c.pdf', 'd.pdf']
  );
  assert.equal(afterSingle.skippedCount, 0);

  const afterMulti = removeSmartDropIndices([0, 2]);
  assert.deepEqual(
    afterMulti.files.map((f) => f.name),
    ['c.pdf']
  );

  clearSmartDropSession();
  assert.deepEqual(getSmartDropSession(), { files: [], skippedCount: 0 });
});

test('smartDropSession ignores empty adds without resetting skippedCount', () => {
  clearSmartDropSession();
  setSmartDropSession([makeFile('1.pdf'), makeFile('2.pdf'), makeFile('3.pdf')], 2);
  const unchanged = addSmartDropFiles([]);
  assert.equal(unchanged.files.length, 2);
  assert.equal(unchanged.skippedCount, 1);
  clearSmartDropSession();
});
