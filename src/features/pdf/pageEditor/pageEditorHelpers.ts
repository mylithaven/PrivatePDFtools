export interface EditablePage {
  id: string;
  sourcePageNumber: number;
  thumbnailUrl: string;
  rotation: number;
}

export function normalizeRotation(angle: number): number {
  return ((angle % 360) + 360) % 360;
}

export function movePageInList(
  pages: EditablePage[],
  fromIndex: number,
  toIndex: number
): EditablePage[] {
  if (toIndex < 0 || toIndex >= pages.length || fromIndex === toIndex) return pages;
  const next = [...pages];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function rotatePageInList(
  pages: EditablePage[],
  id: string,
  delta: number
): EditablePage[] {
  return pages.map((p) =>
    p.id === id ? { ...p, rotation: normalizeRotation(p.rotation + delta) } : p
  );
}

export function rotateAllPages(pages: EditablePage[], delta: number): EditablePage[] {
  return pages.map((p) => ({ ...p, rotation: normalizeRotation(p.rotation + delta) }));
}

export function duplicatePageInList(
  pages: EditablePage[],
  index: number,
  newId: string
): EditablePage[] {
  const target = pages[index];
  if (!target) return pages;
  const copy: EditablePage = {
    ...target,
    id: newId,
  };
  const next = [...pages];
  next.splice(index + 1, 0, copy);
  return next;
}

export function deletePageFromList(pages: EditablePage[], id: string): EditablePage[] {
  return pages.filter((p) => p.id !== id);
}

export function reversePageList(pages: EditablePage[]): EditablePage[] {
  return [...pages].reverse();
}

export function restoreOriginalPages(
  originalPages: EditablePage[],
  nextId: () => string
): EditablePage[] {
  return originalPages.map((p) => ({
    ...p,
    id: nextId(),
    rotation: 0,
  }));
}
