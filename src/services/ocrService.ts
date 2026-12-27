import { ToolkitError, normalizeError } from '../lib/errors';
import { loadPdfJs, mapPdfJsError, openPdfJsDocument } from './pdfService';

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
    totalOfflineSizeLabel: '~14 MB',
  },
  hin: {
    code: 'hin',
    label: 'Hindi',
    nativeLabel: 'हिन्दी',
    scriptLabel: 'Devanagari',
    traineddataUrl: '/tesseract/lang/hin.traineddata.gz',
    traineddataSizeLabel: '~1.4 MB',
    totalOfflineSizeLabel: '~13 MB',
  },
  mar: {
    code: 'mar',
    label: 'Marathi',
    nativeLabel: 'मराठी',
    scriptLabel: 'Devanagari',
    traineddataUrl: '/tesseract/lang/mar.traineddata.gz',
    traineddataSizeLabel: '~1.9 MB',
    totalOfflineSizeLabel: '~13 MB',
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

function formatStatusLabel(rawStatus: string, language: OcrLanguage): string {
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

function cleanRecognizedText(raw: string | undefined): string {
  return (raw ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .trim();
}

async function createLocalOcrWorker(
  language: OcrLanguage,
  onLog: (status: string, progress: number) => void
) {
  const { createWorker, OEM } = await import('tesseract.js');
  const origin = window.location.origin;

  return createWorker(language, OEM.LSTM_ONLY, {
    workerPath: `${origin}/tesseract/worker.min.js`,
    workerBlobURL: false,
    corePath: `${origin}/tesseract/core`,
    langPath: `${origin}/tesseract/lang`,
    gzip: true,
    cacheMethod: 'none',
    logger: (msg) => {
      const pctRaw = typeof msg.progress === 'number' ? msg.progress : 0;
      onLog(msg.status ?? '', pctRaw);
    },
  });
}

export async function runImageOcr(
  file: File,
  options: RunOcrOptions = {}
): Promise<OcrResult> {
  const language: OcrLanguage = options.language ?? 'eng';
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This image file appears to be empty.');
  }
  if (options.signal?.aborted) {
    throw new ToolkitError('UNKNOWN', 'Text recognition cancelled.');
  }

  options.onProgress?.(2, 'Loading OCR module…');

  let worker: Awaited<ReturnType<typeof createLocalOcrWorker>> | null = null;
  let aborted = false;

  const handleAbort = () => {
    aborted = true;
    if (worker) {
      void worker.terminate();
    }
  };
  options.signal?.addEventListener('abort', handleAbort, { once: true });

  try {
    worker = await createLocalOcrWorker(language, (rawStatus, pctRaw) => {
      if (aborted) return;
      const label = formatStatusLabel(rawStatus, language);
      let pct = 5;
      if (rawStatus === 'recognizing text') {
        pct = 35 + Math.round(pctRaw * 63);
      } else if (rawStatus === 'loading language traineddata') {
        pct = 15 + Math.round(pctRaw * 15);
      } else if (rawStatus === 'loading tesseract core') {
        pct = 5 + Math.round(pctRaw * 10);
      } else if (rawStatus === 'initializing api' || rawStatus === 'initializing tesseract') {
        pct = 30;
      }
      options.onProgress?.(Math.min(98, pct), label);
    });

    if (aborted || options.signal?.aborted) {
      throw new ToolkitError('UNKNOWN', 'Text recognition cancelled.');
    }

    const { data } = await worker.recognize(file);
    if (aborted || options.signal?.aborted) {
      throw new ToolkitError('UNKNOWN', 'Text recognition cancelled.');
    }

    const cleanedText = cleanRecognizedText(data.text);
    const characterCount = cleanedText.replace(/\s+/g, '').length;
    const wordCount = cleanedText ? cleanedText.split(/\s+/).filter(Boolean).length : 0;
    const confidence =
      typeof data.confidence === 'number' && Number.isFinite(data.confidence)
        ? Math.max(0, Math.min(100, Math.round(data.confidence)))
        : 0;

    options.onProgress?.(100, 'Text recognition complete');
    return {
      text: cleanedText,
      confidence,
      wordCount,
      characterCount,
    };
  } catch (err) {
    if (aborted || options.signal?.aborted) {
      throw new ToolkitError('UNKNOWN', 'Text recognition cancelled.');
    }
    throw normalizeError(err);
  } finally {
    options.signal?.removeEventListener('abort', handleAbort);
    if (worker) {
      try {
        await worker.terminate();
      } catch {
        // Ignore termination errors
      }
    }
  }
}

export async function runScannedPdfOcr(
  file: File,
  options: ScannedPdfOcrOptions = {}
): Promise<ScannedPdfOcrResult> {
  const language: OcrLanguage = options.language ?? 'eng';
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }
  if (options.signal?.aborted) {
    throw new ToolkitError('UNKNOWN', 'OCR cancelled.');
  }

  let pdfjs: typeof import('pdfjs-dist') | null = null;
  let loadingTask: ReturnType<typeof import('pdfjs-dist').getDocument> | null = null;
  let worker: Awaited<ReturnType<typeof createLocalOcrWorker>> | null = null;
  let aborted = false;

  const handleAbort = () => {
    aborted = true;
    if (worker) {
      void worker.terminate();
    }
  };
  options.signal?.addEventListener('abort', handleAbort, { once: true });

  const progressState = {
    phase: 'init' as 'init' | 'recognize',
    pageNumber: 1,
    totalPages: 1,
  };

  try {
    options.onProgress?.(2, 'Loading PDF renderer…');
    pdfjs = await loadPdfJs();

    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);
    loadingTask = openPdfJsDocument(pdfjs, data, options.password);
    const pdfDoc = await loadingTask.promise;

    if (aborted || options.signal?.aborted) {
      await pdfDoc.cleanup();
      throw new ToolkitError('UNKNOWN', 'OCR cancelled.');
    }

    const totalPages = pdfDoc.numPages;
    progressState.totalPages = totalPages;

    options.onProgress?.(5, 'Loading local OCR engine…');
    worker = await createLocalOcrWorker(language, (rawStatus, pctRaw) => {
      if (aborted) return;
      if (progressState.phase === 'init') {
        const label = formatStatusLabel(rawStatus, language);
        let pct = 6;
        if (rawStatus === 'loading tesseract core') {
          pct = 6 + Math.round(pctRaw * 3);
        } else if (rawStatus === 'loading language traineddata') {
          pct = 9 + Math.round(pctRaw * 4);
        } else if (rawStatus === 'initializing api' || rawStatus === 'initializing tesseract') {
          pct = 13;
        }
        options.onProgress?.(Math.min(14, pct), label);
        return;
      }

      if (rawStatus === 'recognizing text') {
        const pageStart = 14 + ((progressState.pageNumber - 1) / totalPages) * 84;
        const pageSpan = 84 / totalPages;
        const pct = Math.min(98, Math.round(pageStart + pctRaw * pageSpan));
        const pagePct = Math.round(pctRaw * 100);
        options.onProgress?.(
          pct,
          `OCR page ${progressState.pageNumber} of ${totalPages} (${pagePct}%)…`
        );
      }
    });

    if (aborted || options.signal?.aborted) {
      await pdfDoc.cleanup();
      throw new ToolkitError('UNKNOWN', 'OCR cancelled.');
    }

    const dpi = Math.max(72, Math.min(300, options.dpi ?? 200));
    const scale = dpi / 72;
    const pages: ScannedPdfOcrPage[] = [];
    let characterCount = 0;
    let wordCount = 0;
    let confidenceSum = 0;

    progressState.phase = 'recognize';

    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      if (aborted || options.signal?.aborted) {
        throw new ToolkitError('UNKNOWN', 'OCR cancelled.');
      }

      progressState.pageNumber = pageNumber;
      const pageStartPct = Math.round(14 + ((pageNumber - 1) / totalPages) * 84);
      options.onProgress?.(pageStartPct, `Rendering page ${pageNumber} of ${totalPages}…`);

      const page = await pdfDoc.getPage(pageNumber);
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(viewport.width));
      canvas.height = Math.max(1, Math.round(viewport.height));

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        page.cleanup();
        throw new ToolkitError(
          'FILE_TOO_LARGE',
          'Not enough browser memory to render this page at the selected DPI.'
        );
      }

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      try {
        await page.render({ canvas, viewport }).promise;
      } finally {
        page.cleanup();
      }

      if (aborted || options.signal?.aborted) {
        canvas.width = 0;
        canvas.height = 0;
        throw new ToolkitError('UNKNOWN', 'OCR cancelled.');
      }

      options.onProgress?.(pageStartPct, `OCR page ${pageNumber} of ${totalPages}…`);

      let pageText = '';
      let confidence = 0;
      try {
        const result = await worker.recognize(canvas);
        pageText = cleanRecognizedText(result.data.text);
        confidence =
          typeof result.data.confidence === 'number' && Number.isFinite(result.data.confidence)
            ? Math.max(0, Math.min(100, Math.round(result.data.confidence)))
            : 0;
      } finally {
        canvas.width = 0;
        canvas.height = 0;
      }

      if (aborted || options.signal?.aborted) {
        throw new ToolkitError('UNKNOWN', 'OCR cancelled.');
      }

      pages.push({ pageNumber, text: pageText, confidence });
      characterCount += pageText.replace(/\s+/g, '').length;
      if (pageText) {
        wordCount += pageText.split(/\s+/).filter(Boolean).length;
      }
      confidenceSum += confidence;
    }

    await pdfDoc.cleanup();

    const avgConfidence = totalPages > 0 ? Math.round(confidenceSum / totalPages) : 0;
    options.onProgress?.(100, `Completed OCR on ${totalPages} page${totalPages === 1 ? '' : 's'}`);

    return {
      pages,
      pageCount: totalPages,
      confidence: avgConfidence,
      wordCount,
      characterCount,
      hasText: characterCount > 0,
    };
  } catch (err) {
    if (aborted || options.signal?.aborted) {
      throw new ToolkitError('UNKNOWN', 'OCR cancelled.');
    }
    if (pdfjs) {
      throw mapPdfJsError(err, pdfjs, Boolean(options.password));
    }
    throw normalizeError(err);
  } finally {
    options.signal?.removeEventListener('abort', handleAbort);
    if (worker) {
      try {
        await worker.terminate();
      } catch {
        // Ignore termination errors
      }
    }
    if (loadingTask) {
      try {
        await loadingTask.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}

export const OCR_CACHE_NAME = 'toolkit-ocr-v1';

const OCR_BASE_ASSETS = [
  '/tesseract/worker.min.js',
  '/tesseract/core/tesseract-core-lstm.wasm.js',
  '/tesseract/core/tesseract-core-simd-lstm.wasm.js',
  '/tesseract/core/tesseract-core-relaxedsimd-lstm.wasm.js',
] as const;

export const OCR_OFFLINE_ASSETS = [
  ...OCR_BASE_ASSETS,
  OCR_LANGUAGES.eng.traineddataUrl,
] as const;

export function getOcrOfflineAssets(language: OcrLanguage = 'eng'): string[] {
  return [...OCR_BASE_ASSETS, OCR_LANGUAGES[language].traineddataUrl];
}

export async function areOcrAssetsCached(language: OcrLanguage = 'eng'): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return false;
  }
  try {
    const hasCache = await caches.has(OCR_CACHE_NAME);
    if (!hasCache) return false;
    const cache = await caches.open(OCR_CACHE_NAME);
    for (const url of getOcrOfflineAssets(language)) {
      const match = await cache.match(url);
      if (!match) return false;
    }
    return true;
  } catch {
    return false;
  }
}

export interface OcrCacheProgressMeta {
  phase: 'caching' | 'cached' | 'ready';
  filename?: string;
  index: number;
  total: number;
}

export async function cacheOcrAssetsOffline(
  languageOrProgress?:
    | OcrLanguage
    | ((progress: number, message: string, meta?: OcrCacheProgressMeta) => void),
  maybeProgress?: (progress: number, message: string, meta?: OcrCacheProgressMeta) => void
): Promise<void> {
  const language: OcrLanguage =
    typeof languageOrProgress === 'string' ? languageOrProgress : 'eng';
  const onProgress =
    typeof languageOrProgress === 'function' ? languageOrProgress : maybeProgress;

  if (typeof window === 'undefined' || !('caches' in window)) {
    throw new ToolkitError(
      'UNKNOWN',
      'Cache API is not available in this browser context.'
    );
  }

  const cache = await caches.open(OCR_CACHE_NAME);
  const assets = getOcrOfflineAssets(language);
  const total = assets.length;

  for (let i = 0; i < total; i++) {
    const url = assets[i];
    const filename = url.split('/').pop() ?? url;
    const basePct = Math.round((i / total) * 100);
    onProgress?.(basePct, `Caching ${filename} (${i + 1}/${total})…`, {
      phase: 'caching',
      filename,
      index: i + 1,
      total,
    });

    const existing = await cache.match(url);
    if (existing) {
      continue;
    }

    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) {
      throw new ToolkitError(
        'UNKNOWN',
        `Failed to download ${filename} (HTTP ${response.status}).`
      );
    }

    await cache.put(url, response.clone());
    onProgress?.(Math.round(((i + 1) / total) * 100), `Cached ${filename} (${i + 1}/${total})`, {
      phase: 'cached',
      filename,
      index: i + 1,
      total,
    });
  }

  onProgress?.(100, 'Ready offline', {
    phase: 'ready',
    index: total,
    total,
  });
}

