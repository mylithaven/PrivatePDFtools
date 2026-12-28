import type { TranslationKey } from './en';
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

// Marathi translations.
export const mr: Partial<Record<TranslationKey, string>> = {
  ...mrCommon,
  ...mrPages,
  ...mrPdf,
  ...mrPdfOrganize,
  ...mrPdfPagesMore,
  ...mrPdfCropAndText,
  ...mrPdfCompareAndBookmarks,
  ...mrPdfSecuritySign,
  ...mrPdfRedactAndEditor,
  ...mrConvert,
  ...mrImage,
  ...mrImageEdit,
  ...mrImageCardsAndSheets,
  ...mrImageWatermarkAndSplit,
  ...mrOcrAndBg,
  ...mrQr,
  ...mrQuickActions,
  ...mrSmartDrop,
  ...mrUtilities,
  ...mrZipEditor,
  ...mrDeveloper,
  ...mrDevDiffAndBase64,
  ...mrDevCsvJwtIdTime,
  ...mrPrivate,
  ...mrPrivateLockAndEmail,
};

export { mrSeo } from './mrSeo';
