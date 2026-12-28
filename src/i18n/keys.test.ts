import assert from 'node:assert/strict';
import test from 'node:test';
import { en } from './en';
import { enCommon } from './dicts/en/common';
import { enConvert } from './dicts/en/convert';
import { enDevCsvJwtIdTime } from './dicts/en/devCsvJwtIdTime';
import { enDevDiffAndBase64 } from './dicts/en/devDiffAndBase64';
import { enDeveloper } from './dicts/en/developer';
import { enImage } from './dicts/en/image';
import { enImageCardsAndSheets } from './dicts/en/imageCardsAndSheets';
import { enImageEdit } from './dicts/en/imageEdit';
import { enImageWatermarkAndSplit } from './dicts/en/imageWatermarkAndSplit';
import { enOcrAndBg } from './dicts/en/ocrAndBg';
import { enPages } from './dicts/en/pages';
import { enPdf } from './dicts/en/pdf';
import { enPdfCompareAndBookmarks } from './dicts/en/pdfCompareAndBookmarks';
import { enPdfCropAndText } from './dicts/en/pdfCropAndText';
import { enPdfOrganize } from './dicts/en/pdfOrganize';
import { enPdfPagesMore } from './dicts/en/pdfPagesMore';
import { enPdfRedactAndEditor } from './dicts/en/pdfRedactAndEditor';
import { enPdfSecuritySign } from './dicts/en/pdfSecuritySign';
import { enPrivate } from './dicts/en/private';
import { enPrivateLockAndEmail } from './dicts/en/privateLockAndEmail';
import { enQr } from './dicts/en/qr';
import { enQuickActions } from './dicts/en/quickActions';
import { enSmartDrop } from './dicts/en/smartDrop';
import { enUtilities } from './dicts/en/utilities';
import { enZipEditor } from './dicts/en/zipEditor';
import { hi } from './hi';
import { hiCommon } from './dicts/hi/common';
import { hiConvert } from './dicts/hi/convert';
import { hiDevCsvJwtIdTime } from './dicts/hi/devCsvJwtIdTime';
import { hiDevDiffAndBase64 } from './dicts/hi/devDiffAndBase64';
import { hiDeveloper } from './dicts/hi/developer';
import { hiImage } from './dicts/hi/image';
import { hiImageCardsAndSheets } from './dicts/hi/imageCardsAndSheets';
import { hiImageEdit } from './dicts/hi/imageEdit';
import { hiImageWatermarkAndSplit } from './dicts/hi/imageWatermarkAndSplit';
import { hiOcrAndBg } from './dicts/hi/ocrAndBg';
import { hiPages } from './dicts/hi/pages';
import { hiPdf } from './dicts/hi/pdf';
import { hiPdfCompareAndBookmarks } from './dicts/hi/pdfCompareAndBookmarks';
import { hiPdfCropAndText } from './dicts/hi/pdfCropAndText';
import { hiPdfOrganize } from './dicts/hi/pdfOrganize';
import { hiPdfPagesMore } from './dicts/hi/pdfPagesMore';
import { hiPdfRedactAndEditor } from './dicts/hi/pdfRedactAndEditor';
import { hiPdfSecuritySign } from './dicts/hi/pdfSecuritySign';
import { hiPrivate } from './dicts/hi/private';
import { hiPrivateLockAndEmail } from './dicts/hi/privateLockAndEmail';
import { hiQr } from './dicts/hi/qr';
import { hiQuickActions } from './dicts/hi/quickActions';
import { hiSmartDrop } from './dicts/hi/smartDrop';
import { hiUtilities } from './dicts/hi/utilities';
import { hiZipEditor } from './dicts/hi/zipEditor';
import { mr } from './mr';
import { mrCommon } from './dicts/mr/common';
import { mrConvert } from './dicts/mr/convert';
import { mrDevCsvJwtIdTime } from './dicts/mr/devCsvJwtIdTime';
import { mrDevDiffAndBase64 } from './dicts/mr/devDiffAndBase64';
import { mrDeveloper } from './dicts/mr/developer';
import { mrImage } from './dicts/mr/image';
import { mrImageCardsAndSheets } from './dicts/mr/imageCardsAndSheets';
import { mrImageEdit } from './dicts/mr/imageEdit';
import { mrImageWatermarkAndSplit } from './dicts/mr/imageWatermarkAndSplit';
import { mrOcrAndBg } from './dicts/mr/ocrAndBg';
import { mrPages } from './dicts/mr/pages';
import { mrPdf } from './dicts/mr/pdf';
import { mrPdfCompareAndBookmarks } from './dicts/mr/pdfCompareAndBookmarks';
import { mrPdfCropAndText } from './dicts/mr/pdfCropAndText';
import { mrPdfOrganize } from './dicts/mr/pdfOrganize';
import { mrPdfPagesMore } from './dicts/mr/pdfPagesMore';
import { mrPdfRedactAndEditor } from './dicts/mr/pdfRedactAndEditor';
import { mrPdfSecuritySign } from './dicts/mr/pdfSecuritySign';
import { mrPrivate } from './dicts/mr/private';
import { mrPrivateLockAndEmail } from './dicts/mr/privateLockAndEmail';
import { mrQr } from './dicts/mr/qr';
import { mrQuickActions } from './dicts/mr/quickActions';
import { mrSmartDrop } from './dicts/mr/smartDrop';
import { mrUtilities } from './dicts/mr/utilities';
import { mrZipEditor } from './dicts/mr/zipEditor';

function diffKeys(expected: readonly string[], actual: readonly string[]) {
  const expectedSet = new Set(expected);
  const actualSet = new Set(actual);
  const missing = expected.filter((key) => !actualSet.has(key));
  const extra = actual.filter((key) => !expectedSet.has(key));
  return { missing, extra };
}

function findDuplicateKeys(slices: ReadonlyArray<Record<string, unknown>>): string[] {
  const seen = new Set<string>();
  const duplicates: string[] = [];
  for (const slice of slices) {
    for (const key of Object.keys(slice)) {
      if (seen.has(key)) {
        duplicates.push(key);
      }
      seen.add(key);
    }
  }
  return duplicates;
}

test('hi.ts and mr.ts have the exact same translation keys as en.ts', () => {
  const enKeys = Object.keys(en);
  assert.equal(enKeys.length, 2768);

  for (const [locale, dict] of [
    ['hi', hi],
    ['mr', mr],
  ] as const) {
    const localeKeys = Object.keys(dict);
    const { missing, extra } = diffKeys(enKeys, localeKeys);
    assert.deepEqual(
      { missing, extra },
      { missing: [], extra: [] },
      `${locale}.ts keys do not match en.ts (missing: ${missing.length}, extra: ${extra.length})`
    );
  }
});

test('modular dictionary slices have no duplicate keys across domain files', () => {
  assert.deepEqual(
    findDuplicateKeys([
      enCommon,
      enPages,
      enPdf,
      enPdfOrganize,
      enPdfPagesMore,
      enPdfCropAndText,
      enPdfCompareAndBookmarks,
      enPdfSecuritySign,
      enPdfRedactAndEditor,
      enConvert,
      enImage,
      enImageEdit,
      enImageCardsAndSheets,
      enImageWatermarkAndSplit,
      enOcrAndBg,
      enQr,
      enQuickActions,
      enSmartDrop,
      enUtilities,
      enZipEditor,
      enDeveloper,
      enDevDiffAndBase64,
      enDevCsvJwtIdTime,
      enPrivate,
      enPrivateLockAndEmail,
    ]),
    []
  );
  assert.deepEqual(
    findDuplicateKeys([
      hiCommon,
      hiPages,
      hiPdf,
      hiPdfOrganize,
      hiPdfPagesMore,
      hiPdfCropAndText,
      hiPdfCompareAndBookmarks,
      hiPdfSecuritySign,
      hiPdfRedactAndEditor,
      hiConvert,
      hiImage,
      hiImageEdit,
      hiImageCardsAndSheets,
      hiImageWatermarkAndSplit,
      hiOcrAndBg,
      hiQr,
      hiQuickActions,
      hiSmartDrop,
      hiUtilities,
      hiZipEditor,
      hiDeveloper,
      hiDevDiffAndBase64,
      hiDevCsvJwtIdTime,
      hiPrivate,
      hiPrivateLockAndEmail,
    ]),
    []
  );
  assert.deepEqual(
    findDuplicateKeys([
      mrCommon,
      mrPages,
      mrPdf,
      mrPdfOrganize,
      mrPdfPagesMore,
      mrPdfCropAndText,
      mrPdfCompareAndBookmarks,
      mrPdfSecuritySign,
      mrPdfRedactAndEditor,
      mrConvert,
      mrImage,
      mrImageEdit,
      mrImageCardsAndSheets,
      mrImageWatermarkAndSplit,
      mrOcrAndBg,
      mrQr,
      mrQuickActions,
      mrSmartDrop,
      mrUtilities,
      mrZipEditor,
      mrDeveloper,
      mrDevDiffAndBase64,
      mrDevCsvJwtIdTime,
      mrPrivate,
      mrPrivateLockAndEmail,
    ]),
    []
  );
});
