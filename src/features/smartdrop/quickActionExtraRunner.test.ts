import assert from 'node:assert/strict';
import test from 'node:test';
import { loadJSZip } from '../../services/zipService';
import { getQuickActionsForKind } from './quickActionConfig';
import { runCreateZipAction } from './quickActionExtraRunner';

test('getQuickActionsForKind exposes pdf-to-images for PDFs and create-zip for non-ZIP kinds', () => {
  const t = (key: string) => key;

  const pdfActions = getQuickActionsForKind('pdf', '', t).map((a) => a.id);
  assert.deepEqual(pdfActions, ['pdf-merge', 'pdf-compress', 'pdf-split', 'pdf-to-images', 'create-zip']);

  const imageActions = getQuickActionsForKind('image', '', t).map((a) => a.id);
  assert.equal(imageActions[imageActions.length - 1], 'create-zip');

  const docxActions = getQuickActionsForKind('docx', '', t).map((a) => a.id);
  assert.deepEqual(docxActions, ['create-zip']);

  const unknownActions = getQuickActionsForKind('unknown', '', t).map((a) => a.id);
  assert.deepEqual(unknownActions, ['create-zip']);

  const zipActions = getQuickActionsForKind('zip', '', t);
  assert.deepEqual(zipActions, []);
});

test('runCreateZipAction bundles mixed files with deduplicated entry names into a readable ZIP', async () => {
  const fileA = new File([new Uint8Array([1, 2, 3])], 'notes.txt', { type: 'text/plain' });
  const fileB = new File([new Uint8Array([4, 5, 6, 7])], 'notes.txt', { type: 'text/plain' });
  const fileC = new File([new Uint8Array([8, 9])], 'report.pdf', { type: 'application/pdf' });

  const progressUpdates: number[] = [];
  const result = await runCreateZipAction([fileA, fileB, fileC], (p) => {
    progressUpdates.push(p.percent);
  });

  assert.equal(result.items.length, 1);
  assert.equal(result.items[0].ext, 'zip');
  assert.equal(result.items[0].stem, 'files-archive');
  assert.equal(result.totalOriginalSize, 9);
  assert.ok(result.items[0].blob.size > 0);
  assert.equal(progressUpdates[progressUpdates.length - 1], 100);

  const JSZip = await loadJSZip();
  const archive = await new JSZip().loadAsync(await result.items[0].blob.arrayBuffer());
  const entryNames = Object.keys(archive.files).sort();
  assert.deepEqual(entryNames, ['notes-2.txt', 'notes.txt', 'report.pdf']);
});
