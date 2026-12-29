import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createRequire } from 'node:module';
import { PDFDocument } from 'pdf-lib';
import {
  buildQpdfEncryptArgs,
  dedupeLockedPdfNames,
  lockPdfBatch,
} from '../services/lockPdfService';
import {
  dedupeUnlockedPdfNames,
  unlockPdfBatch,
} from '../services/unlockPdfService';

const require = createRequire(import.meta.url);

test('dedupeLockedPdfNames and dedupeUnlockedPdfNames avoid ZIP filename collisions', () => {
  assert.deepEqual(
    dedupeLockedPdfNames(['tax.pdf', 'bank.pdf', 'tax.pdf', 'Tax.PDF', '']),
    ['tax-locked.pdf', 'bank-locked.pdf', 'tax-locked-2.pdf', 'Tax-locked-3.pdf', 'document-5-locked.pdf']
  );
  assert.deepEqual(
    dedupeUnlockedPdfNames(['tax.pdf', 'tax.pdf', 'TAX.pdf', '']),
    ['tax-unlocked.pdf', 'tax-unlocked-2.pdf', 'TAX-unlocked-3.pdf', 'document-4-unlocked.pdf']
  );
});

test('lockPdfBatch and unlockPdfBatch validate empty batches and honor AbortSignal before execution', async () => {
  await assert.rejects(() =>
    lockPdfBatch([], { openPassword: 'secret' })
  );
  await assert.rejects(() =>
    unlockPdfBatch([], 'secret')
  );

  const controller = new AbortController();
  controller.abort();
  const dummyFile = new File([new Uint8Array([1, 2, 3])], 'sample.pdf', {
    type: 'application/pdf',
  });

  await assert.rejects(
    () =>
      lockPdfBatch([{ file: dummyFile }], {
        openPassword: 'secret',
        signal: controller.signal,
      }),
    (err: unknown) => err instanceof Error && err.name === 'AbortError'
  );

  await assert.rejects(
    () =>
      unlockPdfBatch([{ file: dummyFile }], 'secret', {
        signal: controller.signal,
      }),
    (err: unknown) => err instanceof Error && err.name === 'AbortError'
  );
});

test('buildQpdfEncryptArgs builds 256-bit AES arguments and validates non-empty passwords', () => {
  assert.throws(() =>
    buildQpdfEncryptArgs({ openPassword: '', ownerPassword: '' }, '/in.pdf', '/out.pdf')
  );

  assert.deepEqual(
    buildQpdfEncryptArgs({ openPassword: 'my-secret-password' }, '/in.pdf', '/out.pdf'),
    [
      '--encrypt',
      '--user-password=my-secret-password',
      '--bits=256',
      '--print=full',
      '--extract=y',
      '--modify=all',
      '--allow-insecure',
      '--',
      '/in.pdf',
      '/out.pdf',
    ]
  );

  assert.deepEqual(
    buildQpdfEncryptArgs(
      {
        openPassword: '-starts-with-dash',
        ownerPassword: 'owner-password',
        currentPassword: 'old-password',
        print: 'none',
        allowExtract: false,
        modify: 'form',
      },
      '/in.pdf',
      '/out.pdf'
    ),
    [
      '--password=old-password',
      '--encrypt',
      '--user-password=-starts-with-dash',
      '--owner-password=owner-password',
      '--bits=256',
      '--print=none',
      '--extract=n',
      '--modify=form',
      '--',
      '/in.pdf',
      '/out.pdf',
    ]
  );
});

test('qpdf-wasm encrypts and decrypts a PDF with 256-bit AES losslessly', async () => {
  const createModule = require('@neslinesli93/qpdf-wasm');
  const doc = await PDFDocument.create();
  doc.addPage([300, 300]).drawText('Confidential Aadhaar Copy');
  const plainBytes = await doc.save();

  const qpdf = await createModule();
  qpdf.FS.writeFile('/plain.pdf', plainBytes);

  const encArgs = buildQpdfEncryptArgs(
    { openPassword: 'open-123', ownerPassword: 'owner-456', print: 'low', allowExtract: false },
    '/plain.pdf',
    '/locked.pdf'
  );
  const encCode = qpdf.callMain(encArgs);
  assert.equal(encCode, 0);

  const lockedBytes = qpdf.FS.readFile('/locked.pdf');
  await assert.rejects(() => PDFDocument.load(lockedBytes));

  const decCode = qpdf.callMain(['--password=open-123', '--decrypt', '/locked.pdf', '/unlocked.pdf']);
  assert.equal(decCode, 0);

  const unlockedBytes = qpdf.FS.readFile('/unlocked.pdf');
  const reloaded = await PDFDocument.load(unlockedBytes);
  assert.equal(reloaded.getPageCount(), 1);
});
