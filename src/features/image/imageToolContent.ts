import type { ToolGuideContent } from '../pdf/pdfToolContent';
import { CREATE_PRIVACY_IMAGE_TOOL_CONTENT } from './imageToolContent/createAndPrivacy';
import { OCR_IMAGE_TOOL_CONTENT } from './imageToolContent/ocr';
import { OPTIMIZE_EDIT_IMAGE_TOOL_CONTENT } from './imageToolContent/optimizeAndEdit';

export const IMAGE_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  ...OPTIMIZE_EDIT_IMAGE_TOOL_CONTENT,
  ...CREATE_PRIVACY_IMAGE_TOOL_CONTENT,
  ...OCR_IMAGE_TOOL_CONTENT,
};
