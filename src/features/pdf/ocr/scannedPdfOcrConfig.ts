import type { TranslationKey } from '../../../i18n';
import { buildSuffixedFilename, dedupeOutputFilenames } from '../../../lib/batchNames';
import {
  buildEditableDownloadFilename,
  clampFilenameBase,
  getBaseName,
  MAX_OUTPUT_FILENAME_BASE_LENGTH,
  splitFilenameParts,
} from '../../../lib/fileNames';
import type { OcrLanguage, ScannedPdfOcrResult } from '../../../services/ocrService';

export const SLOW_PDF_OCR_PAGE_THRESHOLD = 30;

export type PdfOcrOutputMode = 'per-file' | 'combined';
export type PdfOcrItemStatus = 'pending' | 'processing' | 'done' | 'empty' | 'error';

export interface PdfOcrQueueItem {
  id: string;
  file: File;
  pageCount: number | null;
  thumbnailUrl: string | null;
  metaLoading: boolean;
  metaError: string | null;
  needsPassword: boolean;
  passwordError: string | null;
  password?: string;
  status: PdfOcrItemStatus;
  error: string | null;
  pageNumber: number | null;
  totalPages: number | null;
  pageProgress: number;
  phase: 'rendering' | 'recognizing' | 'done' | null;
  result: ScannedPdfOcrResult | null;
}

export interface PdfOcrExtractedEntry {
  id: string;
  sourceName: string;
  outputName: string;
  result: ScannedPdfOcrResult;
}

export const DPI_OPTIONS: ReadonlyArray<{ value: 150 | 200 | 300; label: string; hintKey: TranslationKey }> = [
  { value: 150, label: '150 DPI', hintKey: 'pdfOcr.dpi.150.hint' },
  { value: 200, label: '200 DPI', hintKey: 'pdfOcr.dpi.200.hint' },
  { value: 300, label: '300 DPI', hintKey: 'pdfOcr.dpi.300.hint' },
];

export const PDF_OCR_TOOL_COPY: Record<
  OcrLanguage,
  {
    titleKey: TranslationKey;
    descriptionKey: TranslationKey;
    langNameKey: TranslationKey;
    downloadSuffix: string;
    zipName: string;
  }
> = {
  eng: {
    titleKey: 'pdfOcr.eng.title',
    descriptionKey: 'pdfOcr.eng.description',
    langNameKey: 'ocrOffline.lang.eng',
    downloadSuffix: '-ocr.txt',
    zipName: 'scanned-pdf-ocr-text.zip',
  },
  hin: {
    titleKey: 'pdfOcr.hin.title',
    descriptionKey: 'pdfOcr.hin.description',
    langNameKey: 'ocrOffline.lang.hin',
    downloadSuffix: '-hindi-ocr.txt',
    zipName: 'hindi-pdf-ocr-text.zip',
  },
  mar: {
    titleKey: 'pdfOcr.mar.title',
    descriptionKey: 'pdfOcr.mar.description',
    langNameKey: 'ocrOffline.lang.mar',
    downloadSuffix: '-marathi-ocr.txt',
    zipName: 'marathi-pdf-ocr-text.zip',
  },
};

export function isLargePdfForOcr(pageCount: number | null): boolean {
  return pageCount !== null && pageCount > SLOW_PDF_OCR_PAGE_THRESHOLD;
}

export function buildOcrCombinedText(
  result: Pick<ScannedPdfOcrResult, 'pages'> | null,
  includePageHeaders: boolean
): string {
  if (!result) return '';
  if (result.pages.length <= 1 || !includePageHeaders) {
    return result.pages.map((p) => p.text).filter(Boolean).join('\n\n');
  }
  return result.pages
    .map((p) => `--- Page ${p.pageNumber} ---\n${p.text}`)
    .join('\n\n');
}

export function getOcrDownloadName(fileName: string | null, downloadSuffix: string): string {
  if (!fileName) return `ocr-pdf-text${downloadSuffix}`;
  const { base: suffixBase } = splitFilenameParts(downloadSuffix);
  const maxBaseLength = Math.max(
    0,
    MAX_OUTPUT_FILENAME_BASE_LENGTH - Array.from(suffixBase).length
  );
  const rawBase = getBaseName(fileName, {
    extension: '.pdf',
    sanitize: true,
    fallback: 'document',
  });
  const base =
    clampFilenameBase(rawBase, maxBaseLength) || clampFilenameBase('document', maxBaseLength);
  return `${base}${downloadSuffix}`;
}

export function sanitizePdfOcrFilename(
  raw: string,
  downloadSuffix: string,
  fallbackBase = 'ocr-pdf-text'
): string {
  return buildEditableDownloadFilename(raw, `${fallbackBase}${downloadSuffix}`);
}

export function buildBatchPdfOcrFilenames(
  sourceNames: readonly string[],
  downloadSuffix: string
): string[] {
  const { base: suffixBase } = splitFilenameParts(downloadSuffix);
  const suffixExt = downloadSuffix.slice(suffixBase.length) || '.txt';
  return dedupeOutputFilenames(sourceNames, (name) =>
    buildSuffixedFilename(name, suffixBase, suffixExt, 'document')
  );
}

export function formatCombinedPdfOcrText(
  entries: readonly PdfOcrExtractedEntry[],
  includePageHeaders: boolean,
  headingTemplate: string
): string {
  return entries
    .filter((entry) => entry.result.hasText)
    .map((entry) => {
      const heading = headingTemplate.replace('{name}', entry.sourceName);
      const body = buildOcrCombinedText(entry.result, includePageHeaders);
      return `${heading}\n${body}`;
    })
    .join('\n\n');
}

export function summarizePdfOcrStats(entries: readonly PdfOcrExtractedEntry[]): {
  wordCount: number;
  characterCount: number;
  avgConfidence: number;
} {
  if (entries.length === 0) {
    return { wordCount: 0, characterCount: 0, avgConfidence: 0 };
  }
  let wordCount = 0;
  let characterCount = 0;
  let confidenceSum = 0;
  for (const entry of entries) {
    wordCount += entry.result.wordCount;
    characterCount += entry.result.characterCount;
    confidenceSum += entry.result.confidence;
  }
  return {
    wordCount,
    characterCount,
    avgConfidence: Math.round(confidenceSum / entries.length),
  };
}
