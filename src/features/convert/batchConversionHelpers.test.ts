import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildBatchDocxFilenames,
  buildBatchPdfFilenames,
  buildBatchTxtFilenames,
  summarizeBatchCounts,
} from './batchConversionHelpers';

test('buildBatchPdfFilenames deduplicates colliding PDF names case-insensitively', () => {
  const names = buildBatchPdfFilenames(
    ['report.docx', 'Notes.md', 'Report.docx', 'report.docx'],
    { fallbackBase: 'document' }
  );

  assert.deepEqual(names, [
    'report.pdf',
    'Notes.pdf',
    'Report-2.pdf',
    'report-3.pdf',
  ]);
});

test('buildBatchPdfFilenames uses custom single-file name and sanitizes invalid characters', () => {
  const single = buildBatchPdfFilenames(['draft.txt'], {
    stripExtension: '.txt',
    singleCustomFilename: 'my:clean*notes.pdf',
  });
  assert.deepEqual(single, ['mycleannotes.pdf']);

  const emptyCustom = buildBatchPdfFilenames(['draft.txt'], {
    stripExtension: '.txt',
    singleCustomFilename: '   ',
  });
  assert.deepEqual(emptyCustom, ['draft.pdf']);
});

test('buildBatchPdfFilenames ignores singleCustomFilename when queueing multiple files', () => {
  const multi = buildBatchPdfFilenames(['a.md', 'b.markdown'], {
    singleCustomFilename: 'ignored-name',
  });
  assert.deepEqual(multi, ['a.pdf', 'b.pdf']);
});

test('buildBatchDocxFilenames deduplicates .docx names and handles single custom filename', () => {
  const multi = buildBatchDocxFilenames(
    ['Invoice.pdf', 'notes.PDF', 'invoice.pdf'],
    { singleCustomFilename: 'ignored' }
  );
  assert.deepEqual(multi, ['Invoice.docx', 'notes.docx', 'invoice-2.docx']);

  const single = buildBatchDocxFilenames(['scan.pdf'], {
    singleCustomFilename: 'clean:contract.docx',
  });
  assert.deepEqual(single, ['cleancontract.docx']);
});

test('buildBatchTxtFilenames deduplicates .txt names and handles single custom filename', () => {
  const multi = buildBatchTxtFilenames(
    ['Report.pdf', 'notes.PDF', 'report.pdf'],
    { singleCustomFilename: 'ignored' }
  );
  assert.deepEqual(multi, ['Report.txt', 'notes.txt', 'report-2.txt']);

  const single = buildBatchTxtFilenames(['scan.pdf'], {
    singleCustomFilename: 'my:notes?.txt',
  });
  assert.deepEqual(single, ['mynotes.txt']);
});

test('summarizeBatchCounts tallies done, error, and pending statuses', () => {
  assert.deepEqual(
    summarizeBatchCounts(['done', 'error', 'done', 'pending', 'processing']),
    { total: 5, succeeded: 2, failed: 1, pending: 2 }
  );
});
