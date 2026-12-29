import type { TranslationKey } from '../../../i18n';
import { buildSuffixedFilename, dedupeOutputFilenames } from '../../../lib/batchNames';
import { runSequentialBatch } from '../../../lib/batchRunner';
import { getImageDimensions, type ImageTransformResult } from '../../../services/imageService';
import { runSingleImageOpInWorker } from '../../../services/imageWorkerClient';
import { createZipBlob } from '../../../services/zipService';

export type ResizeMode = 'dimensions' | 'percent' | 'presets';
export type ResizeFormat = 'image/jpeg' | 'image/png' | 'image/webp';

export interface ResizePreset {
  id: string;
  labelKey: TranslationKey;
  width: number;
  height: number;
}

export const RESIZE_PRESETS: readonly ResizePreset[] = [
  { id: 'profile', labelKey: 'imageResize.preset.profile', width: 400, height: 400 },
  { id: 'social-square', labelKey: 'imageResize.preset.socialSquare', width: 1080, height: 1080 },
  { id: 'social-link', labelKey: 'imageResize.preset.socialLink', width: 1200, height: 630 },
  { id: 'social-story', labelKey: 'imageResize.preset.socialStory', width: 1080, height: 1920 },
  { id: 'thumb-hd', labelKey: 'imageResize.preset.thumbHd', width: 320, height: 180 },
  { id: 'thumb-yt', labelKey: 'imageResize.preset.thumbYt', width: 1280, height: 720 },
];

export function defaultFormatForFile(file: File): ResizeFormat {
  const mime = file.type.toLowerCase();
  if (mime === 'image/png') return 'image/png';
  if (mime === 'image/webp') return 'image/webp';
  return 'image/jpeg';
}

export function extForResizeFormat(format: ResizeFormat): string {
  if (format === 'image/png') return 'png';
  if (format === 'image/webp') return 'webp';
  return 'jpg';
}

export function computeResizeDims(options: {
  mode: ResizeMode;
  percentage: number;
  selectedPresetId: string;
  targetWidth: string;
  targetHeight: string;
  keepAspect: boolean;
  itemCount: number;
  origW: number | null;
  origH: number | null;
}): { width: number; height: number } | null {
  const {
    mode,
    percentage,
    selectedPresetId,
    targetWidth,
    targetHeight,
    keepAspect,
    itemCount,
    origW,
    origH,
  } = options;

  if (mode === 'percent') {
    if (!origW || !origH) return null;
    const factor = percentage / 100;
    return {
      width: Math.max(1, Math.round(origW * factor)),
      height: Math.max(1, Math.round(origH * factor)),
    };
  }
  if (mode === 'presets') {
    const preset = RESIZE_PRESETS.find((p) => p.id === selectedPresetId);
    return preset ? { width: preset.width, height: preset.height } : null;
  }
  const w = Math.round(Number(targetWidth));
  const h = Math.round(Number(targetHeight));
  if (!Number.isFinite(w) || !Number.isFinite(h) || w < 1 || h < 1) return null;
  if (itemCount > 1 && keepAspect && origW && origH) {
    const scale = Math.min(w / origW, h / origH);
    return {
      width: Math.max(1, Math.round(origW * scale)),
      height: Math.max(1, Math.round(origH * scale)),
    };
  }
  return { width: w, height: h };
}

export interface ResizeBatchInputItem {
  file: File;
  origWidth: number | null;
  origHeight: number | null;
}

export async function executeResizeBatch(options: {
  items: readonly ResizeBatchInputItem[];
  format: ResizeFormat;
  quality: number;
  targetSizeBytes?: number;
  computeDims: (origW: number | null, origH: number | null) => { width: number; height: number } | null;
  signal: AbortSignal;
  onItemProgress: (completed: number, total: number) => void;
  onZipProgress: (pct: number, msg: string) => void;
}): Promise<{
  aborted: boolean;
  results: ImageTransformResult[];
  zipBlob: Blob | null;
  zipFilename: string;
}> {
  const { items, format, quality, targetSizeBytes, computeDims, signal, onItemProgress, onZipProgress } =
    options;
  const ext = extForResizeFormat(format);

  const itemDimsList = await Promise.all(
    items.map(async (item) =>
      item.origWidth && item.origHeight
        ? { width: item.origWidth, height: item.origHeight }
        : getImageDimensions(item.file)
    )
  );
  if (signal.aborted) {
    return { aborted: true, results: [], zipBlob: null, zipFilename: '' };
  }

  const resolvedOutputs = itemDimsList.map((orig) => computeDims(orig.width, orig.height));
  if (resolvedOutputs.some((dims) => dims === null)) {
    throw new Error('Enter valid pixel dimensions.');
  }

  const targetDims = resolvedOutputs as Array<{ width: number; height: number }>;
  const dedupedNames = dedupeOutputFilenames(
    items.map((item) => item.file.name),
    (name, idx) =>
      buildSuffixedFilename(name, `-${targetDims[idx].width}x${targetDims[idx].height}`, `.${ext}`, 'image')
  );

  const outcome = await runSequentialBatch(
    items,
    async (item, index, itemSignal) => {
      const dims = targetDims[index];
      const workerRes = await runSingleImageOpInWorker(
        item.file,
        {
          type: 'resize',
          width: dims.width,
          height: dims.height,
          format,
          quality: quality / 100,
          targetSizeBytes,
          preserveAspect: false,
        },
        itemSignal
      );
      return {
        name: dedupedNames[index],
        blob: workerRes.blob,
        originalSize: workerRes.originalSize,
        newSize: workerRes.newSize,
        width: workerRes.width,
        height: workerRes.height,
        originalWidth: workerRes.originalWidth,
        originalHeight: workerRes.originalHeight,
        usedQuality: workerRes.usedQuality,
        targetMet: workerRes.targetMet,
      };
    },
    {
      signal,
      onProgress: ({ completed, total }) => onItemProgress(completed, total),
    }
  );

  if (outcome.aborted || signal.aborted) {
    return { aborted: true, results: [], zipBlob: null, zipFilename: '' };
  }

  const results = outcome.results;
  if (results.length <= 1) {
    return { aborted: false, results, zipBlob: null, zipFilename: '' };
  }

  const archiveBlob = await createZipBlob(
    results.map((r) => ({ name: r.name, blob: r.blob })),
    (pct, msg) => {
      if (!signal.aborted) {
        onZipProgress(pct, msg);
      }
    }
  );
  if (signal.aborted) {
    return { aborted: true, results: [], zipBlob: null, zipFilename: '' };
  }

  return {
    aborted: false,
    results,
    zipBlob: archiveBlob,
    zipFilename: `resized-images-${ext}.zip`,
  };
}
