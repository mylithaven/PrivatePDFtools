import type { DownloadableFileItem } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import {
  buildOcrCombinedText,
  formatCombinedPdfOcrText,
  sanitizePdfOcrFilename,
  type PdfOcrExtractedEntry,
  type PdfOcrOutputMode,
} from './scannedPdfOcrConfig';

export function buildPdfOcrOutputs(options: {
  entries: readonly PdfOcrExtractedEntry[];
  queueLength: number;
  outputMode: PdfOcrOutputMode;
  includePageHeaders: boolean;
  headingTemplate: string;
  filename: string;
  downloadSuffix: string;
}): {
  perFileDownloads: Map<string, DownloadableFileItem>;
  previewText: string;
  downloadItems: DownloadableFileItem[];
} {
  const {
    entries,
    queueLength,
    outputMode,
    includePageHeaders,
    headingTemplate,
    filename,
    downloadSuffix,
  } = options;

  const perFileDownloads = new Map<string, DownloadableFileItem>();
  for (const entry of entries) {
    const body = buildOcrCombinedText(entry.result, includePageHeaders);
    const fallback = getBaseName(entry.sourceName, { sanitize: true, fallback: 'ocr-pdf-text' });
    const outName =
      entries.length === 1 && queueLength === 1
        ? sanitizePdfOcrFilename(filename, downloadSuffix, fallback)
        : entry.outputName;
    perFileDownloads.set(entry.id, {
      name: outName,
      blob: new Blob([body], { type: 'text/plain;charset=utf-8' }),
    });
  }

  let previewText = '';
  if (entries.length === 1 && (outputMode === 'per-file' || queueLength === 1)) {
    previewText = buildOcrCombinedText(entries[0].result, includePageHeaders);
  } else if (entries.length > 0 && outputMode === 'combined') {
    previewText = formatCombinedPdfOcrText(entries, includePageHeaders, headingTemplate);
  }

  let downloadItems: DownloadableFileItem[] = [];
  if (entries.length > 0) {
    if (outputMode === 'combined' && entries.length > 1) {
      downloadItems = [
        {
          name: sanitizePdfOcrFilename(filename, downloadSuffix, 'combined-ocr-pdf'),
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
