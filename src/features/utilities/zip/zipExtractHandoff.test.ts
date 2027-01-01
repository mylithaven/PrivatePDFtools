import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getSmartDropSession,
  resetSmartDropSessionForTests,
  setSmartDropSession,
} from '../../../services/smartDropSession';
import { MAX_SMART_DROP_FILES } from '../../smartdrop/smartDropUtils';
import { sendExtractedFilesToSmartDrop, SMARTDROP_ROUTE } from './zipExtractHandoff';

function makeFile(name: string, content = 'x'): File {
  return new File([content], name, { type: 'application/octet-stream' });
}

test('sendExtractedFilesToSmartDrop ignores empty lists without clearing session or navigating', () => {
  resetSmartDropSessionForTests();
  const existing = makeFile('keep.pdf');
  setSmartDropSession([existing]);
  const navigated: string[] = [];

  const sent = sendExtractedFilesToSmartDrop([], (path) => navigated.push(path));

  assert.equal(sent, false);
  assert.deepEqual(navigated, []);
  assert.deepEqual(
    getSmartDropSession().files.map((f) => f.name),
    ['keep.pdf']
  );
});

test('sendExtractedFilesToSmartDrop replaces the SmartDrop session and navigates to /smartdrop', () => {
  resetSmartDropSessionForTests();
  setSmartDropSession([makeFile('old.txt')]);
  const navigated: string[] = [];
  const extracted = [makeFile('a.pdf'), makeFile('b.png')];

  const sent = sendExtractedFilesToSmartDrop(extracted, (path) => navigated.push(path));

  assert.equal(sent, true);
  assert.deepEqual(navigated, [SMARTDROP_ROUTE]);
  assert.equal(SMARTDROP_ROUTE, '/smartdrop');
  assert.deepEqual(
    getSmartDropSession().files.map((f) => f.name),
    ['a.pdf', 'b.png']
  );
  assert.equal(getSmartDropSession().skippedCount, 0);
});

test('sendExtractedFilesToSmartDrop applies the SmartDrop file count cap', () => {
  resetSmartDropSessionForTests();
  const navigated: string[] = [];
  const extracted = Array.from({ length: MAX_SMART_DROP_FILES + 3 }, (_, i) =>
    makeFile(`file-${i + 1}.txt`)
  );

  const sent = sendExtractedFilesToSmartDrop(extracted, (path) => navigated.push(path));

  assert.equal(sent, true);
  assert.deepEqual(navigated, ['/smartdrop']);
  const session = getSmartDropSession();
  assert.equal(session.files.length, MAX_SMART_DROP_FILES);
  assert.equal(session.skippedCount, 3);
});

test('sendExtractedFilesToSmartDrop works safely when onNavigate is omitted', () => {
  resetSmartDropSessionForTests();

  const sent = sendExtractedFilesToSmartDrop([makeFile('only.pdf')]);

  assert.equal(sent, true);
  assert.deepEqual(
    getSmartDropSession().files.map((f) => f.name),
    ['only.pdf']
  );
});
