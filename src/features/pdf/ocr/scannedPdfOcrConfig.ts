import type { TranslationKey } from '../../../i18n';
import type { OcrLanguage, ScannedPdfOcrResult } from '../../../services/ocrService';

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
  }
> = {
  eng: {
    titleKey: 'pdfOcr.eng.title',
    descriptionKey: 'pdfOcr.eng.description',
    langNameKey: 'ocrOffline.lang.eng',
    downloadSuffix: '-ocr.txt',
  },
  hin: {
    titleKey: 'pdfOcr.hin.title',
    descriptionKey: 'pdfOcr.hin.description',
    langNameKey: 'ocrOffline.lang.hin',
    downloadSuffix: '-hindi-ocr.txt',
  },
  mar: {
    titleKey: 'pdfOcr.mar.title',
    descriptionKey: 'pdfOcr.mar.description',
    langNameKey: 'ocrOffline.lang.mar',
    downloadSuffix: '-marathi-ocr.txt',
  },
};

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
  const base = fileName.replace(/\.pdf$/i, '').trim() || 'document';
  return `${base}${downloadSuffix}`;
}
