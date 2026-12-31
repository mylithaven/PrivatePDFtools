import assert from 'node:assert/strict';
import test from 'node:test';
import type { DetectedFileEntry } from '../../lib/fileKinds';
import { FILE_SIZE_WARNING_BYTES } from '../../lib/limits';
import {
  MAX_HINT_INSPECTION_FILES,
  detectSmartDropHints,
  findDuplicateFileIndices,
} from './smartDropHints';

function makeEntry(
  name: string,
  opts: {
    kind: DetectedFileEntry<Blob>['result']['kind'];
    subtype?: string;
    size?: number;
    bytes?: Uint8Array;
    extensionMatchesKind?: boolean;
  }
): DetectedFileEntry<Blob> {
  const bytes = opts.bytes ?? new Uint8Array([1, 2, 3, 4]);
  const file = new File([bytes.slice().buffer], name, {
    type:
      opts.kind === 'pdf'
        ? 'application/pdf'
        : opts.kind === 'image'
          ? 'image/jpeg'
          : 'application/octet-stream',
  });
  return {
    file,
    size: opts.size ?? bytes.byteLength,
    result: {
      kind: opts.kind,
      ...(opts.subtype ? { subtype: opts.subtype } : {}),
      mime: file.type,
      extension: name.split('.').pop()?.toLowerCase() ?? '',
      detectedBy: 'magic',
      extensionMatchesKind: opts.extensionMatchesKind ?? true,
    },
  };
}

test('detectSmartDropHints flags locked PDF, scanned PDF, GPS photo, HEIC, large files, and duplicates', async () => {
  const sharedBytes = new Uint8Array([10, 20, 30, 40]);
  const lockedEntry = makeEntry('locked.pdf', {
    kind: 'pdf',
    bytes: new Uint8Array([1, 1, 1, 1]),
  });
  const scannedEntry = makeEntry('scan.pdf', {
    kind: 'pdf',
    bytes: new Uint8Array([2, 2, 2, 2]),
  });
  const gpsPhoto = makeEntry('trip.jpg', { kind: 'image', subtype: 'jpg', bytes: sharedBytes });
  const copyPhoto = makeEntry('trip-copy.jpg', { kind: 'image', subtype: 'jpg', bytes: sharedBytes });
  const heicPhoto = makeEntry('iphone.heic', {
    kind: 'image',
    subtype: 'heic',
    bytes: new Uint8Array([3, 3, 3, 3]),
  });
  const bigPdf = makeEntry('huge.pdf', {
    kind: 'pdf',
    bytes: new Uint8Array([4, 4, 4, 4]),
    size: FILE_SIZE_WARNING_BYTES + 1024,
  });

  const ptlockEntry = makeEntry('secret.pdf.locked', {
    kind: 'unknown',
    subtype: 'ptlock',
    bytes: new Uint8Array([0x50, 0x54, 0x4c, 0x4f, 0x43, 0x4b, 0x30, 0x31]),
  });

  const entries = [ptlockEntry, lockedEntry, scannedEntry, gpsPhoto, copyPhoto, heicPhoto, bigPdf];

  const hints = await detectSmartDropHints<Blob>(entries, {
    inspectors: {
      checkPdfEncrypted: async (file) => ({
        encrypted: file === lockedEntry.file,
        pageCount: 2,
      }),
      checkPdfHasText: async (file) => ({
        hasText: file === bigPdf.file,
        pageCount: 2,
      }),
      checkImageHasGps: async (file) => file === gpsPhoto.file,
    },
  });

  const byId = new Map(hints.map((h) => [h.id, h]));
  assert.equal(hints[0]?.id, 'locked-file');
  assert.equal(byId.get('locked-file')?.targetPath, '/private/lock-file');
  assert.deepEqual(byId.get('locked-file')?.matchedFiles, [ptlockEntry.file]);

  assert.equal(byId.get('locked-pdf')?.targetPath, '/pdf/unlock');
  assert.deepEqual(byId.get('locked-pdf')?.matchedFiles, [lockedEntry.file]);

  assert.equal(byId.get('scanned-pdf')?.targetPath, '/pdf/ocr');
  assert.deepEqual(byId.get('scanned-pdf')?.matchedFiles, [scannedEntry.file]);

  assert.equal(byId.get('gps-photo')?.targetPath, '/image/metadata');
  assert.deepEqual(byId.get('gps-photo')?.matchedFiles, [gpsPhoto.file]);

  assert.equal(byId.get('heic-image')?.targetPath, '/image/heic-converter');
  assert.deepEqual(byId.get('heic-image')?.matchedFiles, [heicPhoto.file]);

  assert.equal(byId.get('large-pdf')?.targetPath, '/pdf/compress');
  assert.deepEqual(byId.get('large-pdf')?.matchedFiles, [bigPdf.file]);

  assert.deepEqual(byId.get('duplicate-files')?.duplicateIndices, [4]);
});

test('detectSmartDropHints inspects only the first 20 files', async () => {
  const inspectedNames: string[] = [];
  const entries: DetectedFileEntry<Blob>[] = [];

  for (let i = 0; i < MAX_HINT_INSPECTION_FILES; i += 1) {
    entries.push(
      makeEntry(`normal-${i}.jpg`, {
        kind: 'image',
        subtype: 'jpg',
        bytes: new Uint8Array([i + 1, 99, 100]),
      })
    );
  }

  // Index 20..21 are past the 20-file limit and should never be inspected
  entries.push(makeEntry('late-locked.pdf', { kind: 'pdf' }));
  entries.push(makeEntry('late-heic.heic', { kind: 'image', subtype: 'heic' }));

  const hints = await detectSmartDropHints<Blob>(entries, {
    inspectors: {
      checkPdfEncrypted: async (file) => {
        inspectedNames.push((file as File).name);
        return { encrypted: true };
      },
      checkImageHasGps: async (file) => {
        inspectedNames.push((file as File).name);
        return false;
      },
    },
  });

  assert.equal(inspectedNames.includes('late-locked.pdf'), false);
  assert.equal(inspectedNames.length, MAX_HINT_INSPECTION_FILES);
  assert.equal(hints.length, 0);
});

test('findDuplicateFileIndices ignores different content of same byte length', async () => {
  const a = makeEntry('a.jpg', { kind: 'image', subtype: 'jpg', bytes: new Uint8Array([1, 2, 3]) });
  const b = makeEntry('b.jpg', { kind: 'image', subtype: 'jpg', bytes: new Uint8Array([4, 5, 6]) });
  const dupB = makeEntry('c.jpg', { kind: 'image', subtype: 'jpg', bytes: new Uint8Array([4, 5, 6]) });

  const dupIndices = await findDuplicateFileIndices<Blob>([a, b, dupB]);
  assert.deepEqual(dupIndices, [2]);
});

test('detectSmartDropHints stops cleanly when AbortSignal aborts', async () => {
  const controller = new AbortController();
  const first = makeEntry('first.pdf', { kind: 'pdf' });
  const second = makeEntry('second.pdf', { kind: 'pdf' });
  let secondChecked = false;

  const hints = await detectSmartDropHints<Blob>([first, second], {
    signal: controller.signal,
    inspectors: {
      checkPdfEncrypted: async (file) => {
        if (file === first.file) {
          controller.abort();
        } else {
          secondChecked = true;
        }
        return { encrypted: true };
      },
    },
  });

  assert.equal(secondChecked, false);
  assert.deepEqual(hints, []);
});

test('detectSmartDropHints surfaces extension-mismatch hints without flagging ptlock files', async () => {
  const renamedPdf = makeEntry('invoice.jpg', {
    kind: 'pdf',
    extensionMatchesKind: false,
    bytes: new Uint8Array([0x25, 0x50, 0x44, 0x46]),
  });
  const renamedPng = makeEntry('scan.pdf', {
    kind: 'image',
    subtype: 'png',
    extensionMatchesKind: false,
    bytes: new Uint8Array([0x89, 0x50, 0x4e, 0x47]),
  });
  const renamedPtlock = makeEntry('secret.pdf', {
    kind: 'unknown',
    subtype: 'ptlock',
    extensionMatchesKind: false,
    bytes: new Uint8Array([0x50, 0x54, 0x4c, 0x4f, 0x43, 0x4b, 0x30, 0x31]),
  });

  const hints = await detectSmartDropHints<Blob>([renamedPdf, renamedPng, renamedPtlock], {
    inspectors: {
      checkPdfEncrypted: async () => ({ encrypted: false, pageCount: 1 }),
      checkPdfHasText: async () => ({ hasText: true, pageCount: 1 }),
      checkImageHasGps: async () => false,
    },
  });

  const byId = new Map(hints.map((h) => [h.id, h]));
  assert.equal(byId.get('locked-file')?.count, 1);

  const mismatch = byId.get('extension-mismatch');
  assert.ok(mismatch);
  assert.equal(mismatch.count, 2);
  assert.equal(mismatch.targetPath, null);
  assert.deepEqual(mismatch.matchedFiles, [renamedPdf.file, renamedPng.file]);
  assert.deepEqual(mismatch.detectedKinds, ['pdf', 'image']);
});

test('detectSmartDropHints reports pdfPageCounts and emits multipage-pdf hint only when a PDF has 2+ pages', async () => {
  const singlePagePdf = makeEntry('one.pdf', {
    kind: 'pdf',
    bytes: new Uint8Array([1, 2, 3, 4]),
  });
  let singleSnapshots: Array<Map<Blob, number>> = [];
  const singleHints = await detectSmartDropHints<Blob>([singlePagePdf], {
    onPdfPageCounts: (counts) => {
      singleSnapshots.push(new Map(counts));
    },
    inspectors: {
      checkPdfEncrypted: async () => ({ encrypted: false, pageCount: 1 }),
      checkPdfHasText: async () => ({ hasText: true, pageCount: 1 }),
    },
  });

  assert.equal(
    singleHints.some((h) => h.id === 'multipage-pdf'),
    false
  );
  assert.equal(singleSnapshots[singleSnapshots.length - 1]?.get(singlePagePdf.file), 1);

  const lockedMulti = makeEntry('locked-multi.pdf', {
    kind: 'pdf',
    bytes: new Uint8Array([5, 6, 7, 8]),
  });
  const normalMulti = makeEntry('report.pdf', {
    kind: 'pdf',
    bytes: new Uint8Array([9, 10, 11, 12]),
  });
  let latestCounts = new Map<Blob, number>();

  const multiHints = await detectSmartDropHints<Blob>([lockedMulti, normalMulti], {
    onPdfPageCounts: (counts) => {
      latestCounts = new Map(counts);
    },
    inspectors: {
      checkPdfEncrypted: async (file) => ({
        encrypted: file === lockedMulti.file,
        pageCount: file === lockedMulti.file ? 4 : undefined,
      }),
      checkPdfHasText: async () => ({ hasText: true, pageCount: 9 }),
    },
  });

  const multiHint = multiHints.find((h) => h.id === 'multipage-pdf');
  assert.ok(multiHint);
  assert.equal(multiHint.targetPath, '/pdf/watermark');
  assert.equal(multiHint.count, 2);
  assert.equal(multiHint.totalPages, 13);
  assert.deepEqual(multiHint.matchedFiles, [lockedMulti.file, normalMulti.file]);
  assert.equal(latestCounts.get(lockedMulti.file), 4);
  assert.equal(latestCounts.get(normalMulti.file), 9);
});
