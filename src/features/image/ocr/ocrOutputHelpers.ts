import { buildSuffixedFilename, dedupeOutputFilenames } from '../../../lib/batchNames';
import {
  clampFilenameBase,
  getBaseName,
  MAX_OUTPUT_FILENAME_BASE_LENGTH,
  splitFilenameParts,
} from '../../../lib/fileNames';
import type { OcrResult } from '../../../services/ocrService';

export type ImageOcrOutputMode = 'per-file' | 'combined';

export interface ImageOcrExtractedEntry {
  id: string;
  sourceName: string;
  outputName: string;
  result: OcrResult;
}

export function sanitizeOcrFilename(
  rawName: string,
  suffix: string,
  fallbackBase = 'ocr-text'
): string {
  const { base: suffixBase } = splitFilenameParts(suffix);
  const suffixExt = suffix.slice(suffixBase.length) || '.txt';
  const trimmed = rawName.trim();
  const withoutSuffix =
    suffixBase && trimmed.toLowerCase().endsWith(suffix.toLowerCase())
      ? trimmed.slice(0, -suffix.length)
      : trimmed;
  const maxBaseLength = Math.max(
    0,
    MAX_OUTPUT_FILENAME_BASE_LENGTH - Array.from(suffixBase).length
  );
  const rawBase = getBaseName(withoutSuffix, {
    extension: suffixExt,
    sanitize: true,
    fallback: fallbackBase,
  });
  const base =
    clampFilenameBase(rawBase, maxBaseLength) || clampFilenameBase(fallbackBase, maxBaseLength);
  return `${base}${suffix}`;
}

export function buildBatchOcrFilenames(
  inputNames: readonly string[],
  suffix: string,
  options: {
    fallbackBase?: string;
    singleCustomFilename?: string;
  } = {}
): string[] {
  const { fallbackBase = 'ocr-text', singleCustomFilename } = options;

  if (inputNames.length === 1 && singleCustomFilename !== undefined) {
    const cleaned = singleCustomFilename.trim();
    if (cleaned) {
      return [sanitizeOcrFilename(cleaned, suffix, fallbackBase)];
    }
  }

  const { base: suffixBase } = splitFilenameParts(suffix);
  const suffixExt = suffix.slice(suffixBase.length) || '.txt';
  return dedupeOutputFilenames(inputNames, (name) =>
    buildSuffixedFilename(name, suffixBase, suffixExt, fallbackBase)
  );
}

export function formatCombinedOcrText(
  entries: readonly ImageOcrExtractedEntry[],
  headingTemplate: string
): string {
  const sections: string[] = [];
  for (const entry of entries) {
    if (entry.result.characterCount === 0 || !entry.result.text.trim()) continue;
    const heading = headingTemplate.replace('{name}', entry.sourceName);
    sections.push(`${heading}\n\n${entry.result.text}`);
  }
  return sections.join('\n\n\n');
}

export function summarizeOcrStats(entries: readonly ImageOcrExtractedEntry[]): {
  wordCount: number;
  characterCount: number;
  avgConfidence: number;
} {
  let wordCount = 0;
  let characterCount = 0;
  let confidenceSum = 0;
  let confidenceCount = 0;

  for (const entry of entries) {
    if (entry.result.characterCount === 0) continue;
    wordCount += entry.result.wordCount;
    characterCount += entry.result.characterCount;
    confidenceSum += entry.result.confidence;
    confidenceCount += 1;
  }

  return {
    wordCount,
    characterCount,
    avgConfidence: confidenceCount > 0 ? Math.round(confidenceSum / confidenceCount) : 0,
  };
}
