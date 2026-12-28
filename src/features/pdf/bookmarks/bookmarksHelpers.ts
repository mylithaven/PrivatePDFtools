import { normalizeBookmarkLevels, type PdfBookmarkItem } from '../../../services/pdf/bookmarks';

export function buildOutputFilename(originalName: string): string {
  const base = originalName.replace(/\.pdf$/i, '').trim() || 'document';
  return `${base}-bookmarked.pdf`;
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
