import assert from 'node:assert/strict';
import test from 'node:test';
import { createZipBlob } from '../services/zipService';
import { isZipEncryptedFromFile } from './zipTailSniff';

function makeLocalEncryptedZipBytes(): Uint8Array {
  const bytes = new Uint8Array(64);
  const view = new DataView(bytes.buffer);
  view.setUint32(0, 0x04034b50, true); // local header
  view.setUint16(6, 0x0001, true); // bit 0 encrypted (ZipCrypto)
  view.setUint16(8, 8, true);
  return bytes;
}

function makeVirtualCentralDirAesZip(totalBytes: number): Blob {
  // Valid minimal EOCD at the end pointing to a 46-byte Central Directory entry with WinZip AES (method 99)
  const cdSize = 46;
  const cdOffset = totalBytes - 22 - cdSize;
  const tail = new Uint8Array(cdSize + 22);
  const view = new DataView(tail.buffer);

  // Central directory entry at offset 0 of tail
  view.setUint32(0, 0x02014b50, true);
  view.setUint16(8, 0x0000, true);
  view.setUint16(10, 99, true); // WinZip AES method 99

  // EOCD at offset cdSize
  view.setUint32(cdSize, 0x06054b50, true);
  view.setUint32(cdSize + 12, cdSize, true);
  view.setUint32(cdSize + 16, cdOffset, true);

  let fullArrayBufferCalled = false;
  return {
    size: totalBytes,
    slice(start = 0, end = totalBytes) {
      const clampedStart = Math.max(0, Math.min(totalBytes, start));
      const clampedEnd = Math.max(clampedStart, Math.min(totalBytes, end));
      const out = new Uint8Array(clampedEnd - clampedStart);
      const tailStart = totalBytes - tail.length;
      if (clampedEnd > tailStart) {
        const overlapStart = Math.max(clampedStart, tailStart);
        const srcStart = overlapStart - tailStart;
        const srcEnd = clampedEnd - tailStart;
        out.set(tail.subarray(srcStart, srcEnd), overlapStart - clampedStart);
      }
      return new Blob([out.buffer]);
    },
    async arrayBuffer() {
      fullArrayBufferCalled = true;
      throw new Error(`full arrayBuffer should not be read (${String(fullArrayBufferCalled)})`);
    },
  } as unknown as Blob;
}

test('isZipEncryptedFromFile detects unencrypted vs ZipCrypto and AES encrypted ZIPs without full read', async () => {
  const plainZip = await createZipBlob([
    { name: 'hello.txt', blob: new Blob(['hello world']) },
  ]);
  assert.equal(await isZipEncryptedFromFile(plainZip), false);

  const localEncrypted = new Blob([makeLocalEncryptedZipBytes().slice().buffer]);
  assert.equal(await isZipEncryptedFromFile(localEncrypted), true);

  const hugeVirtualAesZip = makeVirtualCentralDirAesZip(10 * 1024 * 1024);
  assert.equal(await isZipEncryptedFromFile(hugeVirtualAesZip), true);
});
