/// <reference types="node" />

import assert from 'node:assert/strict';
import test, { after, before } from 'node:test';
import { inflateSync } from 'node:zlib';
import { PDFDocument, PDFName, PDFRawStream, StandardFonts } from 'pdf-lib';
import { setPdfJsLoaderForTests } from './pdfService';
import { exportRedactedPdf } from './redactPdfService';

// Minimal valid 1x1 white PNG for headless canvas.toBlob in Node tests
const MINIMAL_PNG_BYTES = Uint8Array.from(
  Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aW1sAAAAASUVORK5CYII=',
    'base64'
  )
);

function installHeadlessCanvasMock(): () => void {
  const originalDocument = (globalThis as { document?: unknown }).document;
  const noop = () => {};

  const createMockCanvas = () => {
    const canvas: Record<string, unknown> = {
      width: 0,
      height: 0,
      toBlob(callback: (blob: Blob | null) => void, type?: string) {
        callback(new Blob([MINIMAL_PNG_BYTES], { type: type ?? 'image/png' }));
      },
    };
    const ctxProxy = new Proxy(
      {},
      {
        get(_target, prop) {
          if (prop === 'canvas') return canvas;
          if (prop === 'measureText') return () => ({ width: 10 });
          if (prop === 'createImageData' || prop === 'getImageData') {
            return () => ({ data: new Uint8ClampedArray(4), width: 1, height: 1 });
          }
          if (prop === 'getTransform') {
            return () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 });
          }
          return noop;
        },
        set() {
          return true;
        },
      }
    );
    canvas.getContext = () => ctxProxy;
    return canvas;
  };

  (globalThis as { document: unknown }).document = {
    createElement(tag: string) {
      if (tag.toLowerCase() === 'canvas') {
        return createMockCanvas();
      }
      throw new Error(`Unexpected document.createElement(${tag}) in test`);
    },
  };

  return () => {
    if (originalDocument === undefined) {
      delete (globalThis as { document?: unknown }).document;
    } else {
      (globalThis as { document?: unknown }).document = originalDocument;
    }
  };
}

function decodeHexStringsInPdfStream(text: string): string {
  return text.replace(/<([0-9A-Fa-f\s]+)>/g, (full, hexBody: string) => {
    const clean = hexBody.replace(/\s+/g, '');
    if (clean.length === 0 || clean.length % 2 !== 0) return full;
    try {
      return Buffer.from(clean, 'hex').toString('utf8');
    } catch {
      return full;
    }
  });
}

function bufferContainsTextOrHex(buf: Buffer, needle: string): boolean {
  const lowerNeedle = needle.toLowerCase();
  const hexNeedle = Buffer.from(needle, 'utf8').toString('hex').toLowerCase();

  const latin1 = buf.toString('latin1');
  if (latin1.toLowerCase().includes(lowerNeedle)) return true;
  if (latin1.toLowerCase().includes(hexNeedle)) return true;

  const decoded = decodeHexStringsInPdfStream(latin1);
  if (decoded.toLowerCase().includes(lowerNeedle)) return true;

  return false;
}

async function pdfContainsTextAnywhere(pdfBytes: Uint8Array, needle: string): Promise<boolean> {
  const rawBuf = Buffer.from(pdfBytes);
  if (bufferContainsTextOrHex(rawBuf, needle)) {
    return true;
  }

  // Scan every raw `stream ... endstream` section (including FlateDecode streams)
  const rawLatin1 = rawBuf.toString('latin1');
  const streamRegex = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let match: RegExpExecArray | null;
  while ((match = streamRegex.exec(rawLatin1)) !== null) {
    const headerLen = match[0].indexOf('\n') + 1;
    const start = match.index + headerLen;
    const end = match.index + match[0].lastIndexOf('endstream');
    let chunk = rawBuf.subarray(start, end);
    if (chunk.length > 0 && chunk[chunk.length - 1] === 0x0a) {
      chunk = chunk.subarray(0, chunk.length - 1);
    }
    if (chunk.length > 0 && chunk[chunk.length - 1] === 0x0d) {
      chunk = chunk.subarray(0, chunk.length - 1);
    }
    try {
      const inflated = inflateSync(chunk);
      if (bufferContainsTextOrHex(inflated, needle)) {
        return true;
      }
    } catch {
      // Not a standalone zlib stream; also inspect via pdf-lib indirect objects below
    }
  }

  // Also inspect every indirect PDFRawStream via pdf-lib
  const doc = await PDFDocument.load(pdfBytes, { updateMetadata: false });
  for (const [, obj] of doc.context.enumerateIndirectObjects()) {
    if (obj instanceof PDFRawStream) {
      const rawContents = Buffer.from(obj.contents);
      if (bufferContainsTextOrHex(rawContents, needle)) {
        return true;
      }
      try {
        const inflated = inflateSync(rawContents);
        if (bufferContainsTextOrHex(inflated, needle)) {
          return true;
        }
      } catch {
        // Not Flate-compressed
      }
    }
  }

  return false;
}

function makePdfFile(bytes: Uint8Array, name = 'sample.pdf'): File {
  return new File([bytes.slice().buffer], name, { type: 'application/pdf' });
}

let restoreDocument: (() => void) | null = null;

before(() => {
  restoreDocument = installHeadlessCanvasMock();
  setPdfJsLoaderForTests(async () => {
    const legacyModulePath = 'pdfjs-dist/legacy/build/pdf.mjs';
    return (await import(legacyModulePath)) as unknown as typeof import('pdfjs-dist');
  });
});

after(() => {
  setPdfJsLoaderForTests(null);
  restoreDocument?.();
});

test('page 1 links to redacted page 2: page 2 text is nowhere in output including compressed streams', async () => {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);

  const page1 = doc.addPage([400, 400]);
  page1.drawText('PUBLIC_PAGE_1_TEXT', { x: 40, y: 350, font, size: 14 });

  const page2 = doc.addPage([400, 400]);
  page2.drawText('SECRET_PAGE_2_TOKEN_98765', { x: 40, y: 350, font, size: 14 });

  // Add both /Dest and /A GoTo link annotations on page 1 referencing page 2
  const destLinkRef = doc.context.register(
    doc.context.obj({
      Type: 'Annot',
      Subtype: 'Link',
      Rect: [40, 340, 220, 365],
      Dest: [page2.ref, 'Fit'],
    })
  );
  const gotoLinkRef = doc.context.register(
    doc.context.obj({
      Type: 'Annot',
      Subtype: 'Link',
      Rect: [40, 300, 220, 325],
      A: {
        S: 'GoTo',
        D: [page2.ref, 'XYZ', null, null, null],
      },
    })
  );
  page1.node.set(PDFName.of('Annots'), doc.context.obj([destLinkRef, gotoLinkRef]));

  const sourceBytes = await doc.save();

  // Redact page 2 only; page 1 is untouched
  const result = await exportRedactedPdf(
    makePdfFile(sourceBytes),
    [{ id: 'box-p2', pageNumber: 2, x: 0.05, y: 0.05, width: 0.9, height: 0.9 }],
    { dpi: 150 }
  );

  assert.equal(result.pageCount, 2);
  assert.equal(result.redactedPageCount, 1);
  assert.equal(result.flattenedPageCount, 1);

  const outputBytes = new Uint8Array(await result.blob.arrayBuffer());
  const outputDoc = await PDFDocument.load(outputBytes);
  assert.equal(outputDoc.getPageCount(), 2);
  assert.equal(outputDoc.getPage(0).node.Annots()?.size() ?? 0, 0);
  assert.ok(outputDoc.getPage(0).node.Resources()?.lookup(PDFName.of('XObject')));
  assert.ok(outputDoc.getPage(1).node.Resources()?.lookup(PDFName.of('XObject')));

  assert.equal(await pdfContainsTextAnywhere(outputBytes, 'SECRET_PAGE_2_TOKEN_98765'), false);
  assert.equal(await pdfContainsTextAnywhere(outputBytes, 'PUBLIC_PAGE_1_TEXT'), false);
});

test('filled form values on an unredacted page are rendered as an image instead of disappearing', async () => {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);

  const page1 = doc.addPage([400, 400]);
  page1.drawText('Form Page', { x: 40, y: 360, font, size: 12 });
  const form = doc.getForm();
  const nameField = form.createTextField('applicantName');
  nameField.setText('FILLED_ALICE_VALUE');
  nameField.addToPage(page1, { x: 40, y: 300, width: 200, height: 28 });

  const page2 = doc.addPage([400, 400]);
  page2.drawText('SECRET_PAGE_2_HIDDEN', { x: 40, y: 350, font, size: 14 });

  const sourceBytes = await doc.save();

  const result = await exportRedactedPdf(
    makePdfFile(sourceBytes),
    [{ id: 'box-p2', pageNumber: 2, x: 0.05, y: 0.05, width: 0.9, height: 0.9 }],
    { dpi: 150 }
  );

  assert.equal(result.redactedPageCount, 1);
  assert.equal(result.flattenedPageCount, 1);

  const outputBytes = new Uint8Array(await result.blob.arrayBuffer());
  const outputDoc = await PDFDocument.load(outputBytes);
  const outPage1 = outputDoc.getPage(0);
  assert.equal(outPage1.node.Annots()?.size() ?? 0, 0);
  assert.ok(outPage1.node.Resources()?.lookup(PDFName.of('XObject')));
  assert.equal(await pdfContainsTextAnywhere(outputBytes, 'SECRET_PAGE_2_HIDDEN'), false);
});

test('unfilled form fields and comment annotations on an unredacted page are removed when flattened', async () => {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);

  const page1 = doc.addPage([400, 400]);
  page1.drawText('UNFILLED_PAGE_1_TEXT', { x: 40, y: 360, font, size: 12 });
  const form = doc.getForm();
  const emptyField = form.createTextField('optionalNotes');
  emptyField.addToPage(page1, { x: 40, y: 300, width: 200, height: 28 });

  const commentRef = doc.context.register(
    doc.context.obj({
      Type: 'Annot',
      Subtype: 'Text',
      Rect: [40, 240, 64, 264],
      Contents: 'REVIEWER_COMMENT',
    })
  );
  const existingAnnots = page1.node.Annots();
  if (existingAnnots) {
    existingAnnots.push(commentRef);
  }

  const page2 = doc.addPage([400, 400]);
  page2.drawText('SECRET_PAGE_2_DATA', { x: 40, y: 350, font, size: 14 });

  const sourceBytes = await doc.save();

  const result = await exportRedactedPdf(
    makePdfFile(sourceBytes),
    [{ id: 'box-p2', pageNumber: 2, x: 0.05, y: 0.05, width: 0.9, height: 0.9 }],
    { dpi: 150 }
  );

  assert.equal(result.redactedPageCount, 1);
  assert.equal(result.flattenedPageCount, 1);

  const outputBytes = new Uint8Array(await result.blob.arrayBuffer());
  const outputDoc = await PDFDocument.load(outputBytes);
  assert.equal(outputDoc.getPage(0).node.Annots()?.size() ?? 0, 0);
  assert.ok(outputDoc.getPage(0).node.Resources()?.lookup(PDFName.of('XObject')));
  assert.equal(await pdfContainsTextAnywhere(outputBytes, 'SECRET_PAGE_2_DATA'), false);
  assert.equal(await pdfContainsTextAnywhere(outputBytes, 'REVIEWER_COMMENT'), false);
  assert.equal(await pdfContainsTextAnywhere(outputBytes, 'UNFILLED_PAGE_1_TEXT'), false);
});

test('two pages sharing one Resources dictionary: redacted content is nowhere in saved bytes', async () => {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);

  // Build a Form XObject carrying secret text that lives inside the shared Resources dict.
  const secretFormStream = doc.context.flateStream(
    'BT /F1 12 Tf 40 300 Td (SHARED_RESOURCE_SECRET_4242) Tj ET',
    {
      Type: 'XObject',
      Subtype: 'Form',
      BBox: [0, 0, 400, 400],
      Resources: doc.context.obj({
        Font: doc.context.obj({ F1: font.ref }),
      }),
    }
  );
  const secretFormRef = doc.context.register(secretFormStream);

  // Create ONE indirect Resources dictionary shared by BOTH page 1 and page 2.
  const sharedResourcesRef = doc.context.register(
    doc.context.obj({
      Font: doc.context.obj({ F1: font.ref }),
      XObject: doc.context.obj({ SecretForm: secretFormRef }),
    })
  );

  const page1 = doc.addPage([400, 400]);
  page1.node.set(PDFName.of('Resources'), sharedResourcesRef);
  page1.node.set(
    PDFName.of('Contents'),
    doc.context.register(doc.context.flateStream('BT /F1 14 Tf 40 350 Td (PUBLIC_SHARED_PAGE_1) Tj ET'))
  );

  const page2 = doc.addPage([400, 400]);
  page2.node.set(PDFName.of('Resources'), sharedResourcesRef);
  page2.node.set(
    PDFName.of('Contents'),
    doc.context.register(doc.context.flateStream('/SecretForm Do'))
  );

  const sourceBytes = await doc.save();
  // Sanity check: the secret really exists in the source PDF before redaction
  assert.equal(await pdfContainsTextAnywhere(sourceBytes, 'SHARED_RESOURCE_SECRET_4242'), true);

  // Redact page 2 only; page 1 has no boxes drawn
  const result = await exportRedactedPdf(
    makePdfFile(sourceBytes),
    [{ id: 'box-shared-p2', pageNumber: 2, x: 0.05, y: 0.05, width: 0.9, height: 0.9 }],
    { dpi: 150 }
  );

  assert.equal(result.pageCount, 2);
  assert.equal(result.redactedPageCount, 1);
  assert.equal(result.flattenedPageCount, 1);

  const outputBytes = new Uint8Array(await result.blob.arrayBuffer());
  const outputDoc = await PDFDocument.load(outputBytes);
  assert.equal(outputDoc.getPageCount(), 2);
  assert.equal(outputDoc.getPage(0).node.Annots()?.size() ?? 0, 0);
  assert.equal(outputDoc.getPage(1).node.Annots()?.size() ?? 0, 0);
  assert.notEqual(
    outputDoc.getPage(0).node.get(PDFName.of('Resources')),
    outputDoc.getPage(1).node.get(PDFName.of('Resources'))
  );

  assert.equal(await pdfContainsTextAnywhere(outputBytes, 'SHARED_RESOURCE_SECRET_4242'), false);
  assert.equal(await pdfContainsTextAnywhere(outputBytes, 'SecretForm'), false);
  assert.equal(await pdfContainsTextAnywhere(outputBytes, 'PUBLIC_SHARED_PAGE_1'), false);
});
