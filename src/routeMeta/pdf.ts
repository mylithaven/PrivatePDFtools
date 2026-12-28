import type { ToolRouteMeta } from './types';
import { PDF_ORGANIZE_META } from './pdf/organize';
import { PDF_EDIT_META } from './pdf/edit';
import { PDF_SECURE_META } from './pdf/secure';
import { PDF_CONVERT_AND_OPTIMIZE_META } from './pdf/convertAndOptimize';

const PDF_TOOL_ORDER: readonly string[] = [
  '/pdf/merge',
  '/pdf/split',
  '/pdf/extract',
  '/pdf/rotate',
  '/pdf/delete-pages',
  '/pdf/reorder',
  '/pdf/duplicate-pages',
  '/pdf/reverse',
  '/pdf/editor',
  '/pdf/page-tools',
  '/pdf/crop',
  '/pdf/images-to-pdf',
  '/pdf/to-images',
  '/pdf/compress',
  '/pdf/watermark',
  '/pdf/sign',
  '/pdf/redact',
  '/pdf/lock',
  '/pdf/unlock',
  '/pdf/to-text',
  '/pdf/ocr',
  '/pdf/hindi-ocr',
  '/pdf/marathi-ocr',
  '/pdf/text-to-pdf',
  '/pdf/metadata',
  '/pdf/compare',
  '/pdf/bookmarks',
];

const ALL_ITEMS: ToolRouteMeta[] = [
  ...PDF_ORGANIZE_META,
  ...PDF_EDIT_META,
  ...PDF_SECURE_META,
  ...PDF_CONVERT_AND_OPTIMIZE_META,
];

const BY_PATH = new Map(ALL_ITEMS.map((item) => [item.path, item]));

export const PDF_TOOL_META: ToolRouteMeta[] = PDF_TOOL_ORDER.map((path) => {
  const item = BY_PATH.get(path);
  if (!item) {
    throw new Error(`Missing tool route meta for ${path}`);
  }
  return item;
});
