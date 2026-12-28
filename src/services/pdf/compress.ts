import { ToolkitError, normalizeError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import {
  checkCompressionAborted,
  compressWithTargetSize,
  runSinglePass,
} from './compressEngine';
import { dedupeCompressedPdfNames } from './compressTarget';
import {
  loadPdfJs,
  loadPdfLib,
  mapPdfJsError,
  openPdfJsDocument,
  type PdfOutputFile,
} from './loaders';

export interface CompressPdfOptions {
  dpi: number;
  quality: number;
  /** Optional target compressed file size in bytes (per PDF). */
  targetSizeBytes?: number;
  password?: string;
  signal?: AbortSignal;
}

export interface CompressPdfResult extends PdfOutputFile {
  originalSize: number;
  compressedSize: number;
  isLarger: boolean;
  usedDpi?: number;
  usedQuality?: number;
  targetMet?: boolean;
}

export interface CompressPdfBatchItem {
  file: File;
  password?: string;
}

export interface CompressPdfBatchResult {
  results: CompressPdfResult[];
  totalOriginalSize: number;
  totalCompressedSize: number;
  savedPercent: number;
}

export async function compressPdf(
  file: File,
  options: CompressPdfOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<CompressPdfResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;

  try {
    onProgress?.(4, 'Loading PDF engines…');
    const [loadedPdfJs, { PDFDocument }] = await Promise.all([loadPdfJs(), loadPdfLib()]);
    pdfjs = loadedPdfJs;

    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);

    loadingTask = openPdfJsDocument(pdfjs, data, options.password);
    const sourceDoc = await loadingTask.promise;
    const totalPages = sourceDoc.numPages;

    let blob: Blob;
    let usedDpi = options.dpi;
    let usedQuality = Math.max(0.1, Math.min(1, options.quality));
    let targetMet: boolean | undefined;

    if (options.targetSizeBytes && options.targetSizeBytes > 0) {
      const targeted = await compressWithTargetSize(
        PDFDocument,
        sourceDoc,
        totalPages,
        options.targetSizeBytes,
        options.signal,
        onProgress
      );
      blob = targeted.blob;
      usedDpi = targeted.usedDpi;
      usedQuality = targeted.usedQuality;
      targetMet = targeted.targetMet;
    } else {
      blob = await runSinglePass(
        PDFDocument,
        sourceDoc,
        totalPages,
        options.dpi,
        usedQuality,
        options.signal,
        (pageNumber) => {
          const pct = 8 + Math.round(((pageNumber - 1) / totalPages) * 80);
          onProgress?.(pct, `Compressing page ${pageNumber} of ${totalPages}…`);
        }
      );
    }

    await sourceDoc.cleanup();

    onProgress?.(94, 'Saving compressed PDF…');
    const baseName = getBaseName(file.name, { extension: '.pdf', fallback: 'document' });
    const originalSize = file.size;
    const compressedSize = blob.size;
    const isLarger = compressedSize >= originalSize;

    onProgress?.(
      100,
      isLarger
        ? 'Finished (output is larger than original)'
        : `Compressed ${totalPages} page${totalPages === 1 ? '' : 's'}`
    );

    return {
      name: `${baseName}-compressed.pdf`,
      blob,
      pageCount: totalPages,
      originalSize,
      compressedSize,
      isLarger,
      usedDpi,
      usedQuality,
      targetMet,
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

export async function compressPdfBatch(
  items: readonly CompressPdfBatchItem[],
  options: Omit<CompressPdfOptions, 'password'>,
  onProgress?: (progress: number, message: string) => void
): Promise<CompressPdfBatchResult> {
  if (items.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Please select at least one PDF file.');
  }

  const dedupedNames = dedupeCompressedPdfNames(items.map((item) => item.file.name));
  const results: CompressPdfResult[] = [];

  for (let i = 0; i < items.length; i += 1) {
    checkCompressionAborted(options.signal);
    const { file, password } = items[i];
    const startPct = Math.round((i / items.length) * 100);
    const span = 100 / items.length;

    const compressed = await compressPdf(
      file,
      {
        ...options,
        password,
      },
      (subPct, subMsg) => {
        const overall = Math.min(99, Math.round(startPct + (subPct / 100) * span));
        const prefix = items.length > 1 ? `[${i + 1}/${items.length}] ` : '';
        onProgress?.(overall, `${prefix}${subMsg}`);
      }
    );

    results.push({
      ...compressed,
      name: dedupedNames[i],
    });
  }

  const totalOriginalSize = results.reduce((sum, item) => sum + item.originalSize, 0);
  const totalCompressedSize = results.reduce((sum, item) => sum + item.compressedSize, 0);
  const savedPercent =
    totalOriginalSize > 0
      ? Math.round(((totalOriginalSize - totalCompressedSize) / totalOriginalSize) * 100)
      : 0;

  onProgress?.(
    100,
    `Compressed ${results.length} PDF${results.length === 1 ? '' : 's'}`
  );

  return {
    results,
    totalOriginalSize,
    totalCompressedSize,
    savedPercent,
  };
}
