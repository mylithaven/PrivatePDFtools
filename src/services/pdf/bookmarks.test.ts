import assert from 'node:assert/strict';
import test from 'node:test';
import { PDFDocument, PDFName } from 'pdf-lib';
import {
  buildOutlineTree,
  encodePdfUtf16BeHex,
  normalizeBookmarkLevels,
  readPdfBookmarks,
  savePdfWithBookmarks,
} from './bookmarks';
import { setPdfJsLoaderForTests } from './loaders';

async function createSamplePdf(pageCount: number): Promise<File> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pageCount; i++) {
    doc.addPage([400, 500]);
  }
  const bytes = await doc.save();
  return new File(
    [bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer],
    'sample.pdf',
    { type: 'application/pdf' }
  );
}

test('encodePdfUtf16BeHex prefixes BOM and preserves Hindi/Marathi Unicode', () => {
  const encoded = encodePdfUtf16BeHex('अध्याय 1');
  assert.ok(encoded.startsWith('FEFF'));
  assert.equal((encoded.length - 4) % 4, 0);
});

test('normalizeBookmarkLevels clamps jumps deeper than one level', () => {
  const normalized = normalizeBookmarkLevels([
    { id: '1', title: 'Top', pageNumber: 1, level: 3 },
    { id: '2', title: 'Child', pageNumber: 2, level: 5 },
    { id: '3', title: 'Grandchild', pageNumber: 3, level: 2 },
    { id: '4', title: 'Back to top', pageNumber: 4, level: -2 },
  ]);
  assert.deepEqual(
    normalized.map((b) => b.level),
    [0, 1, 2, 0]
  );
});

test('buildOutlineTree drops blank titles and clamps out-of-range page numbers', () => {
  const tree = buildOutlineTree(
    [
      { id: '1', title: 'Intro', pageNumber: 0, level: 0 },
      { id: '2', title: '   ', pageNumber: 2, level: 0 },
      { id: '3', title: 'Chapter 1', pageNumber: 99, level: 1 },
    ],
    4
  );
  assert.equal(tree.length, 1);
  assert.equal(tree[0].pageNumber, 1);
  assert.equal(tree[0].children.length, 1);
  assert.equal(tree[0].children[0].pageNumber, 4);
});

test('savePdfWithBookmarks writes nested Unicode outlines, sets PageMode, and reads back identically via pdf.js', async () => {
  setPdfJsLoaderForTests(async () => {
    const legacyModulePath = 'pdfjs-dist/legacy/build/pdf.mjs';
    return (await import(legacyModulePath)) as unknown as typeof import('pdfjs-dist');
  });

  try {
    const source = await createSamplePdf(5);
    const input = [
      { id: '1', title: 'Introduction', pageNumber: 1, level: 0 },
      { id: '2', title: 'अध्याय १ — पृष्ठभूमि', pageNumber: 2, level: 1 },
      { id: '3', title: 'मराठी विभाग (तपशील)', pageNumber: 3, level: 2 },
      { id: '4', title: 'Summary', pageNumber: 5, level: 0 },
    ];

    const saved = await savePdfWithBookmarks(source, input);
    assert.equal(saved.bookmarkCount, 4);
    assert.equal(saved.pageCount, 5);

    const savedFile = new File([await saved.blob.arrayBuffer()], 'bookmarked.pdf', {
      type: 'application/pdf',
    });

    // Verify PageMode is set to /UseOutlines
    const reopenedDoc = await PDFDocument.load(await savedFile.arrayBuffer());
    assert.equal(
      reopenedDoc.catalog.get(PDFName.of('PageMode'))?.toString(),
      '/UseOutlines'
    );

    // Read back with real pdf.js getOutline()
    const readBack = await readPdfBookmarks(savedFile);
    assert.equal(readBack.hasExistingOutlines, true);
    assert.equal(readBack.pageCount, 5);
    assert.deepEqual(
      readBack.bookmarks.map(({ title, pageNumber, level }) => ({
        title,
        pageNumber,
        level,
      })),
      [
        { title: 'Introduction', pageNumber: 1, level: 0 },
        { title: 'अध्याय १ — पृष्ठभूमि', pageNumber: 2, level: 1 },
        { title: 'मराठी विभाग (तपशील)', pageNumber: 3, level: 2 },
        { title: 'Summary', pageNumber: 5, level: 0 },
      ]
    );

    // Clearing all bookmarks removes Outlines and PageMode cleanly
    const cleared = await savePdfWithBookmarks(savedFile, []);
    assert.equal(cleared.bookmarkCount, 0);
    const clearedFile = new File([await cleared.blob.arrayBuffer()], 'cleared.pdf', {
      type: 'application/pdf',
    });
    const clearedRead = await readPdfBookmarks(clearedFile);
    assert.equal(clearedRead.hasExistingOutlines, false);
    assert.equal(clearedRead.bookmarks.length, 0);
  } finally {
    setPdfJsLoaderForTests(null);
  }
});
