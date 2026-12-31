import {
  clampFilenameBase,
  getBaseName,
  MAX_OUTPUT_FILENAME_BASE_LENGTH,
} from '../../../lib/fileNames';
import { normalizeBookmarkLevels, type PdfBookmarkItem } from '../../../services/pdf/bookmarks';

const BOOKMARKED_SUFFIX = '-bookmarked';

export function buildOutputFilename(originalName: string): string {
  const maxBaseLength = Math.max(0, MAX_OUTPUT_FILENAME_BASE_LENGTH - BOOKMARKED_SUFFIX.length);
  const rawBase = getBaseName(originalName, {
    extension: '.pdf',
    sanitize: true,
    fallback: 'document',
  });
  const base =
    clampFilenameBase(rawBase, maxBaseLength) || clampFilenameBase('document', maxBaseLength);
  return `${base}${BOOKMARKED_SUFFIX}.pdf`;
}

export function clampBookmarkPage(rawValue: string | number, pageCount: number): number {
  return Math.max(1, Math.min(pageCount, Number(rawValue) || 1));
}

export function cloneBookmarkItems(
  items: ReadonlyArray<PdfBookmarkItem>,
  nextId: () => string
): PdfBookmarkItem[] {
  return items.map((item) => ({
    id: nextId(),
    title: item.title,
    pageNumber: item.pageNumber,
    level: item.level,
  }));
}

export function updateBookmarkRow(
  items: ReadonlyArray<PdfBookmarkItem>,
  id: string,
  patch: Partial<Pick<PdfBookmarkItem, 'title' | 'pageNumber' | 'level'>>
): PdfBookmarkItem[] {
  return normalizeBookmarkLevels(
    items.map((item) => (item.id === id ? { ...item, ...patch } : item))
  );
}

export function moveBookmarkRow(
  items: ReadonlyArray<PdfBookmarkItem>,
  index: number,
  delta: -1 | 1
): PdfBookmarkItem[] {
  const target = index + delta;
  if (target < 0 || target >= items.length) return [...items];
  const next = [...items];
  const [moved] = next.splice(index, 1);
  next.splice(target, 0, moved);
  return normalizeBookmarkLevels(next);
}

export function removeBookmarkRow(
  items: ReadonlyArray<PdfBookmarkItem>,
  id: string
): PdfBookmarkItem[] {
  return normalizeBookmarkLevels(items.filter((item) => item.id !== id));
}
