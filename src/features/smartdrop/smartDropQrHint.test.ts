import assert from 'node:assert/strict';
import test from 'node:test';
import type { DetectedFileEntry } from '../../lib/fileKinds';
import { findQuickActionById } from './quickActionConfig';
import { detectSmartDropHints, getQuickActionTargetForHint } from './smartDropHints';
import {
  QR_HINT_MAX_BYTES,
  createQrHintDetector,
  isQrHintEligibleImage,
} from './smartDropQrHint';

test('getQuickActionTargetForHint maps supported hints to matching inline quick actions', () => {
  assert.deepEqual(getQuickActionTargetForHint('large-pdf'), {
    kind: 'pdf',
    actionId: 'pdf-compress',
  });
  assert.deepEqual(getQuickActionTargetForHint('large-image'), {
    kind: 'image',
    actionId: 'compress-target',
  });
  assert.deepEqual(getQuickActionTargetForHint('gps-photo'), {
    kind: 'image',
    actionId: 'strip-location',
  });

  assert.ok(findQuickActionById('pdf-compress'));
  assert.ok(findQuickActionById('compress-target'));
  assert.ok(findQuickActionById('strip-location'));

  assert.equal(getQuickActionTargetForHint('locked-pdf'), null);
  assert.equal(getQuickActionTargetForHint('scanned-pdf'), null);
  assert.equal(getQuickActionTargetForHint('qr-image'), null);
});

test('isQrHintEligibleImage restricts QR inspection to small non-vector raster images', () => {
  assert.equal(isQrHintEligibleImage(50_000, 'png', { width: 400, height: 400 }), true);
  assert.equal(isQrHintEligibleImage(50_000, 'svg', { width: 400, height: 400 }), false);
  assert.equal(isQrHintEligibleImage(50_000, 'heic', { width: 400, height: 400 }), false);
  assert.equal(isQrHintEligibleImage(QR_HINT_MAX_BYTES + 1, 'jpg', { width: 800, height: 800 }), false);
  assert.equal(isQrHintEligibleImage(40_000, 'png', { width: 16, height: 16 }), false);
  assert.equal(isQrHintEligibleImage(40_000, 'jpg', { width: 4500, height: 3000 }), false);
});

test('createQrHintDetector detects QR payloads safely, skips missing BarcodeDetector, and closes ImageBitmap', async () => {
  const unavailableDetector = createQrHintDetector({ detectorCtor: null });
  assert.equal(await unavailableDetector(new File(['a'], 'a.png')), false);

  let closedCount = 0;
  let constructed = 0;
  class FakeBarcodeDetector {
    constructor(opts?: { formats?: string[] }) {
      constructed += 1;
      assert.deepEqual(opts, { formats: ['qr_code'] });
    }
    static async getSupportedFormats() {
      return ['qr_code', 'ean_13'];
    }
    async detect(source: ImageBitmap) {
      assert.ok(source);
      return [{ rawValue: 'https://example.invalid/pay' }];
    }
  }

  const detector = createQrHintDetector({
    detectorCtor: FakeBarcodeDetector,
    decodeBitmap: async () =>
      ({
        width: 240,
        height: 240,
        close() {
          closedCount += 1;
        },
      }) as unknown as ImageBitmap,
  });

  assert.equal(await detector(new File(['qr'], 'ticket.png')), true);
  assert.equal(await detector(new File(['qr2'], 'ticket2.png')), true);
  assert.equal(constructed, 1);
  assert.equal(closedCount, 2);
});

test('detectSmartDropHints emits qr-image only for small eligible images with QR codes', async () => {
  const qrPng = new File([new Uint8Array([1, 2, 3, 4])], 'upi-code.png', { type: 'image/png' });
  const hugePhoto = new File([new Uint8Array([5, 6, 7, 8])], 'huge.jpg', { type: 'image/jpeg' });
  const checkedQrFiles: Blob[] = [];

  const entries: Array<DetectedFileEntry<Blob>> = [
    {
      file: qrPng,
      size: 1024,
      result: {
        kind: 'image',
        subtype: 'png',
        mime: 'image/png',
        extension: 'png',
        detectedBy: 'magic',
        extensionMatchesKind: true,
      },
    },
    {
      file: hugePhoto,
      size: QR_HINT_MAX_BYTES + 1024,
      result: {
        kind: 'image',
        subtype: 'jpg',
        mime: 'image/jpeg',
        extension: 'jpg',
        detectedBy: 'magic',
        extensionMatchesKind: true,
      },
    },
  ];

  const hints = await detectSmartDropHints<Blob>(entries, {
    inspectors: {
      checkImageDimensions: async () => ({ width: 512, height: 512 }),
      checkImageHasGps: async () => false,
      checkImageHasQr: async (file) => {
        checkedQrFiles.push(file);
        return file === qrPng;
      },
    },
  });

  assert.deepEqual(checkedQrFiles, [qrPng]);
  const qrHint = hints.find((h) => h.id === 'qr-image');
  assert.ok(qrHint);
  assert.equal(qrHint.count, 1);
  assert.equal(qrHint.targetPath, '/qr/qr-reader');
  assert.deepEqual(qrHint.matchedFiles, [qrPng]);
});
