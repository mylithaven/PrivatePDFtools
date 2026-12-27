import { CONVERT_TOOL_CONTENT } from './pdfToolContent/convert';
import { EDIT_SECURE_PDF_TOOL_CONTENT } from './pdfToolContent/editAndSecure';
import { OPTIMIZE_OCR_PDF_TOOL_CONTENT } from './pdfToolContent/optimizeAndOcr';
import { ORGANIZE_PDF_TOOL_CONTENT } from './pdfToolContent/organize';
import { PRIVATE_TOOL_CONTENT } from './pdfToolContent/private';
import { QR_TOOL_CONTENT } from './pdfToolContent/qr';
import type { ToolFaqItem, ToolGuideContent } from './pdfToolContent/types';
import { UTILITIES_PRIVATE_TOOL_CONTENT } from './pdfToolContent/utilitiesAndPrivate';
import { ZIP_EDITOR_TOOL_CONTENT } from './pdfToolContent/zipEditor';

export type { ToolFaqItem, ToolGuideContent };

export const PDF_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  ...ORGANIZE_PDF_TOOL_CONTENT,
  ...EDIT_SECURE_PDF_TOOL_CONTENT,
  ...OPTIMIZE_OCR_PDF_TOOL_CONTENT,
  ...CONVERT_TOOL_CONTENT,
  ...QR_TOOL_CONTENT,
  ...UTILITIES_PRIVATE_TOOL_CONTENT,
  ...PRIVATE_TOOL_CONTENT,
  ...ZIP_EDITOR_TOOL_CONTENT,
};
