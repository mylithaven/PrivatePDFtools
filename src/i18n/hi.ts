import type { TranslationKey } from './en';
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

// Hindi translations.
export const hi: Partial<Record<TranslationKey, string>> = {
  ...hiCommon,
  ...hiPages,
  ...hiPdf,
  ...hiPdfOrganize,
  ...hiPdfPagesMore,
  ...hiPdfCropAndText,
  ...hiPdfCompareAndBookmarks,
  ...hiPdfSecuritySign,
  ...hiPdfRedactAndEditor,
  ...hiConvert,
  ...hiImage,
  ...hiImageEdit,
  ...hiImageCardsAndSheets,
  ...hiImageWatermarkAndSplit,
  ...hiOcrAndBg,
  ...hiQr,
  ...hiQuickActions,
  ...hiSmartDrop,
  ...hiUtilities,
  ...hiZipEditor,
  ...hiDeveloper,
  ...hiDevDiffAndBase64,
  ...hiDevCsvJwtIdTime,
  ...hiPrivate,
  ...hiPrivateLockAndEmail,
};

export { hiSeo } from './hiSeo';
