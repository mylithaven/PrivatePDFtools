import assert from 'node:assert/strict';
import test from 'node:test';
import { en } from '../../i18n/en';
import type { TranslationKey } from '../../i18n';
import { groupFilesByKind } from '../../lib/fileKinds';
import { FILE_SIZE_WARNING_BYTES, TOTAL_SIZE_WARNING_BYTES } from '../../lib/limits';
import {
  MAX_SMART_DROP_FILES,
  applyFileCountCap,
  formatKindSummary,
  formatSmartDropSizeWarning,
  hasDraggedFiles,
  isTextInputFocused,
  readClipboardFiles,
  readDroppedDataTransferFiles,
  type WebkitDirectoryEntryLike,
  type WebkitEntryLike,
  type WebkitFileEntryLike,
} from './smartDropUtils';

const tEn = (key: TranslationKey) => en[key];

function makeBinaryFile(bytes: number[], name: string, type = ''): File {
  return new File([new Uint8Array(bytes)], name, { type });
}

function makeSizedFile(name: string, sizeBytes: number, type = 'application/pdf'): File {
  const file = new File(['x'], name, { type });
  Object.defineProperty(file, 'size', { value: sizeBytes });
  return file;
}

test('applyFileCountCap limits total files to 100 and reports skipped count', () => {
  const batch = Array.from({ length: 105 }, (_, i) =>
    makeBinaryFile([0x25, 0x50, 0x44, 0x46], `doc-${i}.pdf`, 'application/pdf')
  );

  const first = applyFileCountCap([], batch, MAX_SMART_DROP_FILES);
  assert.equal(first.nextFiles.length, 100);
  assert.equal(first.skippedCount, 5);

  const existing = first.nextFiles.slice(0, 95);
  const more = Array.from({ length: 12 }, (_, i) =>
    makeBinaryFile([0x89, 0x50, 0x4e, 0x47], `img-${i}.png`, 'image/png')
  );
  const second = applyFileCountCap(existing, more, MAX_SMART_DROP_FILES);
  assert.equal(second.nextFiles.length, 100);
  assert.equal(second.skippedCount, 7);
});

test('readDroppedDataTransferFiles walks nested directories and paginated readEntries batches', async () => {
  const pdfFile = makeBinaryFile([0x25, 0x50, 0x44, 0x46], 'scan.pdf', 'application/pdf');
  const pngFile = makeBinaryFile([0x89, 0x50, 0x4e, 0x47], 'photo.png', 'image/png');
  const txtFile = makeBinaryFile([0x48, 0x69], 'notes.txt', 'text/plain');

  const fileEntry = (file: File): WebkitFileEntryLike => ({
    isFile: true,
    isDirectory: false,
    name: file.name,
    file: (onSuccess) => onSuccess(file),
  });

  const subFolder: WebkitDirectoryEntryLike = {
    isFile: false,
    isDirectory: true,
    name: 'nested',
    createReader: () => {
      let called = false;
      return {
        readEntries: (onSuccess) => {
          if (!called) {
            called = true;
            onSuccess([fileEntry(pngFile)]);
          } else {
            onSuccess([]);
          }
        },
      };
    },
  };

  const rootFolder: WebkitDirectoryEntryLike = {
    isFile: false,
    isDirectory: true,
    name: 'docs',
    createReader: () => {
      const batches: WebkitEntryLike[][] = [[fileEntry(pdfFile)], [subFolder], []];
      let idx = 0;
      return {
        readEntries: (onSuccess) => {
          onSuccess(batches[idx++] ?? []);
        },
      };
    },
  };

  const files = await readDroppedDataTransferFiles({
    items: [
      { kind: 'file', webkitGetAsEntry: () => rootFolder },
      { kind: 'file', webkitGetAsEntry: () => fileEntry(txtFile) },
    ],
    files: [],
  });

  assert.deepEqual(
    files.map((f) => f.name),
    ['scan.pdf', 'photo.png', 'notes.txt']
  );
});

test('readDroppedDataTransferFiles falls back to files when webkitGetAsEntry is missing', async () => {
  const f = makeBinaryFile([0x25, 0x50, 0x44, 0x46], 'fallback.pdf', 'application/pdf');
  const result = await readDroppedDataTransferFiles({
    items: [{ kind: 'file' }],
    files: [f],
  });
  assert.deepEqual(result, [f]);
});

test('readClipboardFiles reads pasted files from files or items without duplicating', () => {
  const pasted = makeBinaryFile([0x89, 0x50, 0x4e, 0x47], 'screenshot.png', 'image/png');

  assert.deepEqual(
    readClipboardFiles({
      files: [pasted],
      items: [{ kind: 'file', getAsFile: () => pasted }],
    }),
    [pasted]
  );

  assert.deepEqual(
    readClipboardFiles({
      files: [],
      items: [
        { kind: 'string' },
        { kind: 'file', getAsFile: () => pasted },
      ],
    }),
    [pasted]
  );
});

test('hasDraggedFiles and isTextInputFocused detect file drags and editable targets accurately', () => {
  assert.equal(hasDraggedFiles({ types: ['text/plain'] }), false);
  assert.equal(hasDraggedFiles({ types: ['text/uri-list', 'Files'] }), true);
  assert.equal(hasDraggedFiles({ types: [], items: [{ kind: 'file' }] }), true);

  assert.equal(
    isTextInputFocused({ tagName: 'INPUT', getAttribute: () => 'text' }),
    true
  );
  assert.equal(isTextInputFocused({ tagName: 'TEXTAREA' }), true);
  assert.equal(isTextInputFocused({ tagName: 'DIV', isContentEditable: true }), true);
  assert.equal(
    isTextInputFocused({ tagName: 'INPUT', getAttribute: () => 'file' }),
    false
  );
  assert.equal(isTextInputFocused({ tagName: 'BODY' }), false);
});

test('formatKindSummary produces localized one-line summaries such as "3 PDFs, 2 images"', async () => {
  const pdfMagic = [0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x37];
  const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  const files = [
    makeBinaryFile(pdfMagic, 'a.pdf', 'application/pdf'),
    makeBinaryFile(pdfMagic, 'b.pdf', 'application/pdf'),
    makeBinaryFile(pdfMagic, 'c.pdf', 'application/pdf'),
    makeBinaryFile(pngMagic, 'd.png', 'image/png'),
    makeBinaryFile(pngMagic, 'e.png', 'image/png'),
  ];

  const grouped = await groupFilesByKind(files);
  assert.equal(formatKindSummary(grouped, tEn), '3 PDFs, 2 images');
});

test('formatSmartDropSizeWarning uses limits.ts thresholds for large files and totals', () => {
  const small = makeSizedFile('small.pdf', 1024);
  assert.equal(formatSmartDropSizeWarning([small], tEn), null);

  const overSingle = makeSizedFile('huge.pdf', FILE_SIZE_WARNING_BYTES + 1024);
  const singleRes = formatSmartDropSizeWarning([overSingle], tEn);
  assert.ok(singleRes);
  assert.equal(singleRes.warning.oversizedFiles.length, 1);
  assert.equal(singleRes.warning.exceedsTotal, false);
  assert.match(singleRes.message, /huge\.pdf/);
  assert.match(singleRes.message, /over 50 MB/);

  const batch = Array.from({ length: 6 }, (_, i) =>
    makeSizedFile(`part-${i}.pdf`, Math.ceil(TOTAL_SIZE_WARNING_BYTES / 5))
  );
  const totalRes = formatSmartDropSizeWarning(batch, tEn);
  assert.ok(totalRes);
  assert.equal(totalRes.warning.exceedsTotal, true);
  assert.match(totalRes.message, /over 200 MB/);
});
