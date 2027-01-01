import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MAX_IMAGE_DIMENSION_HEADER_BYTES,
  parseImageDimensionsFromBytes,
  readImageDimensions,
} from './imageDimensions';

function makePngHeader(width: number, height: number): Uint8Array {
  const bytes = new Uint8Array(24);
  bytes.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 0);
  const view = new DataView(bytes.buffer);
  view.setUint32(8, 13, false);
  bytes.set([0x49, 0x48, 0x44, 0x52], 12); // IHDR
  view.setUint32(16, width, false);
  view.setUint32(20, height, false);
  return bytes;
}

function makeJpegHeader(width: number, height: number, sofMarker = 0xc0): Uint8Array {
  // SOI(2) + APP1(2 + 12) + SOFn(2 + 11)
  const bytes = new Uint8Array(2 + 2 + 12 + 2 + 11);
  const view = new DataView(bytes.buffer);
  let pos = 0;
  bytes[pos++] = 0xff;
  bytes[pos++] = 0xd8;
  // APP1 segment
  bytes[pos++] = 0xff;
  bytes[pos++] = 0xe1;
  view.setUint16(pos, 12, false);
  pos += 12;
  // SOF0 / SOF2 segment
  bytes[pos++] = 0xff;
  bytes[pos++] = sofMarker;
  view.setUint16(pos, 11, false);
  bytes[pos + 2] = 8; // precision
  view.setUint16(pos + 3, height, false);
  view.setUint16(pos + 5, width, false);
  return bytes;
}

function makeGifHeader(width: number, height: number): Uint8Array {
  const bytes = new Uint8Array(10);
  bytes.set([0x47, 0x49, 0x46, 0x38, 0x39, 0x61], 0); // GIF89a
  const view = new DataView(bytes.buffer);
  view.setUint16(6, width, true);
  view.setUint16(8, height, true);
  return bytes;
}

function makeBmpHeader(width: number, height: number, dibSize = 40): Uint8Array {
  const bytes = new Uint8Array(26);
  bytes[0] = 0x42;
  bytes[1] = 0x4d;
  const view = new DataView(bytes.buffer);
  view.setUint32(14, dibSize, true);
  if (dibSize === 12) {
    view.setUint16(18, width, true);
    view.setUint16(20, height, true);
  } else {
    view.setInt32(18, width, true);
    view.setInt32(22, height, true);
  }
  return bytes;
}

function makeWebpVp8x(width: number, height: number): Uint8Array {
  const bytes = new Uint8Array(30);
  bytes.set([0x52, 0x49, 0x46, 0x46], 0); // RIFF
  bytes.set([0x57, 0x45, 0x42, 0x50], 8); // WEBP
  bytes.set([0x56, 0x50, 0x38, 0x58], 12); // VP8X
  const w = width - 1;
  const h = height - 1;
  bytes[24] = w & 0xff;
  bytes[25] = (w >> 8) & 0xff;
  bytes[26] = (w >> 16) & 0xff;
  bytes[27] = h & 0xff;
  bytes[28] = (h >> 8) & 0xff;
  bytes[29] = (h >> 16) & 0xff;
  return bytes;
}

function makeWebpVp8Lossy(width: number, height: number): Uint8Array {
  const bytes = new Uint8Array(30);
  bytes.set([0x52, 0x49, 0x46, 0x46], 0);
  bytes.set([0x57, 0x45, 0x42, 0x50], 8);
  bytes.set([0x56, 0x50, 0x38, 0x20], 12); // VP8
  bytes[23] = 0x9d;
  bytes[24] = 0x01;
  bytes[25] = 0x2a;
  const view = new DataView(bytes.buffer);
  view.setUint16(26, width & 0x3fff, true);
  view.setUint16(28, height & 0x3fff, true);
  return bytes;
}

function makeWebpVp8Lossless(width: number, height: number): Uint8Array {
  const bytes = new Uint8Array(30);
  bytes.set([0x52, 0x49, 0x46, 0x46], 0);
  bytes.set([0x57, 0x45, 0x42, 0x50], 8);
  bytes.set([0x56, 0x50, 0x38, 0x4c], 12); // VP8L
  bytes[20] = 0x2f;
  const packed = ((height - 1) << 14) | (width - 1);
  new DataView(bytes.buffer).setUint32(21, packed, true);
  return bytes;
}

test('parseImageDimensionsFromBytes reads PNG, JPEG SOF0/SOF2, WebP variants, GIF, and BMP headers', () => {
  assert.deepEqual(parseImageDimensionsFromBytes(makePngHeader(1080, 2600)), {
    width: 1080,
    height: 2600,
  });
  assert.deepEqual(parseImageDimensionsFromBytes(makeJpegHeader(4032, 3024, 0xc0)), {
    width: 4032,
    height: 3024,
  });
  assert.deepEqual(parseImageDimensionsFromBytes(makeJpegHeader(1920, 1080, 0xc2)), {
    width: 1920,
    height: 1080,
  });
  assert.deepEqual(parseImageDimensionsFromBytes(makeWebpVp8x(512, 512)), {
    width: 512,
    height: 512,
  });
  assert.deepEqual(parseImageDimensionsFromBytes(makeWebpVp8Lossy(1280, 720)), {
    width: 1280,
    height: 720,
  });
  assert.deepEqual(parseImageDimensionsFromBytes(makeWebpVp8Lossless(256, 256)), {
    width: 256,
    height: 256,
  });
  assert.deepEqual(parseImageDimensionsFromBytes(makeGifHeader(320, 240)), {
    width: 320,
    height: 240,
  });
  assert.deepEqual(parseImageDimensionsFromBytes(makeBmpHeader(800, -600, 40)), {
    width: 800,
    height: 600,
  });
  assert.deepEqual(parseImageDimensionsFromBytes(makeBmpHeader(64, 64, 12)), {
    width: 64,
    height: 64,
  });
});

test('parseImageDimensionsFromBytes returns null for invalid or truncated bytes', () => {
  assert.equal(parseImageDimensionsFromBytes(new Uint8Array(0)), null);
  assert.equal(parseImageDimensionsFromBytes(new Uint8Array([0x89, 0x50, 0x4e, 0x47])), null);
  assert.equal(parseImageDimensionsFromBytes(makePngHeader(0, 100)), null);
  assert.equal(parseImageDimensionsFromBytes(new Uint8Array([1, 2, 3, 4, 5, 6])), null);
});

test('readImageDimensions slices only bounded header bytes even on >50 MB blobs', async () => {
  const pngHeader = makePngHeader(5000, 3500);
  const slicedSizes: number[] = [];
  let fullBufferCalled = false;

  const virtualHugeBlob = {
    size: 80 * 1024 * 1024,
    slice(start = 0, end = pngHeader.byteLength) {
      slicedSizes.push(end - start);
      return new Blob([pngHeader.slice().buffer]);
    },
    async arrayBuffer() {
      fullBufferCalled = true;
      return pngHeader.slice().buffer;
    },
  } as unknown as Blob;

  const dims = await readImageDimensions(virtualHugeBlob);
  assert.deepEqual(dims, { width: 5000, height: 3500 });
  assert.equal(fullBufferCalled, false);
  assert.equal(slicedSizes.length, 1);
  assert.ok(slicedSizes[0] <= MAX_IMAGE_DIMENSION_HEADER_BYTES);
});
