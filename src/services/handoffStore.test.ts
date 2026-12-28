import assert from 'node:assert/strict';
import test from 'node:test';
import { clear, hasIncoming, setIncoming, takeIncoming } from './handoffStore';

function makeFile(name: string, type: string, content = 'x'): File {
  return new File([content], name, { type });
}

test('handoffStore starts empty and clears cleanly', () => {
  clear();
  assert.equal(hasIncoming(), false);
  assert.deepEqual(takeIncoming('application/pdf,.pdf', true), []);

  const pdf = makeFile('doc.pdf', 'application/pdf');
  setIncoming([pdf]);
  assert.equal(hasIncoming(), true);

  clear();
  assert.equal(hasIncoming(), false);
  assert.deepEqual(takeIncoming(undefined, true), []);
});

test('Merge PDF accept filter returns all matching PDFs and removes them', () => {
  clear();
  const pdf1 = makeFile('a.pdf', 'application/pdf');
  const pdf2 = makeFile('b.PDF', '');
  const png = makeFile('photo.png', 'image/png');

  setIncoming([pdf1, png, pdf2]);

  assert.equal(hasIncoming('application/pdf,.pdf'), true);
  const taken = takeIncoming('application/pdf,.pdf', true);
  assert.deepEqual(taken, [pdf1, pdf2]);

  // Taken PDFs are removed while non-matching PNG remains in the store
  assert.deepEqual(takeIncoming('application/pdf,.pdf', true), []);
  assert.deepEqual(takeIncoming('image/*', true), [png]);
  assert.equal(hasIncoming(), false);
});

test('Image Compress accept filter ("image/*") returns matching images when multiple=true', () => {
  clear();
  const jpg = makeFile('pic.jpg', 'image/jpeg');
  const webp = makeFile('pic.webp', 'image/webp');
  const txt = makeFile('notes.txt', 'text/plain');

  setIncoming([txt, jpg, webp]);

  const images = takeIncoming('image/*', true);
  assert.deepEqual(images, [jpg, webp]);
  assert.deepEqual(takeIncoming('image/*', true), []);
  assert.deepEqual(takeIncoming('.txt', false), [txt]);
});

test('Base64 single-file handoff (accept undefined, multiple=false) takes first file and preserves rest', () => {
  clear();
  const first = makeFile('payload.json', 'application/json');
  const second = makeFile('extra.bin', 'application/octet-stream');

  setIncoming([first, second]);
  assert.equal(hasIncoming(), true);

  const takenOne = takeIncoming(undefined, false);
  assert.deepEqual(takenOne, [first]);

  // Only the taken file was removed
  assert.equal(hasIncoming(), true);
  assert.deepEqual(takeIncoming(undefined, false), [second]);
  assert.equal(hasIncoming(), false);
});

test('setIncoming copies input array and guards against repeated reads', () => {
  clear();
  const input = [makeFile('scan.pdf', 'application/pdf')];
  setIncoming(input);
  input.push(makeFile('mutated.pdf', 'application/pdf'));

  const firstTake = takeIncoming('application/pdf,.pdf', true);
  assert.equal(firstTake.length, 1);
  assert.equal(firstTake[0].name, 'scan.pdf');
  assert.deepEqual(takeIncoming('application/pdf,.pdf', true), []);
});
