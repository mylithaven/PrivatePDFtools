import assert from 'node:assert/strict';
import test from 'node:test';
import { loadJSZip } from '../services/zipService';
import {
  MAX_ZIP_SNIFF_BYTES,
  detectFileKind,
  groupFilesByKind,
  type FileKind,
} from './fileKinds';

function makeFile(
  bytes: Uint8Array | string,
  name: string,
  type = ''
): File {
  const payload = typeof bytes === 'string' ? new TextEncoder().encode(bytes) : bytes;
  const copy = new Uint8Array(payload.byteLength);
  copy.set(payload);
  return new File([copy], name, { type });
}

function asciiBytes(text: string): Uint8Array {
  return new TextEncoder().encode(text);
}

async function buildArchiveBytes(entries: Record<string, string>): Promise<Uint8Array> {
  const JSZip = await loadJSZip();
  const zip = new JSZip();
  for (const [path, content] of Object.entries(entries)) {
    zip.file(path, content);
  }
  return zip.generateAsync({ type: 'uint8array' });
}

test('detectFileKind identifies PDF and every image subtype from tiny byte arrays', async () => {
  const pdf = await detectFileKind(makeFile(asciiBytes('%PDF-1.7\n'), 'doc.pdf', 'application/pdf'));
  assert.equal(pdf.kind, 'pdf');
  assert.equal(pdf.detectedBy, 'magic');
  assert.equal(pdf.extensionMatchesKind, true);

  const png = await detectFileKind(
    makeFile(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0]), 'pic.png')
  );
  assert.deepEqual({ kind: png.kind, subtype: png.subtype }, { kind: 'image', subtype: 'png' });

  const jpg = await detectFile(new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0]), 'pic.jpeg');
  assert.deepEqual({ kind: jpg.kind, subtype: jpg.subtype, match: jpg.extensionMatchesKind }, {
    kind: 'image',
    subtype: 'jpg',
    match: true,
  });

  const webp = await detectFileKind(
    makeFile(
      new Uint8Array([0x52, 0x49, 0x46, 0x46, 0x20, 0, 0, 0, 0x57, 0x45, 0x42, 0x50, 0x56, 0x50, 0x38, 0x20]),
      'pic.webp'
    )
  );
  assert.deepEqual({ kind: webp.kind, subtype: webp.subtype }, { kind: 'image', subtype: 'webp' });

  const gif = await detectFileKind(makeFile(asciiBytes('GIF89a\x01\x00\x01\x00'), 'anim.gif'));
  assert.deepEqual({ kind: gif.kind, subtype: gif.subtype }, { kind: 'image', subtype: 'gif' });

  const bmp = await detectFileKind(
    makeFile(new Uint8Array([0x42, 0x4d, 0x10, 0, 0, 0, 0, 0, 0, 0, 0x36, 0, 0, 0]), 'bitmap.bmp')
  );
  assert.deepEqual({ kind: bmp.kind, subtype: bmp.subtype }, { kind: 'image', subtype: 'bmp' });

  const avif = await detectFileKind(
    makeFile(
      new Uint8Array([0, 0, 0, 0x1c, 0x66, 0x74, 0x79, 0x70, 0x61, 0x76, 0x69, 0x66, 0, 0, 0, 0]),
      'photo.avif'
    )
  );
  assert.deepEqual({ kind: avif.kind, subtype: avif.subtype }, { kind: 'image', subtype: 'avif' });

  const heic = await detectFileKind(
    makeFile(
      new Uint8Array([0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70, 0x68, 0x65, 0x69, 0x63, 0, 0, 0, 0]),
      'iphone.heic'
    )
  );
  assert.deepEqual({ kind: heic.kind, subtype: heic.subtype }, { kind: 'image', subtype: 'heic' });

  const heif = await detectFileKind(
    makeFile(
      new Uint8Array([0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70, 0x6d, 0x69, 0x66, 0x31, 0, 0, 0, 0]),
      'burst.heif'
    )
  );
  assert.deepEqual({ kind: heif.kind, subtype: heif.subtype }, { kind: 'image', subtype: 'heif' });

  const svg = await detectFileKind(makeFile('<svg xmlns="http://w3.org"/>', 'icon.svg'));
  assert.deepEqual({ kind: svg.kind, subtype: svg.subtype }, { kind: 'image', subtype: 'svg' });
});

async function detectFile(bytes: Uint8Array, name: string, type = '') {
  return detectFileKind(makeFile(bytes, name, type));
}

test('detectFileKind tells ZIP, DOCX, XLSX, and PPTX apart by extension and JSZip entries', async () => {
  // Tiny 4-byte ZIP magic differentiated by extension
  const zipHeader = new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0x14, 0, 0, 0]);
  assert.equal((await detectFile(zipHeader, 'files.zip')).kind, 'zip');
  assert.equal((await detectFile(zipHeader, 'letter.docx')).kind, 'docx');
  assert.equal((await detectFile(zipHeader, 'sheet.xlsx')).kind, 'xlsx');
  assert.equal((await detectFile(zipHeader, 'deck.pptx')).kind, 'pptx');

  // Extensionless / renamed archives disambiguated via JSZip entry inspection
  const realDocx = await buildArchiveBytes({
    '[Content_Types].xml': '<Types/>',
    'word/document.xml': '<w:document/>',
  });
  const docxNoExt = await detectFile(realDocx, 'upload-without-ext', 'application/octet-stream');
  assert.equal(docxNoExt.kind, 'docx');
  assert.equal(docxNoExt.detectedBy, 'zip-entries');

  const realXlsx = await buildArchiveBytes({
    '[Content_Types].xml': '<Types/>',
    'xl/workbook.xml': '<workbook/>',
  });
  const xlsxWrongExt = await detectFile(realXlsx, 'sheet.bin');
  assert.equal(xlsxWrongExt.kind, 'xlsx');
  assert.equal(xlsxWrongExt.detectedBy, 'zip-entries');

  const realPptx = await buildArchiveBytes({
    '[Content_Types].xml': '<Types/>',
    'ppt/presentation.xml': '<p:presentation/>',
  });
  const pptxWrongExt = await detectFile(realPptx, 'slides.dat');
  assert.equal(pptxWrongExt.kind, 'pptx');
  assert.equal(pptxWrongExt.detectedBy, 'zip-entries');

  const plainZip = await buildArchiveBytes({ 'notes.txt': 'hello' });
  const plainZipNoExt = await detectFile(plainZip, 'archive');
  assert.equal(plainZipNoExt.kind, 'zip');
  assert.equal(plainZipNoExt.detectedBy, 'zip-entries');
});

test('detectFileKind identifies text subtypes, audio, video, and unknown bytes', async () => {
  const txt = await detectFileKind(makeFile('hello world', 'notes.txt', 'text/plain'));
  const md = await detectFileKind(makeFile('# Title\n', 'readme.md'));
  const html = await detectFileKind(makeFile('<!DOCTYPE html><html>', 'page.html'));
  const json = await detectFileKind(makeFile('{"ok":true}', 'data.json', 'application/json'));
  const csv = await detectFileKind(makeFile('a,b\n1,2\n', 'table.csv'));
  const eml = await detectFileKind(makeFile('From: a@example.com\n', 'mail.eml'));
  const xml = await detectFileKind(makeFile('<?xml version="1.0"?><a/>', 'feed.xml'));

  assert.deepEqual(
    [txt, md, html, json, csv, eml, xml].map((r) => `${r.kind}:${r.subtype}`),
    ['text:txt', 'text:md', 'text:html', 'text:json', 'text:csv', 'text:eml', 'text:xml']
  );

  const mp3 = await detectFile(asciiBytes('ID3\x04\x00\x00\x00'), 'track.mp3', 'audio/mpeg');
  const wav = await detectFile(
    new Uint8Array([0x52, 0x49, 0x46, 0x46, 0x24, 0, 0, 0, 0x57, 0x41, 0x56, 0x45]),
    'sound.wav'
  );
  assert.equal(mp3.kind, 'audio');
  assert.equal(wav.kind, 'audio');

  const mp4 = await detectFile(
    new Uint8Array([0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d]),
    'clip.mp4'
  );
  const webm = await detectFile(new Uint8Array([0x1a, 0x45, 0xdf, 0xa3, 0x9f]), 'clip.webm');
  assert.equal(mp4.kind, 'video');
  assert.equal(webm.kind, 'video');

  const unknown = await detectFile(new Uint8Array([0x00, 0xde, 0xad, 0xbe, 0xef]), 'mystery.bin');
  assert.equal(unknown.kind, 'unknown');
  assert.equal(unknown.detectedBy, 'unknown');
});

test('detectFileKind detects wrong extension (e.g. a PNG named .pdf) by magic bytes', async () => {
  const pngAsPdf = await detectFileKind(
    makeFile(
      new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13]),
      'fake.pdf',
      'application/pdf'
    )
  );

  assert.equal(pngAsPdf.kind, 'image');
  assert.equal(pngAsPdf.subtype, 'png');
  assert.equal(pngAsPdf.extension, 'pdf');
  assert.equal(pngAsPdf.detectedBy, 'magic');
  assert.equal(pngAsPdf.extensionMatchesKind, false);
});

test('detectFileKind detects Private Toolkit PTLOCK01 encrypted files by magic bytes', async () => {
  const ptlockBytes = new Uint8Array([
    0x50, 0x54, 0x4c, 0x4f, 0x43, 0x4b, 0x30, 0x31, 0x00, 0x09, 0x27, 0xc0, 1, 2, 3, 4,
  ]);
  const locked = await detectFile(ptlockBytes, 'secret.pdf.locked');
  assert.equal(locked.kind, 'unknown');
  assert.equal(locked.subtype, 'ptlock');
  assert.equal(locked.detectedBy, 'magic');
  assert.equal(locked.extensionMatchesKind, true);

  const lockedNoExt = await detectFile(ptlockBytes, 'secret');
  assert.equal(lockedNoExt.kind, 'unknown');
  assert.equal(lockedNoExt.subtype, 'ptlock');
  assert.equal(lockedNoExt.extensionMatchesKind, true);

  const renamed = await detectFile(ptlockBytes, 'secret.pdf');
  assert.equal(renamed.kind, 'unknown');
  assert.equal(renamed.subtype, 'ptlock');
  assert.equal(renamed.extensionMatchesKind, false);

  const fakeLocked = await detectFile(new Uint8Array([0x00, 0xde, 0xad, 0xbe]), 'random.locked');
  assert.equal(fakeLocked.kind, 'unknown');
  assert.equal(fakeLocked.subtype, undefined);
});

test('groupFilesByKind aggregates counts and total sizes accurately across kinds', async () => {
  const files = [
    makeFile(asciiBytes('%PDF-1.5\n123456'), 'a.pdf', 'application/pdf'), // 15 bytes
    makeFile(asciiBytes('%PDF-1.7\n'), 'b.pdf', 'application/pdf'), // 9 bytes
    makeFile(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), 'fake.pdf'), // 8 bytes (image!)
    makeFile('hello', 'note.txt', 'text/plain'), // 5 bytes
    makeFile(new Uint8Array([0x00, 0xff, 0x01]), 'blob.bin'), // 3 bytes
  ];

  const grouped = await groupFilesByKind(files);
  assert.equal(grouped.totalCount, 5);
  assert.equal(grouped.totalBytes, 15 + 9 + 8 + 5 + 3);

  assert.equal(grouped.byKind.pdf.count, 2);
  assert.equal(grouped.byKind.pdf.totalBytes, 24);
  assert.equal(grouped.byKind.image.count, 1);
  assert.equal(grouped.byKind.image.totalBytes, 8);
  assert.equal(grouped.byKind.text.count, 1);
  assert.equal(grouped.byKind.text.totalBytes, 5);
  assert.equal(grouped.byKind.unknown.count, 1);
  assert.equal(grouped.byKind.unknown.totalBytes, 3);

  const nonEmptyKinds: FileKind[] = grouped.groups.map((g) => g.kind);
  assert.deepEqual(nonEmptyKinds, ['pdf', 'image', 'text', 'unknown']);
});

function makeVirtualOversizedZipBlob(
  archiveBytes: Uint8Array,
  virtualSize: number,
  name: string,
  type = 'application/octet-stream'
): Blob {
  // Shift EOCD central directory offset so the tail slice maps cleanly to virtualSize
  const tailCopy = archiveBytes.slice();
  const tailOffset = virtualSize - tailCopy.byteLength;
  const view = new DataView(tailCopy.buffer, tailCopy.byteOffset, tailCopy.byteLength);
  for (let i = tailCopy.byteLength - 22; i >= 0; i -= 1) {
    if (view.getUint32(i, true) === 0x06054b50) {
      const origCdOffset = view.getUint32(i + 16, true);
      view.setUint32(i + 16, tailOffset + origCdOffset, true);
      break;
    }
  }

  const fakeBlob = {
    name,
    type,
    size: virtualSize,
    arrayBuffer: async () => {
      throw new Error('Full file.arrayBuffer() must not be called for >50 MB ZIP detection');
    },
    slice: (start = 0, end = virtualSize) => {
      const clampedStart = Math.max(0, start);
      const clampedEnd = Math.min(virtualSize, end);
      const len = Math.max(0, clampedEnd - clampedStart);
      const out = new Uint8Array(len);
      // Serve header magic bytes from offset 0..16
      if (clampedStart < 16) {
        const copyLen = Math.min(16, clampedEnd) - clampedStart;
        out.set(archiveBytes.subarray(clampedStart, clampedStart + copyLen), 0);
      }
      // Serve shifted tail bytes from virtualSize - tailCopy.byteLength..virtualSize
      const overlapStart = Math.max(clampedStart, tailOffset);
      const overlapEnd = Math.min(clampedEnd, virtualSize);
      if (overlapEnd > overlapStart) {
        out.set(
          tailCopy.subarray(overlapStart - tailOffset, overlapEnd - tailOffset),
          overlapStart - clampedStart
        );
      }
      return new Blob([out]);
    },
  };

  return fakeBlob as unknown as Blob;
}

test('detectFileKind sniffs >50 MB unknown-extension ZIP via tail slice without calling arrayBuffer()', async () => {
  const virtualSize = MAX_ZIP_SNIFF_BYTES + 1024;
  const docxBytes = await buildArchiveBytes({
    '[Content_Types].xml': '<Types/>',
    'word/document.xml': '<w:document/>',
  });
  const bigDocx = makeVirtualOversizedZipBlob(docxBytes, virtualSize, 'renamed-large.bin');
  const docxResult = await detectFileKind(bigDocx);
  assert.equal(docxResult.kind, 'docx');
  assert.equal(docxResult.detectedBy, 'zip-entries');
  assert.equal(docxResult.extensionMatchesKind, false);

  const xlsxBytes = await buildArchiveBytes({
    '[Content_Types].xml': '<Types/>',
    'xl/workbook.xml': '<workbook/>',
  });
  const bigXlsx = makeVirtualOversizedZipBlob(xlsxBytes, virtualSize, 'export.dat');
  const xlsxResult = await detectFileKind(bigXlsx);
  assert.equal(xlsxResult.kind, 'xlsx');
  assert.equal(xlsxResult.detectedBy, 'zip-entries');

  const plainZipBytes = await buildArchiveBytes({ 'readme.txt': 'hello' });
  const bigZip = makeVirtualOversizedZipBlob(plainZipBytes, virtualSize, 'bundle');
  const zipResult = await detectFileKind(bigZip);
  assert.equal(zipResult.kind, 'zip');
  assert.equal(zipResult.detectedBy, 'zip-entries');
});

test('detectFileKind falls back to MIME or zip on >50 MB ZIP without valid EOCD and never calls arrayBuffer()', async () => {
  const virtualSize = MAX_ZIP_SNIFF_BYTES + 4096;
  const noEocd = new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0x14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);

  const fallbackZip = makeVirtualOversizedZipBlob(noEocd, virtualSize, 'broken.bin');
  const zipResult = await detectFileKind(fallbackZip);
  assert.equal(zipResult.kind, 'zip');
  assert.equal(zipResult.detectedBy, 'magic');

  const fallbackMime = makeVirtualOversizedZipBlob(
    noEocd,
    virtualSize,
    'deck.bin',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation'
  );
  const pptxResult = await detectFileKind(fallbackMime);
  assert.equal(pptxResult.kind, 'pptx');
  assert.equal(pptxResult.detectedBy, 'mime');
});
