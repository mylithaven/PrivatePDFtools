import { getBaseName } from '../../../lib/fileNames';
import type { PdfToTextResult } from '../../../services/pdfService';

export type PdfToTextOutputMode = 'per-file' | 'combined';

export interface PdfToTextExtractedEntry {
  id: string;
  sourceName: string;
  outputName: string;
  extracted: PdfToTextResult;
}

export function formatSinglePdfText(
  extracted: PdfToTextResult,
  options: {
    includePageHeaders: boolean;
    pageHeaderTemplate: string;
  }
): string {
  const { includePageHeaders, pageHeaderTemplate } = options;
  if (!extracted.hasText) return '';
  if (extracted.pages.length <= 1 || !includePageHeaders) {
    return extracted.pages
      .map((p) => p.text)
      .filter((text) => text.trim().length > 0)
      .join('\n\n');
  }
  return extracted.pages
    .filter((p) => p.text.trim().length > 0)
    .map((p) => `${pageHeaderTemplate.replace('{page}', String(p.pageNumber))}\n${p.text}`)
    .join('\n\n');
}

export function formatCombinedPdfTexts(
  entries: readonly PdfToTextExtractedEntry[],
  options: {
    includePageHeaders: boolean;
    pageHeaderTemplate: string;
    fileHeadingTemplate: string;
  }
): string {
  const { includePageHeaders, pageHeaderTemplate, fileHeadingTemplate } = options;
  const sections: string[] = [];

  for (const entry of entries) {
    if (!entry.extracted.hasText) continue;
    const body = formatSinglePdfText(entry.extracted, {
      includePageHeaders,
      pageHeaderTemplate,
    });
    if (!body) continue;
    const heading = fileHeadingTemplate.replace('{name}', entry.sourceName);
    sections.push(`${heading}\n\n${body}`);
  }

  return sections.join('\n\n\n');
}

export function buildCombinedTxtFilename(
  customFilename: string,
  fallbackBase = 'combined-text'
): string {
  const cleaned = customFilename.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
  const base = getBaseName(cleaned || fallbackBase, {
    extension: '.txt',
    sanitize: true,
    fallback: fallbackBase,
  });
  return `${base}.txt`;
}
