import type {
  PageNumberFormat,
  PageNumberPosition,
  WatermarkPosition,
} from '../../../services/pdfService';

export const WATERMARK_POSITIONS: Array<{ id: WatermarkPosition; label: string }> = [
  { id: 'top-left', label: 'Top left' },
  { id: 'top-right', label: 'Top right' },
  { id: 'center', label: 'Center' },
  { id: 'bottom-left', label: 'Bottom left' },
  { id: 'bottom-right', label: 'Bottom right' },
];

export const PAGE_NUMBER_POSITIONS: Array<{ id: PageNumberPosition; label: string }> = [
  { id: 'top-left', label: 'Top left' },
  { id: 'top-center', label: 'Top center' },
  { id: 'top-right', label: 'Top right' },
  { id: 'bottom-left', label: 'Bottom left' },
  { id: 'bottom-center', label: 'Bottom center' },
  { id: 'bottom-right', label: 'Bottom right' },
];

export const PAGE_NUMBER_FORMATS: Array<{ id: PageNumberFormat; label: string }> = [
  { id: 'number', label: '1' },
  { id: 'page-x', label: 'Page 1' },
  { id: 'x-of-y', label: '1 / N' },
  { id: 'page-x-of-y', label: 'Page 1 of N' },
];
