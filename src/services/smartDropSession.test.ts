import assert from 'node:assert/strict';
import test from 'node:test';
import { MAX_SMART_DROP_FILES } from '../features/smartdrop/smartDropUtils';
import { clear as clearHandoff, getIncomingCount, setIncoming } from './handoffStore';
import {
  addSmartDropFiles,
  clearSmartDropSession,
  getSmartDropFilenameCuesEnabled,
  getSmartDropSession,
  getSmartDropUndoState,
  removeSmartDropFile,
  removeSmartDropIndices,
  resetSmartDropSessionForTests,
  setSmartDropFilenameCuesEnabled,
  setSmartDropSession,
  undoSmartDropSession,
} from './smartDropSession';

function makeFile(name: string): File {
  return new File(['data'], name, { type: 'application/pdf' });
}

test('smartDropSession reads non-destructively and returns defensive copies', () => {
  resetSmartDropSessionForTests();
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
  resetSmartDropSessionForTests();
  const initial = Array.from({ length: MAX_SMART_DROP_FILES + 5 }, (_, i) =>
    makeFile(`file-${i}.pdf`)
  );

  const afterSet = setSmartDropSession(initial);
  assert.equal(afterSet.files.length, MAX_SMART_DROP_FILES);
  assert.equal(afterSet.skippedCount, 5);

  const afterAdd = addSmartDropFiles([makeFile('extra-1.pdf'), makeFile('extra-2.pdf')]);
  assert.equal(afterAdd.files.length, MAX_SMART_DROP_FILES);
  assert.equal(afterAdd.skippedCount, 2);

  resetSmartDropSessionForTests();
  const custom = addSmartDropFiles([makeFile('1.pdf'), makeFile('2.pdf'), makeFile('3.pdf')], 2);
  assert.deepEqual(
    custom.files.map((f) => f.name),
    ['1.pdf', '2.pdf']
  );
  assert.equal(custom.skippedCount, 1);
});

test('smartDropSession removes single or multiple files and clears cleanly', () => {
  resetSmartDropSessionForTests();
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
  resetSmartDropSessionForTests();
  setSmartDropSession([makeFile('1.pdf'), makeFile('2.pdf'), makeFile('3.pdf')], 2);
  const unchanged = addSmartDropFiles([]);
  assert.equal(unchanged.files.length, 2);
  assert.equal(unchanged.skippedCount, 1);
  resetSmartDropSessionForTests();
});

test('smartDropSession provides 1-step in-memory Undo after Clear and single/duplicate removals', () => {
  resetSmartDropSessionForTests();
  assert.deepEqual(getSmartDropUndoState(), { canUndo: false, reason: null });

  setSmartDropSession([makeFile('1.pdf'), makeFile('2.pdf'), makeFile('3.pdf'), makeFile('4.pdf')], 3);
  assert.deepEqual(getSmartDropUndoState(), { canUndo: false, reason: null });

  // Single remove -> 1-step undo restores files and skippedCount
  removeSmartDropFile(1);
  assert.deepEqual(getSmartDropUndoState(), { canUndo: true, reason: 'remove' });
  const restoredSingle = undoSmartDropSession();
  assert.deepEqual(
    restoredSingle.files.map((f) => f.name),
    ['1.pdf', '2.pdf', '3.pdf']
  );
  assert.equal(restoredSingle.skippedCount, 1);
  assert.deepEqual(getSmartDropUndoState(), { canUndo: false, reason: null });

  // Multi/duplicate remove -> undo restores removed duplicates
  removeSmartDropIndices([0, 2]);
  assert.deepEqual(getSmartDropUndoState(), { canUndo: true, reason: 'remove' });
  const restoredDupes = undoSmartDropSession();
  assert.deepEqual(
    restoredDupes.files.map((f) => f.name),
    ['1.pdf', '2.pdf', '3.pdf']
  );

  // Clear -> undo restores entire queue
  clearSmartDropSession();
  assert.equal(getSmartDropSession().files.length, 0);
  assert.deepEqual(getSmartDropUndoState(), { canUndo: true, reason: 'clear' });
  const restoredClear = undoSmartDropSession();
  assert.deepEqual(
    restoredClear.files.map((f) => f.name),
    ['1.pdf', '2.pdf', '3.pdf']
  );

  // Empty Clear does not overwrite or create bogus undo; adding files clears undo
  removeSmartDropFile(0);
  assert.equal(getSmartDropUndoState().canUndo, true);
  addSmartDropFiles([makeFile('5.pdf')]);
  assert.deepEqual(getSmartDropUndoState(), { canUndo: false, reason: null });
  resetSmartDropSessionForTests();
});

test('handoffStore getIncomingCount counts matching files non-destructively', () => {
  clearHandoff();
  setIncoming([makeFile('a.pdf'), makeFile('b.png')]);
  assert.equal(getIncomingCount(), 2);
  assert.equal(getIncomingCount('.pdf'), 1);
  clearHandoff();
});

test('smartDropSession keeps opt-in filenameCuesEnabled in memory defaulting to false', () => {
  resetSmartDropSessionForTests();
  assert.equal(getSmartDropFilenameCuesEnabled(), false);
  assert.equal(setSmartDropFilenameCuesEnabled(true), true);
  assert.equal(getSmartDropFilenameCuesEnabled(), true);
  resetSmartDropSessionForTests();
  assert.equal(getSmartDropFilenameCuesEnabled(), false);
});
