export type OcrLanguage = 'eng' | 'hin' | 'mar';

export interface OcrLanguageConfig {
  code: OcrLanguage;
  label: string;
  nativeLabel: string;
  scriptLabel: string;
  traineddataUrl: string;
  traineddataSizeLabel: string;
  totalOfflineSizeLabel: string;
}

export const OCR_LANGUAGES: Record<OcrLanguage, OcrLanguageConfig> = {
  eng: {
    code: 'eng',
    label: 'English',
    nativeLabel: 'English',
    scriptLabel: 'Latin',
    traineddataUrl: '/tesseract/lang/eng.traineddata.gz',
    traineddataSizeLabel: '~2.9 MB',
    totalOfflineSizeLabel: '~15 MB',
  },
  hin: {
    code: 'hin',
    label: 'Hindi',
    nativeLabel: 'हिन्दी',
    scriptLabel: 'Devanagari',
    traineddataUrl: '/tesseract/lang/hin.traineddata.gz',
    traineddataSizeLabel: '~1.4 MB',
    totalOfflineSizeLabel: '~14 MB',
  },
  mar: {
    code: 'mar',
    label: 'Marathi',
    nativeLabel: 'मराठी',
    scriptLabel: 'Devanagari',
    traineddataUrl: '/tesseract/lang/mar.traineddata.gz',
    traineddataSizeLabel: '~1.9 MB',
    totalOfflineSizeLabel: '~15 MB',
  },
};

export interface OcrResult {
  text: string;
  confidence: number;
  wordCount: number;
  characterCount: number;
}

export interface RunOcrOptions {
  language?: OcrLanguage;
  signal?: AbortSignal;
  onProgress?: (progress: number, message: string) => void;
}

export interface ScannedPdfOcrPage {
  pageNumber: number;
  text: string;
  confidence: number;
}

export interface ScannedPdfOcrOptions {
  language?: OcrLanguage;
  dpi?: number;
  password?: string;
  signal?: AbortSignal;
  onProgress?: (progress: number, message: string) => void;
}

export interface ScannedPdfOcrResult {
  pages: ScannedPdfOcrPage[];
  pageCount: number;
  confidence: number;
  wordCount: number;
  characterCount: number;
  hasText: boolean;
}

export interface OcrCacheProgressMeta {
  phase: 'caching' | 'cached' | 'ready';
  filename?: string;
  index: number;
  total: number;
}

export const OCR_CACHE_NAME = 'toolkit-ocr-v1';

const PDFJS_WASM_OFFLINE_ASSETS = [
  '/pdfjs-wasm/openjpeg.wasm',
  '/pdfjs-wasm/openjpeg_nowasm_fallback.js',
  '/pdfjs-wasm/jbig2.wasm',
  '/pdfjs-wasm/jbig2_nowasm_fallback.js',
  '/pdfjs-wasm/qcms_bg.wasm',
  '/pdfjs-wasm/quickjs-eval.wasm',
  '/pdfjs-wasm/quickjs-eval.js',
] as const;

const OCR_BASE_ASSETS = [
  '/tesseract/worker.min.js',
  '/tesseract/core/tesseract-core-lstm.wasm.js',
  '/tesseract/core/tesseract-core-simd-lstm.wasm.js',
  '/tesseract/core/tesseract-core-relaxedsimd-lstm.wasm.js',
  ...PDFJS_WASM_OFFLINE_ASSETS,
] as const;

export const OCR_OFFLINE_ASSETS = [
  ...OCR_BASE_ASSETS,
  OCR_LANGUAGES.eng.traineddataUrl,
] as const;

export function getOcrOfflineAssets(language: OcrLanguage = 'eng'): string[] {
  return [...OCR_BASE_ASSETS, OCR_LANGUAGES[language].traineddataUrl];
}

export function formatStatusLabel(rawStatus: string, language: OcrLanguage): string {
  const key = rawStatus.trim().toLowerCase();
  const langLabel = OCR_LANGUAGES[language].label;
  switch (key) {
    case 'loading tesseract core':
      return 'Loading OCR engine…';
    case 'initializing tesseract':
      return 'Initializing OCR engine…';
    case 'loading language traineddata':
      return `Loading local ${langLabel} language data…`;
    case 'initializing api':
      return 'Preparing text recognition…';
    case 'recognizing text':
      return 'Recognizing text…';
    default:
      return 'Processing image…';
  }
}

export function cleanRecognizedText(raw: string | undefined): string {
  return (raw ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .trim();
}

export function computeOcrTextStats(text: string): { characterCount: number; wordCount: number } {
  const characterCount = text.replace(/\s+/g, '').length;
  const wordCount = text ? text.split(/\s+/).filter(Boolean).length : 0;
  return { characterCount, wordCount };
}

export function normalizeOcrConfidence(raw: unknown): number {
  return typeof raw === 'number' && Number.isFinite(raw)
    ? Math.max(0, Math.min(100, Math.round(raw)))
    : 0;
}
