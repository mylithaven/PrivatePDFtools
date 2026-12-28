import type { ToolGuideContent } from './types';
import { ORGANIZE_MERGE_CONTENT } from './organize/merge';
import { ORGANIZE_SPLIT_CONTENT } from './organize/split';
import { ORGANIZE_EXTRACT_CONTENT } from './organize/extract';
import { ORGANIZE_ROTATE_CONTENT } from './organize/rotate';
import { ORGANIZE_DELETE_PAGES_CONTENT } from './organize/delete-pages';
import { ORGANIZE_REORDER_CONTENT } from './organize/reorder';
import { ORGANIZE_DUPLICATE_PAGES_CONTENT } from './organize/duplicate-pages';
import { ORGANIZE_REVERSE_CONTENT } from './organize/reverse';
import { ORGANIZE_EDITOR_CONTENT } from './organize/editor';
import { ORGANIZE_PAGE_TOOLS_CONTENT } from './organize/page-tools';
import { ORGANIZE_CROP_CONTENT } from './organize/crop';
import { ORGANIZE_COMPARE_CONTENT } from './organize/compare';
import { ORGANIZE_BOOKMARKS_CONTENT } from './organize/bookmarks';

export const ORGANIZE_PDF_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  ...ORGANIZE_MERGE_CONTENT,
  ...ORGANIZE_SPLIT_CONTENT,
  ...ORGANIZE_EXTRACT_CONTENT,
  ...ORGANIZE_ROTATE_CONTENT,
  ...ORGANIZE_DELETE_PAGES_CONTENT,
  ...ORGANIZE_REORDER_CONTENT,
  ...ORGANIZE_DUPLICATE_PAGES_CONTENT,
  ...ORGANIZE_REVERSE_CONTENT,
  ...ORGANIZE_EDITOR_CONTENT,
  ...ORGANIZE_PAGE_TOOLS_CONTENT,
  ...ORGANIZE_CROP_CONTENT,
  ...ORGANIZE_COMPARE_CONTENT,
  ...ORGANIZE_BOOKMARKS_CONTENT,
};
