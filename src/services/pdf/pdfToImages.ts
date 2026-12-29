import { dedupeOutputFilenames } from '../../lib/batchNames';
import { ToolkitError, normalizeError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import { findTargetQualityBlob } from '../image/encodeTargetSize';
import {
  loadPdfJs,
  mapPdfJsError,
  openPdfJsDocument,
} from './loaders';

export type PdfImageFormat = 'image/jpeg' | 'image/png' | 'image/webp';

export interface PdfToImageResult {
  name: string;
  blob: Blob;
  pageNumber: number;
  width: number;
  height: number;
  targetMet?: boolean;
  usedQuality?: number;
  sourceFileName?: string;
}

export interface PdfToImagesOptions {
  format: PdfImageFormat;
  dpi: number;
  quality?: number;
  targetSizeBytes?: number;
  signal?: AbortSignal;
  password?: string;
  outputBaseName?: string;
}

export interface PdfToImagesBatchItem {
  file: File;
  password?: string;
}

export interface PdfToImagesBatchResult {
  images: PdfToImageResult[];
  targetUnmetCount: number;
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

export function getPdfImageExtension(format: PdfImageFormat): 'jpg' | 'png' | 'webp' {
  if (format === 'image/png') return 'png';
  if (format === 'image/webp') return 'webp';
  return 'jpg';
}

/**
 * Generates collision-free base filenames for a batch of input PDFs so
 * extracted page images never overwrite one another inside ZIP archives
 * or separate downloads.
 */
export function buildPdfToImageBaseNames(pdfFilenames: readonly string[]): string[] {
  return dedupeOutputFilenames(pdfFilenames, (rawName, idx) =>
    getBaseName(rawName, {
      extension: '.pdf',
      fallback: `document-${idx + 1}`,
      sanitize: true,
    })
  );
}

export function buildPdfToImageFilename(
  uniqueBase: string,
  pageNumber: number,
  totalPages: number,
  format: PdfImageFormat
): string {
  const padLength = Math.max(1, String(Math.max(1, totalPages)).length);
  const padded = String(pageNumber).padStart(padLength, '0');
  const ext = getPdfImageExtension(format);
  return `${uniqueBase}-page-${padded}.${ext}`;
}

function encodeCanvasBlob(
  canvas: HTMLCanvasElement,
  format: PdfImageFormat,
  quality?: number
): Promise<Blob> {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(
            new ToolkitError(
              'FILE_TOO_LARGE',
              'Could not encode rendered page. Try a lower DPI.'
            )
          );
          return;
        }
        if (format === 'image/webp' && blob.type !== 'image/webp') {
          reject(
            new ToolkitError(
              'UNSUPPORTED_FORMAT',
              'WebP encoding is not supported in this browser. Try JPG or PNG.'
            )
          );
          return;
        }
        resolve(blob);
      },
      format,
      quality
    );
  });
}

export async function pdfToImages(
  file: File,
  options: PdfToImagesOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfToImageResult[]> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;

  try {
    throwIfAborted(options.signal);
    onProgress?.(5, 'Loading PDF renderer…');
    pdfjs = await loadPdfJs();
    throwIfAborted(options.signal);

    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);
    throwIfAborted(options.signal);

    loadingTask = openPdfJsDocument(pdfjs, data, options.password);
    const pdfDoc = await loadingTask.promise;
    const totalPages = pdfDoc.numPages;

    const baseName =
      options.outputBaseName?.trim() ||
      getBaseName(file.name, { extension: '.pdf', fallback: 'document', sanitize: true });
    const scale = Math.max(0.5, options.dpi / 72);
    const quality =
      options.format === 'image/png'
        ? undefined
        : Math.max(0.1, Math.min(1, options.quality ?? 0.88));
    const useTargetSize =
      options.format !== 'image/png' &&
      options.targetSizeBytes !== undefined &&
      options.targetSizeBytes > 0;

    const results: PdfToImageResult[] = [];

    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      throwIfAborted(options.signal);

      const pct = 8 + Math.round(((pageNumber - 1) / totalPages) * 80);
      onProgress?.(pct, `Converting page ${pageNumber} of ${totalPages}…`);

      const page = await pdfDoc.getPage(pageNumber);
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(viewport.width));
      canvas.height = Math.max(1, Math.round(viewport.height));

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        page.cleanup();
        canvas.width = 0;
        canvas.height = 0;
        throw new ToolkitError(
          'FILE_TOO_LARGE',
          'Not enough browser memory to render this page at the selected DPI.'
        );
      }

      const width = canvas.width;
      const height = canvas.height;
      let blob: Blob;
      let targetMet: boolean | undefined;
      let usedQuality: number | undefined = quality;

      try {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        await page.render({ canvas, viewport }).promise;
        page.cleanup();
        throwIfAborted(options.signal);

        if (useTargetSize && options.targetSizeBytes && options.format !== 'image/png') {
          const lossyFormat = options.format;
          const targeted = await findTargetQualityBlob({
            targetBytes: options.targetSizeBytes,
            format: lossyFormat,
            signal: options.signal,
            encodeAtQuality: (q) => encodeCanvasBlob(canvas, lossyFormat, q),
          });
          blob = targeted.blob;
          targetMet = targeted.targetMet;
          usedQuality = targeted.quality;
        } else {
          blob = await encodeCanvasBlob(canvas, options.format, quality);
        }
      } finally {
        canvas.width = 0;
        canvas.height = 0;
      }

      results.push({
        name: buildPdfToImageFilename(baseName, pageNumber, totalPages, options.format),
        blob,
        pageNumber,
        width,
        height,
        targetMet,
        usedQuality,
        sourceFileName: file.name,
      });
    }

    await pdfDoc.cleanup();
    onProgress?.(88, `Converted ${results.length} page${results.length === 1 ? '' : 's'}`);
    return results;
  } catch (err) {
    if (isAbortError(err) || options.signal?.aborted) {
      throw createAbortError();
    }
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

export async function pdfToImagesBatch(
  items: readonly PdfToImagesBatchItem[],
  options: Omit<PdfToImagesOptions, 'password' | 'outputBaseName'>,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfToImagesBatchResult> {
  if (items.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Please select at least one PDF file.');
  }

  const baseNames = buildPdfToImageBaseNames(items.map((item) => item.file.name));
  const images: PdfToImageResult[] = [];
  let targetUnmetCount = 0;

  for (let i = 0; i < items.length; i += 1) {
    throwIfAborted(options.signal);
    const { file, password } = items[i];
    const startPct = Math.round((i / items.length) * 100);
    const span = 100 / items.length;

    const fileImages = await pdfToImages(
      file,
      {
        ...options,
        password,
        outputBaseName: baseNames[i],
      },
      (subPct, subMsg) => {
        const overall = Math.min(99, Math.round(startPct + (subPct / 100) * span));
        const prefix = items.length > 1 ? `[${i + 1}/${items.length}] ` : '';
        onProgress?.(overall, `${prefix}${subMsg}`);
      }
    );

    for (const img of fileImages) {
      images.push(img);
      if (img.targetMet === false) {
        targetUnmetCount += 1;
      }
    }
  }

  onProgress?.(
    100,
    `Converted ${images.length} page${images.length === 1 ? '' : 's'}`
  );
  return { images, targetUnmetCount };
}
