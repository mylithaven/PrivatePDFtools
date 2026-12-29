import { dedupeOutputFilenames } from '../../lib/batchNames';
import { ToolkitError, normalizeError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import {
  loadPdfLib,
  loadPdfLibDocument,
  uint8ToPdfBlob,
  type PdfOutputFile,
} from './loaders';
import { applyPdfPageEdits } from './pages';

export interface ReversePdfBatchItem {
  file: File;
  password?: string;
}

export interface ReversePdfBatchOptions {
  reversed?: boolean;
  outputFilename?: string;
  signal?: AbortSignal;
}

export interface ReversePdfBatchResult {
  files: PdfOutputFile[];
  totalPages: number;
}

function createAbortError(): Error {
  const err = new Error('Operation cancelled.');
  err.name = 'AbortError';
  return err;
}

function isAbortError(err: unknown): boolean {
  return err instanceof Error && err.name === 'AbortError';
}

function throwIfAborted(signal?: AbortSignal): void {
  if (signal?.aborted) {
    throw createAbortError();
  }
}

export function dedupeReversedPdfNames(
  inputNames: readonly string[],
  suffix = 'reversed'
): string[] {
  return dedupeOutputFilenames(inputNames, (rawName, idx) => {
    const base = getBaseName(rawName, {
      extension: '.pdf',
      sanitize: true,
      fallback: `document-${idx + 1}`,
    });
    return `${base}-${suffix}.pdf`;
  });
}

export async function reverseSinglePdf(
  file: File,
  options: {
    reversed?: boolean;
    outputFilename?: string;
    password?: string;
    signal?: AbortSignal;
  } = {},
  onProgress?: (progress: number, message: string) => void
): Promise<PdfOutputFile> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  throwIfAborted(options.signal);
  const reversed = options.reversed ?? true;

  try {
    onProgress?.(5, 'Loading PDF engine…');
    const { PDFDocument } = await loadPdfLib();
    const sourcePdf = await loadPdfLibDocument(file, options.password, onProgress);
    throwIfAborted(options.signal);

    const totalPages = sourcePdf.getPageCount();
    const indices = Array.from({ length: totalPages }, (_, idx) =>
      reversed ? totalPages - 1 - idx : idx
    );

    if (options.outputFilename?.trim()) {
      const specs = indices.map((i) => ({ sourcePageNumber: i + 1, rotation: 0 }));
      return await applyPdfPageEdits(
        file,
        specs,
        options.outputFilename,
        onProgress,
        options.password
      );
    }

    const outDoc = await PDFDocument.create();
    for (let i = 0; i < indices.length; i += 1) {
      throwIfAborted(options.signal);
      const pct = 42 + Math.round((i / Math.max(1, indices.length)) * 46);
      onProgress?.(pct, `Building page ${i + 1} of ${indices.length}…`);
      const [copied] = await outDoc.copyPages(sourcePdf, [indices[i]]);
      outDoc.addPage(copied);
    }

    throwIfAborted(options.signal);
    onProgress?.(92, 'Saving PDF…');
    const bytes = await outDoc.save();
    const baseName = getBaseName(file.name, {
      extension: '.pdf',
      sanitize: true,
      fallback: 'document',
    });

    onProgress?.(100, `Saved ${totalPages} page${totalPages === 1 ? '' : 's'}`);
    return {
      name: `${baseName}-${reversed ? 'reversed' : 'ordered'}.pdf`,
      blob: uint8ToPdfBlob(bytes),
      pageCount: totalPages,
    };
  } catch (err) {
    if (isAbortError(err) || options.signal?.aborted) {
      throw createAbortError();
    }
    throw normalizeError(err);
  }
}

export async function reversePdfBatch(
  items: readonly ReversePdfBatchItem[],
  options: ReversePdfBatchOptions = {},
  onProgress?: (progress: number, message: string) => void
): Promise<ReversePdfBatchResult> {
  if (items.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Please select at least one PDF file.');
  }

  const reversed = options.reversed ?? true;
  const suffix = reversed ? 'reversed' : 'ordered';
  const dedupedNames = dedupeReversedPdfNames(
    items.map((item) => item.file.name),
    suffix
  );

  const files: PdfOutputFile[] = [];
  let totalPages = 0;

  for (let i = 0; i < items.length; i += 1) {
    throwIfAborted(options.signal);
    const { file, password } = items[i];
    const startPct = Math.round((i / items.length) * 100);
    const span = 100 / items.length;
    const targetName =
      items.length === 1 && options.outputFilename?.trim()
        ? options.outputFilename
        : dedupedNames[i];

    const out = await reverseSinglePdf(
      file,
      {
        reversed,
        outputFilename: targetName,
        password,
        signal: options.signal,
      },
      (subPct, subMsg) => {
        const overall = Math.min(99, Math.round(startPct + (subPct / 100) * span));
        const prefix = items.length > 1 ? `[${i + 1}/${items.length}] ` : '';
        onProgress?.(overall, `${prefix}${subMsg}`);
      }
    );

    files.push(out);
    totalPages += out.pageCount;
  }

  onProgress?.(100, `Reversed ${files.length} PDF${files.length === 1 ? '' : 's'}`);
  return { files, totalPages };
}
