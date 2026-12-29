import assert from 'node:assert/strict';
import test from 'node:test';
import { PDFDocument } from 'pdf-lib';
import {
  applyWatermarkAndPageNumbersBatch,
  clearPdfMetadataBatch,
  dedupeCleanedPdfNames,
  dedupeReversedPdfNames,
  dedupeStampedPdfNames,
  readPdfMetadata,
  reversePdfBatch,
} from '../services/pdfService';

async function makePdfFile(name: string, pageCount: number, title?: string): Promise<File> {
  const doc = await PDFDocument.create();
  if (title) {
    doc.setTitle(title);
    doc.setAuthor('Private Toolkit Author');
  }
  for (let i = 0; i < pageCount; i += 1) {
    const page = doc.addPage([200 + i * 20, 300]);
    page.drawText(`Page ${i + 1}`);
  }
  const bytes = await doc.save();
  return new File([bytes.slice().buffer], name, { type: 'application/pdf' });
}

test('dedupe helpers avoid ZIP filename collisions for reversed, stamped, and cleaned PDFs', () => {
  assert.deepEqual(
    dedupeReversedPdfNames(['report.pdf', 'report.pdf', 'REPORT.pdf', '']),
    ['report-reversed.pdf', 'report-reversed-2.pdf', 'REPORT-reversed-3.pdf', 'document-4-reversed.pdf']
  );
  assert.deepEqual(
    dedupeStampedPdfNames(['invoice.pdf', 'invoice.pdf']),
    ['invoice-stamped.pdf', 'invoice-stamped-2.pdf']
  );
  assert.deepEqual(
    dedupeCleanedPdfNames(['scan.pdf', 'scan.pdf']),
    ['scan-cleaned.pdf', 'scan-cleaned-2.pdf']
  );
});

test('batch helpers reject empty queues and honor AbortSignal before running', async () => {
  await assert.rejects(() => reversePdfBatch([]));
  await assert.rejects(() =>
    applyWatermarkAndPageNumbersBatch([], { watermark: { enabled: true, text: 'DRAFT', opacity: 0.3, fontSize: 32, rotation: 0, position: 'center' } })
  );
  await assert.rejects(() => clearPdfMetadataBatch([], ['title']));

  const controller = new AbortController();
  controller.abort();
  const sample = await makePdfFile('sample.pdf', 2, 'Hello');

  await assert.rejects(
    () => reversePdfBatch([{ file: sample }], { signal: controller.signal }),
    (err: unknown) => err instanceof Error && err.name === 'AbortError'
  );
  await assert.rejects(
    () =>
      applyWatermarkAndPageNumbersBatch(
        [{ file: sample }],
        {
          watermark: { enabled: true, text: 'DRAFT', opacity: 0.3, fontSize: 32, rotation: 0, position: 'center' },
          signal: controller.signal,
        }
      ),
    (err: unknown) => err instanceof Error && err.name === 'AbortError'
  );
  await assert.rejects(
    () => clearPdfMetadataBatch([{ file: sample }], ['title'], { signal: controller.signal }),
    (err: unknown) => err instanceof Error && err.name === 'AbortError'
  );
});

test('reversePdfBatch, applyWatermarkAndPageNumbersBatch, and clearPdfMetadataBatch process multiple PDFs sequentially', async () => {
  const first = await makePdfFile('doc.pdf', 2, 'First Title');
  const second = await makePdfFile('doc.pdf', 3, 'Second Title');

  const reversed = await reversePdfBatch([{ file: first }, { file: second }]);
  assert.equal(reversed.files.length, 2);
  assert.equal(reversed.totalPages, 5);
  assert.deepEqual(
    reversed.files.map((f) => f.name),
    ['doc-reversed.pdf', 'doc-reversed-2.pdf']
  );

  // Page 1 width becomes last page's original width (200 + 2*20 = 240)
  const loadedSecond = await PDFDocument.load(await reversed.files[1].blob.arrayBuffer());
  assert.equal(loadedSecond.getPage(0).getSize().width, 240);
  assert.equal(loadedSecond.getPage(2).getSize().width, 200);

  const stamped = await applyWatermarkAndPageNumbersBatch(
    [{ file: first }, { file: second }],
    {
      watermark: {
        enabled: true,
        text: 'DRAFT',
        opacity: 0.25,
        fontSize: 36,
        rotation: -35,
        position: 'center',
      },
    }
  );
  assert.deepEqual(
    stamped.map((f) => f.name),
    ['doc-stamped.pdf', 'doc-stamped-2.pdf']
  );
  assert.equal(stamped[0].pageCount, 2);
  assert.equal(stamped[1].pageCount, 3);

  const cleaned = await clearPdfMetadataBatch(
    [{ file: first }, { file: second }],
    ['title', 'author']
  );
  assert.deepEqual(
    cleaned.map((f) => f.name),
    ['doc-cleaned.pdf', 'doc-cleaned-2.pdf']
  );

  const meta1 = await readPdfMetadata(
    new File([await cleaned[0].blob.arrayBuffer()], cleaned[0].name, { type: 'application/pdf' })
  );
  assert.equal(meta1.title, null);
  assert.equal(meta1.author, null);
  assert.equal(meta1.pageCount, 2);
});
