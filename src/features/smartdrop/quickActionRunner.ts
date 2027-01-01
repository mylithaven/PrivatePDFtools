import { ToolkitError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import {
  runSingleImageOpInWorker,
  type SingleImageOpSpec,
} from '../../services/imageWorkerClient';
import type { QuickActionSettings } from './quickActionConfig';
import type { QuickActionId } from './quickActionNaming';
import {
  checkQuickActionAborted,
  runInPdfQuickWorker,
  runPdfCompressOneByOne,
  type QuickActionProcessedItem,
  type QuickActionProgress,
  type QuickActionRunResult,
} from './quickActionPdfRunner';
import {
  runCreateZipAction,
  runPdfToImagesOneByOne,
} from './quickActionExtraRunner';

export {
  QuickActionCancelledError,
  isQuickActionCancelledError,
  type QuickActionProcessedItem,
  type QuickActionProgress,
  type QuickActionRunResult,
} from './quickActionPdfRunner';

function extensionForImageMime(mime: 'image/jpeg' | 'image/png' | 'image/webp'): string {
  if (mime === 'image/png') return 'png';
  if (mime === 'image/webp') return 'webp';
  return 'jpg';
}

function resolveStripFormatForFile(
  file: File,
  setting: QuickActionSettings['stripFormat']
): 'image/jpeg' | 'image/png' | 'image/webp' {
  if (setting !== 'keep') return setting;
  const mime = (file.type || '').toLowerCase();
  const lower = file.name.toLowerCase();
  if (mime === 'image/png' || lower.endsWith('.png')) return 'image/png';
  if (mime === 'image/webp' || lower.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
}

function buildImageOpForFile(
  actionId: QuickActionId,
  file: File,
  settings: QuickActionSettings
): { spec: SingleImageOpSpec; ext: string } {
  if (actionId === 'compress-target') {
    const targetBytes = Math.max(10, Math.round(settings.targetKb)) * 1024;
    return {
      spec: {
        type: 'compress',
        format: settings.compressFormat,
        quality: 0.82,
        targetSizeBytes: targetBytes,
      },
      ext: extensionForImageMime(settings.compressFormat),
    };
  }

  if (actionId === 'convert') {
    return {
      spec: {
        type: 'convert',
        format: settings.convertFormat,
        quality: 0.9,
      },
      ext: extensionForImageMime(settings.convertFormat),
    };
  }

  if (actionId === 'resize') {
    return {
      spec: {
        type: 'resize',
        width: Math.max(1, Math.round(settings.resizeWidth || 1280)),
        height: Math.max(0, Math.round(settings.resizeHeight || 0)),
        format: settings.resizeFormat,
        quality: 0.9,
        preserveAspect: settings.preserveAspect,
      },
      ext: extensionForImageMime(settings.resizeFormat),
    };
  }

  const format = resolveStripFormatForFile(file, settings.stripFormat);
  return {
    spec: {
      type: 'strip-metadata',
      format,
      quality: 0.92,
    },
    ext: extensionForImageMime(format),
  };
}

async function runImageFilesOneByOne(
  actionId: QuickActionId,
  files: readonly File[],
  settings: QuickActionSettings,
  onProgress: (p: QuickActionProgress) => void,
  signal?: AbortSignal
): Promise<QuickActionRunResult> {
  const items: QuickActionProcessedItem[] = [];

  for (let i = 0; i < files.length; i += 1) {
    checkQuickActionAborted(signal);
    const file = files[i];
    onProgress({
      percent: Math.round((i / files.length) * 95),
      currentFile: i + 1,
      totalFiles: files.length,
      detail: file.name,
    });

    const { spec, ext } = buildImageOpForFile(actionId, file, settings);
    const res = await runSingleImageOpInWorker(file, spec, signal);
    checkQuickActionAborted(signal);

    items.push({
      id: `item-${i}`,
      stem: getBaseName(file.name, { fallback: 'image', sanitize: true }),
      ext,
      sourceName: file.name,
      blob: res.blob,
      originalSize: res.originalSize,
      newSize: res.newSize,
      targetMet: res.targetMet,
    });
  }

  onProgress({
    percent: 100,
    currentFile: files.length,
    totalFiles: files.length,
    detail: '',
  });

  const totalOriginalSize = items.reduce((s, item) => s + item.originalSize, 0);
  const totalNewSize = items.reduce((s, item) => s + item.newSize, 0);
  return { items, totalOriginalSize, totalNewSize };
}

export async function runQuickAction(
  actionId: QuickActionId,
  files: File[],
  settings: QuickActionSettings,
  onProgress: (p: QuickActionProgress) => void,
  signal?: AbortSignal
): Promise<QuickActionRunResult> {
  if (files.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Please select at least one file.');
  }

  switch (actionId) {
    case 'compress-target':
    case 'convert':
    case 'resize':
    case 'strip-location':
      return runImageFilesOneByOne(actionId, files, settings, onProgress, signal);
    case 'combine-pdf':
      return runInPdfQuickWorker(
        {
          type: 'images-to-pdf',
          files,
          pageSize: settings.pdfPageSize,
          marginPt: settings.pdfPageSize === 'fit' ? 0 : 24,
        },
        onProgress,
        signal
      );
    case 'pdf-merge':
      return runInPdfQuickWorker({ type: 'merge', files }, onProgress, signal);
    case 'pdf-split':
      return runInPdfQuickWorker({ type: 'split', files }, onProgress, signal);
    case 'pdf-compress':
      return runPdfCompressOneByOne(files, settings, onProgress, signal);
    case 'pdf-to-images':
      return runPdfToImagesOneByOne(files, settings, onProgress, signal);
    case 'create-zip':
      return runCreateZipAction(files, onProgress, signal);
  }
}
