import { dedupeOutputFilenames } from '../../lib/batchNames';
import { ToolkitError, normalizeError } from '../../lib/errors';
import { clampFilenameBase, getBaseName, splitFilenameParts } from '../../lib/fileNames';
import { getPdfImageExtension, pdfToImagesBatch } from '../../services/pdf/pdfToImages';
import { createZipBlob } from '../../services/zipService';
import type { QuickActionSettings } from './quickActionConfig';
import {
  QuickActionCancelledError,
  checkQuickActionAborted,
  type QuickActionProcessedItem,
  type QuickActionProgress,
  type QuickActionRunResult,
} from './quickActionPdfRunner';

export async function runPdfToImagesOneByOne(
  files: readonly File[],
  settings: QuickActionSettings,
  onProgress: (p: QuickActionProgress) => void,
  signal?: AbortSignal
): Promise<QuickActionRunResult> {
  checkQuickActionAborted(signal);

  try {
    const { images } = await pdfToImagesBatch(
      files.map((file) => ({ file })),
      {
        format: settings.pdfToImagesFormat,
        dpi: settings.pdfToImagesDpi,
        quality: settings.pdfToImagesFormat === 'image/png' ? undefined : 0.88,
        signal,
      },
      (pct, msg) => {
        onProgress({
          percent: Math.max(0, Math.min(100, pct)),
          currentFile: files.length > 0 ? Math.min(files.length, Math.max(1, Math.ceil((pct / 100) * files.length))) : 1,
          totalFiles: files.length,
          detail: msg,
        });
      }
    );

    checkQuickActionAborted(signal);

    const ext = getPdfImageExtension(settings.pdfToImagesFormat);
    const sizeBySource = new Map<string, number>();
    const pagesBySource = new Map<string, number>();
    for (const file of files) {
      sizeBySource.set(file.name, (sizeBySource.get(file.name) ?? 0) + file.size);
    }
    for (const img of images) {
      const key = img.sourceFileName ?? '';
      pagesBySource.set(key, (pagesBySource.get(key) ?? 0) + 1);
    }

    const items: QuickActionProcessedItem[] = images.map((img, idx) => {
      const sourceName = img.sourceFileName ?? files[0]?.name ?? 'document.pdf';
      const sourceBytes = sizeBySource.get(sourceName) ?? img.blob.size;
      const sourcePages = pagesBySource.get(sourceName) ?? 1;
      const approxOrig = Math.max(1, Math.round(sourceBytes / Math.max(1, sourcePages)));
      return {
        id: `pdf-img-${idx}`,
        stem: getBaseName(sourceName, {
          extension: '.pdf',
          fallback: 'document',
          sanitize: true,
        }),
        ext,
        sourceName,
        blob: img.blob,
        originalSize: approxOrig,
        newSize: img.blob.size,
        pageNumber: img.pageNumber,
        totalPages: sourcePages,
      };
    });

    const totalOriginalSize = files.reduce((sum, file) => sum + file.size, 0);
    const totalNewSize = items.reduce((sum, item) => sum + item.newSize, 0);

    onProgress({
      percent: 100,
      currentFile: files.length,
      totalFiles: files.length,
      detail: '',
    });

    return { items, totalOriginalSize, totalNewSize };
  } catch (err) {
    if (signal?.aborted || (err instanceof Error && err.name === 'AbortError')) {
      throw new QuickActionCancelledError();
    }
    throw err instanceof ToolkitError ? err : normalizeError(err);
  }
}

export async function runCreateZipAction(
  files: readonly File[],
  onProgress: (p: QuickActionProgress) => void,
  signal?: AbortSignal
): Promise<QuickActionRunResult> {
  checkQuickActionAborted(signal);

  onProgress({
    percent: 15,
    currentFile: 1,
    totalFiles: files.length,
    detail: files[0]?.name ?? '',
  });

  try {
    const safeNames = dedupeOutputFilenames(
      files.map((file) => file.name),
      (rawName, idx) => {
        const { base, extension } = splitFilenameParts(rawName);
        const safeBase = clampFilenameBase(base) || `file-${idx + 1}`;
        const cleanExt = extension.replace(/[^.a-zA-Z0-9_-]/g, '');
        return `${safeBase}${cleanExt}`;
      }
    );

    const zipBlob = await createZipBlob(
      files.map((file, idx) => ({
        name: safeNames[idx],
        blob: file,
      })),
      (pct, msg) => {
        checkQuickActionAborted(signal);
        onProgress({
          percent: Math.max(15, Math.min(99, pct)),
          currentFile: files.length,
          totalFiles: files.length,
          detail: msg,
        });
      }
    );

    checkQuickActionAborted(signal);

    const totalOriginalSize = files.reduce((sum, file) => sum + file.size, 0);
    const stem =
      files.length === 1
        ? getBaseName(files[0].name, { fallback: 'archive', sanitize: true })
        : 'files-archive';

    onProgress({
      percent: 100,
      currentFile: files.length,
      totalFiles: files.length,
      detail: '',
    });

    return {
      items: [
        {
          id: 'zip-0',
          stem,
          ext: 'zip',
          sourceName: files[0]?.name ?? 'files.zip',
          blob: zipBlob,
          originalSize: totalOriginalSize,
          newSize: zipBlob.size,
        },
      ],
      totalOriginalSize,
      totalNewSize: zipBlob.size,
    };
  } catch (err) {
    if (signal?.aborted) {
      throw new QuickActionCancelledError();
    }
    throw err instanceof ToolkitError ? err : normalizeError(err);
  }
}
