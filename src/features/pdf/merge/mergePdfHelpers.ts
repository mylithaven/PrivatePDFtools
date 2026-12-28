export interface PdfItem {
  id: string;
  file: File;
  pageCount: number | null;
  thumbnailUrl: string | null;
  thumbnailLoading: boolean;
  thumbnailError: string | null;
  needsPassword: boolean;
  passwordError: string | null;
  password?: string;
}

export function sanitizePdfFilename(raw: string): string {
  const trimmed = raw.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
  if (!trimmed) return 'merged.pdf';
  return trimmed.toLowerCase().endsWith('.pdf') ? trimmed : `${trimmed}.pdf`;
}

export function movePdfItem(
  items: PdfItem[],
  fromIndex: number,
  toIndex: number
): PdfItem[] {
  if (toIndex < 0 || toIndex >= items.length || fromIndex === toIndex) return items;
  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function computeMergeSummary(items: ReadonlyArray<Pick<PdfItem, 'needsPassword' | 'pageCount'>>) {
  const hasLockedItems = items.some((item) => item.needsPassword);
  const totalSelectedPages = items.reduce((sum, item) => sum + (item.pageCount ?? 0), 0);
  const allPagesKnown = items.length > 0 && items.every((item) => item.pageCount !== null);
  return { hasLockedItems, totalSelectedPages, allPagesKnown };
}
