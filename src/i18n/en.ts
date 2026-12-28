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

export const en = {
  ...enCommon,
  ...enPages,
  ...enPdf,
  ...enPdfOrganize,
  ...enPdfPagesMore,
  ...enPdfCropAndText,
  ...enPdfCompareAndBookmarks,
  ...enPdfSecuritySign,
  ...enPdfRedactAndEditor,
  ...enConvert,
  ...enImage,
  ...enImageEdit,
  ...enImageCardsAndSheets,
  ...enImageWatermarkAndSplit,
  ...enOcrAndBg,
  ...enQr,
  ...enQuickActions,
  ...enSmartDrop,
  ...enUtilities,
  ...enZipEditor,
  ...enDeveloper,
  ...enDevDiffAndBase64,
  ...enDevCsvJwtIdTime,
  ...enPrivate,
  ...enPrivateLockAndEmail,
} as const;

export type TranslationKey = keyof typeof en;
