import { ToolkitError, normalizeError } from '../lib/errors';
import { loadPdfJs, loadPdfLib, mapPdfJsError, type PdfOutputFile } from './pdfService';

export interface RedactionBox {
  id: string;
  pageNumber: number; // 1-based
  /** Normalized top-left coordinates (0..1) relative to visual displayed page */
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface RenderedRedactPage {
  dataUrl: string;
  pageCount: number;
  pageNumber: number;
  pageWidthPt: number;
  pageHeightPt: number;
}

export type RedactDpi = 150 | 200 | 300;

export interface RedactPdfOptions {
  dpi?: RedactDpi;
  password?: string;
  outputFilename?: string;
}

export interface RedactPdfResult extends PdfOutputFile {
  redactedPageCount: number;
  untouchedPageCount: number;
  flattenedFormPageCount: number;
  strippedAnnotsPageCount: number;
  totalBoxes: number;
}

const MAX_CANVAS_SIDE_PX = 4096;
const MAX_PNG_PIXELS = 4_500_000;

function getBaseFilename(filename: string): string {
  const withoutExt = filename.replace(/\.pdf$/i, '').trim();
  const safe = withoutExt.replace(/[<>:"/\\|?*\x00-\x1f]/g, '').trim();
  return safe || 'document';
}

type PdfLibModule = typeof import('pdf-lib');
type PdfLibDict = import('pdf-lib').PDFDict;
type PdfLibDocument = import('pdf-lib').PDFDocument;
type PdfLibPage = import('pdf-lib').PDFPage;

function lookupInheritedDictEntry(
  dict: PdfLibDict,
  key: import('pdf-lib').PDFName,
  pdfLib: PdfLibModule
): unknown {
  const { PDFDict, PDFName } = pdfLib;
  const visited = new Set<PdfLibDict>();
  let current: PdfLibDict | undefined = dict;

  for (let depth = 0; depth < 16 && current; depth++) {
    if (visited.has(current)) break;
    visited.add(current);

    const direct = current.lookup(key);
    if (direct !== undefined) {
      return direct;
    }

    const parent: unknown = current.lookup(PDFName.of('Parent'));
    current = parent instanceof PDFDict ? parent : undefined;
  }

  return undefined;
}

function widgetHasFilledValue(
  widget: PdfLibDict,
  pdfLib: PdfLibModule
): boolean {
  const { PDFArray, PDFDict, PDFHexString, PDFName, PDFNumber, PDFStream, PDFString } = pdfLib;

  const ft = lookupInheritedDictEntry(widget, PDFName.of('FT'), pdfLib);
  if (ft === PDFName.of('Btn')) {
    const ff = lookupInheritedDictEntry(widget, PDFName.of('Ff'), pdfLib);
    if (ff instanceof PDFNumber && (ff.asNumber() & (1 << 16)) !== 0) {
      // Pushbuttons do not hold persistent user values
      return false;
    }
  }

  const as = widget.lookup(PDFName.of('AS'));
  if (as instanceof PDFName && as !== PDFName.of('Off')) {
    return true;
  }

  const value = lookupInheritedDictEntry(widget, PDFName.of('V'), pdfLib);
  if (value === undefined) {
    return false;
  }

  if (value instanceof PDFString || value instanceof PDFHexString) {
    return value.decodeText().length > 0;
  }

  if (value instanceof PDFArray) {
    return value.size() > 0;
  }

  if (value instanceof PDFName) {
    if (value === PDFName.of('Off')) {
      return false;
    }
    // For radio groups shared across pages, only treat this widget as filled if
    // it is not explicitly Off with an appearance subdictionary lacking `value`.
    if (as === PDFName.of('Off')) {
      const ap = widget.lookup(PDFName.of('AP'));
      if (ap instanceof PDFDict) {
        const normalAp = ap.lookup(PDFName.of('N'));
        if (normalAp instanceof PDFDict && !normalAp.has(value)) {
          return false;
        }
      }
    }
    return true;
  }

  return value instanceof PDFNumber || value instanceof PDFDict || value instanceof PDFStream;
}

function pageHasFilledFormFields(
  sourceDoc: PdfLibDocument,
  sourcePage: PdfLibPage,
  pdfLib: PdfLibModule
): boolean {
  const { PDFDict, PDFName } = pdfLib;
  const annots = sourcePage.node.Annots();
  if (!annots || annots.size() === 0) {
    return false;
  }

  for (let i = 0; i < annots.size(); i++) {
    const entry = sourceDoc.context.lookup(annots.get(i));
    if (!(entry instanceof PDFDict)) continue;
    if (entry.lookup(PDFName.of('Subtype')) !== PDFName.of('Widget')) continue;
    if (widgetHasFilledValue(entry, pdfLib)) {
      return true;
    }
  }

  return false;
}

export async function renderPdfPageForRedaction(
  file: File,
  pageNumber: number,
  password?: string,
  targetMaxWidth = 960
): Promise<RenderedRedactPage> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;

  try {
    pdfjs = await loadPdfJs();
    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);

    loadingTask = pdfjs.getDocument(password ? { data, password } : { data });
    const pdfDoc = await loadingTask.promise;
    const pageCount = pdfDoc.numPages;
    const safePage = Math.max(1, Math.min(pageCount, Math.round(pageNumber)));
    const page = await pdfDoc.getPage(safePage);

    const baseViewport = page.getViewport({ scale: 1 });
    const scale = Math.min(2.5, Math.max(0.4, targetMaxWidth / Math.max(1, baseViewport.width)));
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(viewport.width));
    canvas.height = Math.max(1, Math.round(viewport.height));

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    await page.render({ canvas, viewport }).promise;
    page.cleanup();
    await pdfDoc.cleanup();

    const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
    canvas.width = 0;
    canvas.height = 0;

    return {
      dataUrl,
      pageCount,
      pageNumber: safePage,
      pageWidthPt: baseViewport.width,
      pageHeightPt: baseViewport.height,
    };
  } catch (err) {
    if (pdfjs) {
      throw mapPdfJsError(err, pdfjs, Boolean(password));
    }
    throw normalizeError(err);
  } finally {
    if (loadingTask) {
      try {
        await loadingTask.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}

async function renderBurnedPageToBytes(
  pdfDoc: import('pdfjs-dist').PDFDocumentProxy,
  pageNumber: number,
  boxes: RedactionBox[],
  dpi: RedactDpi
): Promise<{
  bytes: Uint8Array;
  format: 'png' | 'jpg';
  widthPt: number;
  heightPt: number;
}> {
  const page = await pdfDoc.getPage(pageNumber);
  const baseViewport = page.getViewport({ scale: 1 });
  const requestedScale = dpi / 72;
  const maxDimScale = MAX_CANVAS_SIDE_PX / Math.max(1, baseViewport.width, baseViewport.height);
  const scale = Math.max(0.5, Math.min(requestedScale, maxDimScale));
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(viewport.width));
  canvas.height = Math.max(1, Math.round(viewport.height));

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    page.cleanup();
    throw new ToolkitError('FILE_TOO_LARGE', 'Not enough browser memory to redact this page.');
  }

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  await page.render({ canvas, viewport }).promise;
  page.cleanup();

  // Burn solid opaque black redaction boxes directly into the pixel buffer.
  // Expand by 1px on each edge so antialiasing cannot leak fragments of hidden glyphs.
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#000000';
  for (const box of boxes) {
    const x = Math.max(0, Math.floor(box.x * canvas.width) - 1);
    const y = Math.max(0, Math.floor(box.y * canvas.height) - 1);
    const right = Math.min(canvas.width, Math.ceil((box.x + box.width) * canvas.width) + 1);
    const bottom = Math.min(canvas.height, Math.ceil((box.y + box.height) * canvas.height) + 1);
    const w = Math.max(1, right - x);
    const h = Math.max(1, bottom - y);
    ctx.fillRect(x, y, w, h);
  }

  const usePng = canvas.width * canvas.height <= MAX_PNG_PIXELS;
  const mime = usePng ? 'image/png' : 'image/jpeg';
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) =>
        result
          ? resolve(result)
          : reject(new ToolkitError('FILE_TOO_LARGE', 'Could not encode redacted page image.')),
      mime,
      usePng ? undefined : 0.92
    );
  });

  // Immediately release backing store for one-page-at-a-time memory discipline
  canvas.width = 0;
  canvas.height = 0;

  return {
    bytes: new Uint8Array(await blob.arrayBuffer()),
    format: usePng ? 'png' : 'jpg',
    widthPt: baseViewport.width,
    heightPt: baseViewport.height,
  };
}

export async function exportRedactedPdf(
  file: File,
  boxes: RedactionBox[],
  options: RedactPdfOptions = {},
  onProgress?: (progress: number, message: string) => void
): Promise<RedactPdfResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }
  if (boxes.length === 0) {
    throw new ToolkitError(
      'INVALID_FILE',
      'Draw at least one black box on a page before exporting.'
    );
  }

  const dpi: RedactDpi = options.dpi ?? 200;
  const boxesByPage = new Map<number, RedactionBox[]>();
  for (const box of boxes) {
    if (box.width <= 0 || box.height <= 0) continue;
    const list = boxesByPage.get(box.pageNumber) ?? [];
    list.push(box);
    boxesByPage.set(box.pageNumber, list);
  }

  if (boxesByPage.size === 0) {
    throw new ToolkitError(
      'INVALID_FILE',
      'Draw at least one black box on a page before exporting.'
    );
  }

  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;

  try {
    onProgress?.(6, 'Loading PDF engines…');
    const [pdfLib, loadedPdfJs] = await Promise.all([loadPdfLib(), loadPdfJs()]);
    const { PDFDocument, PDFName } = pdfLib;
    pdfjs = loadedPdfJs;

    const rawBuffer = await file.arrayBuffer();

    // Try loading original PDF into pdf-lib so untouched pages are copied verbatim.
    // If password-protected, pdf-lib v1 cannot decrypt directly so we fall back to pdf.js.
    let sourceDoc: import('pdf-lib').PDFDocument | null = null;
    try {
      sourceDoc = await PDFDocument.load(rawBuffer.slice(0));
    } catch (err) {
      const normalized = normalizeError(err);
      if (normalized.code !== 'ENCRYPTED_PDF') {
        throw normalized;
      }
      if (!options.password) {
        throw new ToolkitError(
          'ENCRYPTED_PDF',
          'This PDF is password-protected. Enter the password to unlock it.'
        );
      }
    }

    loadingTask = pdfjs.getDocument(
      options.password
        ? { data: new Uint8Array(rawBuffer.slice(0)), password: options.password }
        : { data: new Uint8Array(rawBuffer.slice(0)) }
    );
    const pdfJsDoc = await loadingTask.promise;
    const totalPages = pdfJsDoc.numPages;

    const outputDoc = await PDFDocument.create();
    let redactedPageCount = 0;
    let untouchedPageCount = 0;
    let flattenedFormPageCount = 0;
    let strippedAnnotsPageCount = 0;

    // Strictly process ONE page at a time to keep browser memory flat
    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      const pageBoxes = boxesByPage.get(pageNumber);
      const pct = 10 + Math.round(((pageNumber - 1) / totalPages) * 80);

      if (pageBoxes && pageBoxes.length > 0) {
        onProgress?.(pct, `Redacting page ${pageNumber} of ${totalPages}…`);
        const rendered = await renderBurnedPageToBytes(pdfJsDoc, pageNumber, pageBoxes, dpi);
        const embedded =
          rendered.format === 'png'
            ? await outputDoc.embedPng(rendered.bytes)
            : await outputDoc.embedJpg(rendered.bytes);
        const newPage = outputDoc.addPage([rendered.widthPt, rendered.heightPt]);
        newPage.drawImage(embedded, {
          x: 0,
          y: 0,
          width: rendered.widthPt,
          height: rendered.heightPt,
        });
        redactedPageCount += 1;
      } else if (sourceDoc && pageNumber <= sourceDoc.getPageCount()) {
        const sourcePage = sourceDoc.getPage(pageNumber - 1);

        if (pageHasFilledFormFields(sourceDoc, sourcePage, pdfLib)) {
          // Removing /Annots would erase filled form widgets; render as an image so
          // filled values are preserved while links/interactive annotations are gone.
          onProgress?.(pct, `Flattening form values on page ${pageNumber} of ${totalPages}…`);
          const rendered = await renderBurnedPageToBytes(pdfJsDoc, pageNumber, [], dpi);
          const embedded =
            rendered.format === 'png'
              ? await outputDoc.embedPng(rendered.bytes)
              : await outputDoc.embedJpg(rendered.bytes);
          const newPage = outputDoc.addPage([rendered.widthPt, rendered.heightPt]);
          newPage.drawImage(embedded, {
            x: 0,
            y: 0,
            width: rendered.widthPt,
            height: rendered.heightPt,
          });
          flattenedFormPageCount += 1;
        } else {
          onProgress?.(pct, `Keeping page ${pageNumber} of ${totalPages}…`);
          const hadAnnots = sourcePage.node.has(PDFName.of('Annots'));
          // Delete /Annots BEFORE copyPages so links/popups on this page cannot
          // pull hidden redacted pages into outputDoc via /Dest or /A references.
          sourcePage.node.delete(PDFName.of('Annots'));
          const [copied] = await outputDoc.copyPages(sourceDoc, [pageNumber - 1]);
          outputDoc.addPage(copied);
          untouchedPageCount += 1;
          if (hadAnnots) {
            strippedAnnotsPageCount += 1;
          }
        }
      } else {
        // Encrypted source PDF: render untouched page cleanly via pdf.js (no boxes)
        onProgress?.(pct, `Copying unlocked page ${pageNumber} of ${totalPages}…`);
        const rendered = await renderBurnedPageToBytes(pdfJsDoc, pageNumber, [], dpi);
        const embedded =
          rendered.format === 'png'
            ? await outputDoc.embedPng(rendered.bytes)
            : await outputDoc.embedJpg(rendered.bytes);
        const newPage = outputDoc.addPage([rendered.widthPt, rendered.heightPt]);
        newPage.drawImage(embedded, {
          x: 0,
          y: 0,
          width: rendered.widthPt,
          height: rendered.heightPt,
        });
        untouchedPageCount += 1;
      }
    }

    await pdfJsDoc.cleanup();

    onProgress?.(94, 'Saving redacted PDF…');
    const saved = await outputDoc.save();
    const cleanedName = (options.outputFilename ?? '').trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
    const outputName = cleanedName
      ? cleanedName.toLowerCase().endsWith('.pdf')
        ? cleanedName
        : `${cleanedName}.pdf`
      : `${getBaseFilename(file.name)}-redacted.pdf`;

    onProgress?.(
      100,
      `Done: ${redactedPageCount} page${redactedPageCount === 1 ? '' : 's'} permanently redacted`
    );

    return {
      name: outputName,
      blob: new Blob([saved.slice().buffer], { type: 'application/pdf' }),
      pageCount: totalPages,
      redactedPageCount,
      untouchedPageCount,
      flattenedFormPageCount,
      strippedAnnotsPageCount,
      totalBoxes: boxes.length,
    };
  } catch (err) {
    if (pdfjs) {
      throw mapPdfJsError(err, pdfjs, Boolean(options.password));
    }
    throw normalizeError(err);
  } finally {
    if (loadingTask) {
      try {
        await loadingTask.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}
