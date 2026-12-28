import type { ToolRouteMeta } from './types';
import { IMAGE_COMPRESS_AND_RESIZE_META } from './image/compressAndResize';
import { IMAGE_CONVERT_META } from './image/convert';
import { IMAGE_EDIT_META } from './image/edit';
import { IMAGE_PRIVACY_META } from './image/privacy';

const IMAGE_TOOL_ORDER: readonly string[] = [
  '/image/compress',
  '/image/resize',
  '/image/convert',
  '/image/heic-converter',
  '/image/editor',
  '/image/watermark',
  '/image/favicon',
  '/image/id-card-merger',
  '/image/passport-photo-sheet',
  '/image/screenshot-splitter',
  '/image/remove-background',
  '/image/metadata',
  '/image/blur',
  '/image/ocr',
  '/image/hindi-ocr',
  '/image/marathi-ocr',
];

const ALL_ITEMS: ToolRouteMeta[] = [
  ...IMAGE_COMPRESS_AND_RESIZE_META,
  ...IMAGE_CONVERT_META,
  ...IMAGE_EDIT_META,
  ...IMAGE_PRIVACY_META,
];

const BY_PATH = new Map(ALL_ITEMS.map((item) => [item.path, item]));

export const IMAGE_TOOL_META: ToolRouteMeta[] = IMAGE_TOOL_ORDER.map((path) => {
  const item = BY_PATH.get(path);
  if (!item) {
    throw new Error(`Missing tool route meta for ${path}`);
  }
  return item;
});
