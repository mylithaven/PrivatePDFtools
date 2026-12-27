import { t } from '../../i18n/runtime';
import { ToolkitError, normalizeError } from '../../lib/errors';
import { loadPdfJs, loadPdfLib, loadPdfLibDocument, mapPdfJsError, openPdfJsDocument } from './loaders';

export interface PdfBookmarkItem {
  id: string;
  title: string;
  pageNumber: number;
  level: number;
}

export interface ReadPdfBookmarksResult {
  pageCount: number;
  bookmarks: PdfBookmarkItem[];
  hasExistingOutlines: boolean;
}

export interface SavePdfBookmarksResult {
  blob: Blob;
  bookmarkCount: number;
  pageCount: number;
}

interface PdfOutlineNode {
  title: string;
  pageNumber: number;
  children: PdfOutlineNode[];
}

/**
 * Encodes a JS string (UTF-16 code units, including surrogate pairs) as a
 * PDF UTF-16BE hex string with BOM (FEFF) so Unicode titles such as Hindi and
 * Marathi render reliably in PDF readers and pdf.js.
 */
export function encodePdfUtf16BeHex(text: string): string {
  let hex = 'FEFF';
  for (let i = 0; i < text.length; i++) {
    hex += text.charCodeAt(i).toString(16).toUpperCase().padStart(4, '0');
  }
  return hex;
}

/**
 * Normalizes bookmark indent levels so the first item starts at 0 and no item
 * jumps more than one level deeper than the item before it.
 */
export function normalizeBookmarkLevels(
  items: ReadonlyArray<PdfBookmarkItem>
): PdfBookmarkItem[] {
  const normalized: PdfBookmarkItem[] = [];
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const maxLevel = i === 0 ? 0 : normalized[i - 1].level + 1;
    const rawLevel = Number.isFinite(item.level) ? Math.floor(item.level) : 0;
    const level = Math.max(0, Math.min(maxLevel, rawLevel));
    normalized.push({ ...item, level });
  }
  return normalized;
}

/**
 * Converts a flat bookmark list with indent levels into a nested tree.
 */
export function buildOutlineTree(
  items: ReadonlyArray<PdfBookmarkItem>,
  pageCount: number
): PdfOutlineNode[] {
  const safeMaxPage = Math.max(1, pageCount);
  const normalized = normalizeBookmarkLevels(
    items.filter((item) => item.title.trim().length > 0)
  );
  const roots: PdfOutlineNode[] = [];
  const stack: PdfOutlineNode[] = [];

  for (const item of normalized) {
    const safePage = Math.max(
      1,
      Math.min(safeMaxPage, Math.round(Number.isFinite(item.pageNumber) ? item.pageNumber : 1))
    );
    const node: PdfOutlineNode = {
      title: item.title.trim(),
      pageNumber: safePage,
      children: [],
    };
    if (item.level === 0 || stack.length === 0) {
      roots.push(node);
      stack.length = 0;
      stack.push(node);
    } else {
      const parentIndex = Math.min(item.level, stack.length) - 1;
      const parent = stack[parentIndex];
      parent.children.push(node);
      stack.length = parentIndex + 1;
      stack.push(node);
    }
  }

  return roots;
}

function countAllNodes(nodes: ReadonlyArray<PdfOutlineNode>): number {
  let count = 0;
  for (const node of nodes) {
    count += 1 + countAllNodes(node.children);
  }
  return count;
}

/**
 * Reads existing bookmarks (outline) from a PDF using pdf.js and resolves
 * destination references or named destinations to 1-based page numbers.
 */
export async function readPdfBookmarks(
  file: File,
  password?: string
): Promise<ReadPdfBookmarksResult> {
  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;
  let pdfDoc: Awaited<ReturnType<typeof import('pdfjs-dist').getDocument>['promise']> | null = null;

  try {
    pdfjs = await loadPdfJs();
    const bytes = new Uint8Array(await file.arrayBuffer());
    loadingTask = openPdfJsDocument(pdfjs, bytes, password);
    pdfDoc = await loadingTask.promise;

    const pageCount = pdfDoc.numPages;
    const rawOutline = await pdfDoc.getOutline();
    const bookmarks: PdfBookmarkItem[] = [];
    let counter = 0;

    const resolvePageNumber = async (dest: string | unknown[] | null | undefined): Promise<number> => {
      if (!dest) return 1;
      try {
        const resolved = typeof dest === 'string' ? await pdfDoc!.getDestination(dest) : dest;
        if (!Array.isArray(resolved) || resolved.length === 0) {
          return 1;
        }
        const ref = resolved[0];
        if (typeof ref === 'number') {
          return Math.max(1, Math.min(pageCount, ref + 1));
        }
        if (ref && typeof ref === 'object') {
          const idx = await pdfDoc!.getPageIndex(ref as Parameters<NonNullable<typeof pdfDoc>['getPageIndex']>[0]);
          return Math.max(1, Math.min(pageCount, idx + 1));
        }
      } catch {
        return 1;
      }
      return 1;
    };

    const walk = async (
      items: NonNullable<typeof rawOutline>,
      level: number
    ): Promise<void> => {
      for (const item of items) {
        counter += 1;
        const pageNumber = await resolvePageNumber(item.dest as string | unknown[] | null | undefined);
        bookmarks.push({
          id: `bm-${counter}`,
          title: item.title || 'Untitled bookmark',
          pageNumber,
          level,
        });
        if (Array.isArray(item.items) && item.items.length > 0) {
          await walk(item.items, level + 1);
        }
      }
    };

    if (Array.isArray(rawOutline) && rawOutline.length > 0) {
      await walk(rawOutline, 0);
    }

    return {
      pageCount,
      bookmarks,
      hasExistingOutlines: bookmarks.length > 0,
    };
  } catch (err) {
    if (pdfjs) {
      throw mapPdfJsError(err, pdfjs, Boolean(password));
    }
    throw normalizeError(err);
  } finally {
    if (pdfDoc) {
      try {
        await pdfDoc.cleanup();
      } catch {
        // Ignore cleanup errors
      }
    }
    if (loadingTask) {
      try {
        await loadingTask.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}

/**
 * Replaces the entire PDF outline (bookmark tree) using low-level pdf-lib
 * dictionary objects, UTF-16BE titles, and PageMode = /UseOutlines.
 * Returns a new PDF Blob without mutating the source file.
 */
export async function savePdfWithBookmarks(
  file: File,
  bookmarks: ReadonlyArray<PdfBookmarkItem>,
  options: { password?: string; onProgress?: (progress: number, message: string) => void } = {}
): Promise<SavePdfBookmarksResult> {
  const { password, onProgress } = options;

  try {
    onProgress?.(10, 'Loading PDF…');
    const { PDFHexString, PDFName, PDFNumber } = await loadPdfLib();
    const pdfDoc = await loadPdfLibDocument(file, password, onProgress);

    const pages = pdfDoc.getPages();
    const pageCount = pages.length;
    if (pageCount === 0) {
      throw new ToolkitError('INVALID_FILE', 'This PDF has no pages.');
    }

    onProgress?.(65, t('pdfBookmarks.statusWritingTree'));
    const tree = buildOutlineTree(bookmarks, pageCount);
    const context = pdfDoc.context;
    const catalog = pdfDoc.catalog;

    if (tree.length === 0) {
      catalog.delete(PDFName.of('Outlines'));
      catalog.delete(PDFName.of('PageMode'));
    } else {
      const outlinesDict = context.obj({
        Type: PDFName.of('Outlines'),
      });
      const outlinesRef = context.register(outlinesDict);

      const writeLevel = (
        nodes: ReadonlyArray<PdfOutlineNode>,
        parentRef: typeof outlinesRef
      ): { firstRef: typeof outlinesRef; lastRef: typeof outlinesRef; totalCount: number } => {
        const refs = nodes.map(() => context.nextRef());
        let totalCount = 0;

        for (let i = 0; i < nodes.length; i++) {
          const node = nodes[i];
          const nodeRef = refs[i];
          const pageIndex = Math.max(0, Math.min(pageCount - 1, node.pageNumber - 1));
          const pageRef = pages[pageIndex].ref;

          const dict = context.obj({
            Title: PDFHexString.of(encodePdfUtf16BeHex(node.title)),
            Parent: parentRef,
            Dest: context.obj([pageRef, PDFName.of('Fit')]),
          });

          if (i > 0) {
            dict.set(PDFName.of('Prev'), refs[i - 1]);
          }
          if (i < nodes.length - 1) {
            dict.set(PDFName.of('Next'), refs[i + 1]);
          }

          let childCount = 0;
          if (node.children.length > 0) {
            const childResult = writeLevel(node.children, nodeRef);
            dict.set(PDFName.of('First'), childResult.firstRef);
            dict.set(PDFName.of('Last'), childResult.lastRef);
            dict.set(PDFName.of('Count'), PDFNumber.of(childResult.totalCount));
            childCount = childResult.totalCount;
          }

          context.assign(nodeRef, dict);
          totalCount += 1 + childCount;
        }

        return {
          firstRef: refs[0],
          lastRef: refs[refs.length - 1],
          totalCount,
        };
      };

      const rootResult = writeLevel(tree, outlinesRef);
      outlinesDict.set(PDFName.of('First'), rootResult.firstRef);
      outlinesDict.set(PDFName.of('Last'), rootResult.lastRef);
      outlinesDict.set(PDFName.of('Count'), PDFNumber.of(rootResult.totalCount));

      catalog.set(PDFName.of('Outlines'), outlinesRef);
      catalog.set(PDFName.of('PageMode'), PDFName.of('UseOutlines'));
    }

    onProgress?.(90, t('pdfBookmarks.statusSavingCopy'));
    const savedBytes = await pdfDoc.save();
    const arrayBuffer = savedBytes.buffer.slice(
      savedBytes.byteOffset,
      savedBytes.byteOffset + savedBytes.byteLength
    ) as ArrayBuffer;
    const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
    const bookmarkCount = countAllNodes(tree);

    onProgress?.(
      100,
      bookmarkCount === 0
        ? t('pdfBookmarks.serviceSavedCleared')
        : t(bookmarkCount === 1 ? 'pdfBookmarks.serviceSavedOne' : 'pdfBookmarks.serviceSavedMany').replace(
            '{count}',
            String(bookmarkCount)
          )
    );
    return {
      blob,
      bookmarkCount,
      pageCount,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}
