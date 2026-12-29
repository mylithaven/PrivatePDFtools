import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ROTATE_ZIP_NAME,
  buildBatchRotatedPdfFilenames,
  buildRotateAllSpecs,
} from './rotateBatchHelpers.ts';

test('buildRotateAllSpecs creates 1-based page edit specs for 90, 180, and 270 degrees', () => {
  assert.equal(ROTATE_ZIP_NAME, 'rotated-pdfs.zip');
  assert.deepEqual(buildRotateAllSpecs(3, 90), [
    { sourcePageNumber: 1, rotation: 90 },
    { sourcePageNumber: 2, rotation: 90 },
    { sourcePageNumber: 3, rotation: 90 },
  ]);
  assert.deepEqual(buildRotateAllSpecs(2, 180), [
    { sourcePageNumber: 1, rotation: 180 },
    { sourcePageNumber: 2, rotation: 180 },
  ]);
  assert.deepEqual(buildRotateAllSpecs(1, 270), [{ sourcePageNumber: 1, rotation: 270 }]);
  assert.deepEqual(buildRotateAllSpecs(0, 90), []);
});

test('buildBatchRotatedPdfFilenames appends -rotated.pdf and deduplicates collisions case-insensitively', () => {
  const names = buildBatchRotatedPdfFilenames([
    'scan.pdf',
    'scan.pdf',
    'SCAN.PDF',
    '',
  ]);
  assert.deepEqual(names, [
    'scan-rotated.pdf',
    'scan-rotated-2.pdf',
    'SCAN-rotated-3.pdf',
    'document-rotated.pdf',
  ]);
});
