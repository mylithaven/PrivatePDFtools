import { t } from '../../i18n/runtime';
import { ToolkitError, normalizeError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import {
  loadPdfLib,
  loadPdfLibDocument,
  uint8ToPdfBlob,
  type PdfOutputFile,
} from './loaders';

export function parsePageRanges(input: string, maxPages: number): number[][] {
  const cleaned = input.trim();
  if (!cleaned) {
    throw new ToolkitError('INVALID_FILE', 'Enter at least one page number or range (for example: 1-3, 5).');
  }

  const parts = cleaned.split(',').map((part) => part.trim()).filter(Boolean);
  if (parts.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Enter at least one page number or range (for example: 1-3, 5).');
  }

  const groups: number[][] = [];

  for (const part of parts) {
    if (part.includes('-')) {
      const bounds = part.split('-').map((s) => s.trim());
      if (bounds.length !== 2 || !/^\d+$/.test(bounds[0]) || !/^\d+$/.test(bounds[1])) {
        throw new ToolkitError('INVALID_FILE', `Invalid range "${part}". Use formats like 1-3 or 5.`);
      }
      const start = Number(bounds[0]);
      const end = Number(bounds[1]);
      if (start < 1 || end < 1 || start > maxPages || end > maxPages) {
        throw new ToolkitError(
          'INVALID_FILE',
          `Range "${part}" is outside this document (1–${maxPages}).`
        );
      }
      if (start > end) {
        throw new ToolkitError(
          'INVALID_FILE',
          `Range "${part}" must go from a smaller page number to a larger one.`
        );
      }
      const group: number[] = [];
      for (let p = start; p <= end; p++) {
        group.push(p);
      }
      groups.push(group);
    } else {
      if (!/^\d+$/.test(part)) {
        throw new ToolkitError('INVALID_FILE', `Invalid page "${part}". Enter numbers like 1, 3, or 4-6.`);
      }
      const page = Number(part);
      if (page < 1 || page > maxPages) {
        throw new ToolkitError(
          'INVALID_FILE',
          `Page ${page} is outside this document (1–${maxPages}).`
        );
      }
      groups.push([page]);
    }
  }

  return groups;
}

export async function splitPdfByGroups(
  file: File,
  groups: number[][],
  onProgress?: (progress: number, message: string) => void,
  password?: string,
  signal?: AbortSignal
): Promise<PdfOutputFile[]> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }
  if (groups.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'No pages selected to split.');
  }

  try {
    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }
    onProgress?.(5, 'Loading PDF engine…');
    const { PDFDocument } = await loadPdfLib();
    const sourcePdf = await loadPdfLibDocument(file, password, onProgress);
    const totalSourcePages = sourcePdf.getPageCount();
    const baseName = getBaseName(file.name, { extension: '.pdf', fallback: 'document' });
    const outputs: PdfOutputFile[] = [];

    for (let i = 0; i < groups.length; i++) {
      if (signal?.aborted) {
        throw new DOMException('Aborted', 'AbortError');
      }
      const group = groups[i];
      const indices = group.map((p) => {
        if (p < 1 || p > totalSourcePages) {
          throw new ToolkitError(
            'INVALID_FILE',
            `Page ${p} is outside this document (1–${totalSourcePages}).`
          );
        }
        return p - 1;
      });

      const pct = 42 + Math.round((i / groups.length) * 44);
      onProgress?.(pct, `Creating part ${i + 1} of ${groups.length}…`);

      const outDoc = await PDFDocument.create();
      const copied = await outDoc.copyPages(sourcePdf, indices);
      for (const page of copied) {
        outDoc.addPage(page);
      }

      const bytes = await outDoc.save();
      const label =
        group.length === 1
          ? `page-${group[0]}`
          : `pages-${group[0]}-${group[group.length - 1]}`;

      outputs.push({
        name: `${baseName}-${label}.pdf`,
        blob: uint8ToPdfBlob(bytes),
        pageCount: group.length,
      });
    }

    onProgress?.(88, `Created ${outputs.length} PDF file${outputs.length === 1 ? '' : 's'}`);
    return outputs;
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw err;
    }
    throw normalizeError(err);
  }
}

export async function splitPdfEveryPage(
  file: File,
  onProgress?: (progress: number, message: string) => void,
  password?: string,
  signal?: AbortSignal
): Promise<PdfOutputFile[]> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  try {
    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }
    onProgress?.(5, 'Loading PDF engine…');
    const { PDFDocument } = await loadPdfLib();
    const sourcePdf = await loadPdfLibDocument(file, password, onProgress);
    const totalPages = sourcePdf.getPageCount();
    const baseName = getBaseName(file.name, { extension: '.pdf', fallback: 'document' });
    const padLength = String(totalPages).length;
    const outputs: PdfOutputFile[] = [];

    for (let i = 0; i < totalPages; i++) {
      if (signal?.aborted) {
        throw new DOMException('Aborted', 'AbortError');
      }
      const pct = 42 + Math.round((i / totalPages) * 44);
      onProgress?.(pct, `Splitting page ${i + 1} of ${totalPages}…`);

      const outDoc = await PDFDocument.create();
      const [copied] = await outDoc.copyPages(sourcePdf, [i]);
      outDoc.addPage(copied);
      const bytes = await outDoc.save();
      const pageNum = String(i + 1).padStart(padLength, '0');

      outputs.push({
        name: `${baseName}-page-${pageNum}.pdf`,
        blob: uint8ToPdfBlob(bytes),
        pageCount: 1,
      });
    }

    onProgress?.(88, `Split into ${totalPages} PDF file${totalPages === 1 ? '' : 's'}`);
    return outputs;
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw err;
    }
    throw normalizeError(err);
  }
}

export async function extractPdfPages(
  file: File,
  pageNumbers: number[],
  outputFilename?: string,
  onProgress?: (progress: number, message: string) => void,
  password?: string
): Promise<PdfOutputFile> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }
  if (pageNumbers.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Select at least one page to extract.');
  }

  try {
    onProgress?.(10, 'Loading PDF engine…');
    const { PDFDocument } = await loadPdfLib();
    const sourcePdf = await loadPdfLibDocument(file, password, onProgress);
    const totalPages = sourcePdf.getPageCount();

    const indices = pageNumbers.map((p) => {
      if (p < 1 || p > totalPages) {
        throw new ToolkitError(
          'INVALID_FILE',
          `Page ${p} is outside this document (1–${totalPages}).`
        );
      }
      return p - 1;
    });

    onProgress?.(
      55,
      t(indices.length === 1 ? 'extractPages.serviceExtractingOne' : 'extractPages.serviceExtractingMany').replace(
        '{count}',
        String(indices.length)
      )
    );
    const outDoc = await PDFDocument.create();
    const copied = await outDoc.copyPages(sourcePdf, indices);
    for (const page of copied) {
      outDoc.addPage(page);
    }

    onProgress?.(85, t('extractPages.serviceSaving'));
    const bytes = await outDoc.save();
    const baseName = getBaseName(file.name, { extension: '.pdf', fallback: 'document' });
    const name = outputFilename?.trim()
      ? outputFilename.trim().toLowerCase().endsWith('.pdf')
        ? outputFilename.trim()
        : `${outputFilename.trim()}.pdf`
      : `${baseName}-extracted.pdf`;

    onProgress?.(
      100,
      t(indices.length === 1 ? 'extractPages.statusExtractedOne' : 'extractPages.statusExtractedMany').replace(
        '{count}',
        String(indices.length)
      )
    );
    return {
      name,
      blob: uint8ToPdfBlob(bytes),
      pageCount: indices.length,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}
