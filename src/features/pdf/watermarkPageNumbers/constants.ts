import type { TranslationKey } from '../../../i18n';
import type {
  PageNumberFormat,
  PageNumberPosition,
  WatermarkPosition,
} from '../../../services/pdfService';

export const WATERMARK_POSITIONS: Array<{ id: WatermarkPosition; labelKey: TranslationKey }> = [
  { id: 'top-left', labelKey: 'watermarkPdf.pos.topLeft' },
  { id: 'top-right', labelKey: 'watermarkPdf.pos.topRight' },
  { id: 'center', labelKey: 'watermarkPdf.pos.center' },
  { id: 'bottom-left', labelKey: 'watermarkPdf.pos.bottomLeft' },
  { id: 'bottom-right', labelKey: 'watermarkPdf.pos.bottomRight' },
];

export const PAGE_NUMBER_POSITIONS: Array<{ id: PageNumberPosition; labelKey: TranslationKey }> = [
  { id: 'top-left', labelKey: 'watermarkPdf.pos.topLeft' },
  { id: 'top-center', labelKey: 'watermarkPdf.pos.topCenter' },
  { id: 'top-right', labelKey: 'watermarkPdf.pos.topRight' },
  { id: 'bottom-left', labelKey: 'watermarkPdf.pos.bottomLeft' },
  { id: 'bottom-center', labelKey: 'watermarkPdf.pos.bottomCenter' },
  { id: 'bottom-right', labelKey: 'watermarkPdf.pos.bottomRight' },
];

export const PAGE_NUMBER_FORMATS: Array<{ id: PageNumberFormat; labelKey: TranslationKey }> = [
  { id: 'number', labelKey: 'watermarkPdf.format.number' },
  { id: 'page-x', labelKey: 'watermarkPdf.format.pageX' },
  { id: 'x-of-y', labelKey: 'watermarkPdf.format.xOfY' },
  { id: 'page-x-of-y', labelKey: 'watermarkPdf.format.pageXOfY' },
];
