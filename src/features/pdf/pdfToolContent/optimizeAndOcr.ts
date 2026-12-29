import type { ToolGuideContent } from './types';
import { OPTIMIZE_OCR_COMPRESS_CONTENT } from './optimizeAndOcr/compress';
import { OPTIMIZE_OCR_FROM_PDF_CONTENT } from './optimizeAndOcr/fromPdf';
import { OPTIMIZE_OCR_OCR_CONTENT } from './optimizeAndOcr/ocr';
import { OPTIMIZE_OCR_TO_PDF_CONTENT } from './optimizeAndOcr/toPdf';

export const OPTIMIZE_OCR_PDF_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  ...OPTIMIZE_OCR_TO_PDF_CONTENT,
  ...OPTIMIZE_OCR_FROM_PDF_CONTENT,
  ...OPTIMIZE_OCR_COMPRESS_CONTENT,
  ...OPTIMIZE_OCR_OCR_CONTENT,
};
