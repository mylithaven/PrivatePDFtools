import type { DownloadableFileItem } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import {
  formatCombinedOcrText,
  sanitizeOcrFilename,
  type ImageOcrExtractedEntry,
  type ImageOcrOutputMode,
} from './ocrOutputHelpers';

export function buildImageOcrOutputs(options: {
  entries: readonly ImageOcrExtractedEntry[];
  queueLength: number;
  outputMode: ImageOcrOutputMode;
  headingTemplate: string;
  filename: string;
  downloadSuffix: string;
}): {
  perFileDownloads: Map<string, DownloadableFileItem>;
  previewText: string;
  downloadItems: DownloadableFileItem[];
} {
  const { entries, queueLength, outputMode, headingTemplate, filename, downloadSuffix } = options;

  const perFileDownloads = new Map<string, DownloadableFileItem>();
  for (const entry of entries) {
    const fallback = getBaseName(entry.sourceName, { sanitize: true, fallback: 'ocr-text' });
    const outName =
      entries.length === 1 && queueLength === 1
        ? sanitizeOcrFilename(filename, downloadSuffix, fallback)
        : entry.outputName;
    perFileDownloads.set(entry.id, {
      name: outName,
      blob: new Blob([entry.result.text], { type: 'text/plain;charset=utf-8' }),
    });
  }

  let previewText = '';
  if (entries.length === 1 && (outputMode === 'per-file' || queueLength === 1)) {
    previewText = entries[0].result.text;
  } else if (entries.length > 0 && outputMode === 'combined') {
    previewText = formatCombinedOcrText(entries, headingTemplate);
  }

  let downloadItems: DownloadableFileItem[] = [];
  if (entries.length > 0) {
    if (outputMode === 'combined' && entries.length > 1) {
      downloadItems = [
        {
          name: sanitizeOcrFilename(filename, downloadSuffix, 'combined-ocr'),
          blob: new Blob([previewText], { type: 'text/plain;charset=utf-8' }),
        },
      ];
    } else {
      downloadItems = entries
        .map((entry) => perFileDownloads.get(entry.id))
        .filter((item): item is DownloadableFileItem => Boolean(item));
    }
  }

  return { perFileDownloads, previewText, downloadItems };
}

export async function copyOcrText(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
      return document.execCommand('copy');
    } finally {
      document.body.removeChild(textarea);
    }
  }
}
