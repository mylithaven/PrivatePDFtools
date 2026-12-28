import type { ToolGuideContent } from '../../pdf/pdfToolContent/types';
import { CREATE_PRIVACY_IMAGE_WATERMARK_CONTENT } from './createAndPrivacy/watermark';
import { CREATE_PRIVACY_IMAGE_FAVICON_CONTENT } from './createAndPrivacy/favicon';
import { CREATE_PRIVACY_IMAGE_ID_CARD_MERGER_CONTENT } from './createAndPrivacy/id-card-merger';
import { CREATE_PRIVACY_IMAGE_PASSPORT_PHOTO_SHEET_CONTENT } from './createAndPrivacy/passport-photo-sheet';
import { CREATE_PRIVACY_IMAGE_SCREENSHOT_SPLITTER_CONTENT } from './createAndPrivacy/screenshot-splitter';
import { CREATE_PRIVACY_IMAGE_REMOVE_BACKGROUND_CONTENT } from './createAndPrivacy/remove-background';
import { CREATE_PRIVACY_IMAGE_METADATA_CONTENT } from './createAndPrivacy/metadata';
import { CREATE_PRIVACY_IMAGE_BLUR_CONTENT } from './createAndPrivacy/blur';

export const CREATE_PRIVACY_IMAGE_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  ...CREATE_PRIVACY_IMAGE_WATERMARK_CONTENT,
  ...CREATE_PRIVACY_IMAGE_FAVICON_CONTENT,
  ...CREATE_PRIVACY_IMAGE_ID_CARD_MERGER_CONTENT,
  ...CREATE_PRIVACY_IMAGE_PASSPORT_PHOTO_SHEET_CONTENT,
  ...CREATE_PRIVACY_IMAGE_SCREENSHOT_SPLITTER_CONTENT,
  ...CREATE_PRIVACY_IMAGE_REMOVE_BACKGROUND_CONTENT,
  ...CREATE_PRIVACY_IMAGE_METADATA_CONTENT,
  ...CREATE_PRIVACY_IMAGE_BLUR_CONTENT,
};
