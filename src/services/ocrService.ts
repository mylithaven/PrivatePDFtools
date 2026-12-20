import { ToolkitError, normalizeError } from '../lib/errors';
import { loadPdfJs, mapPdfJsError } from './pdfService';

export interface OcrResult {
  text: string;
  confidence: number;
  wordCount: number;
  characterCount: number;
}

export interface RunOcrOptions {
  signal?: AbortSignal;
  onProgress?: (progress: number, message: string) => void;
}

export interface ScannedPdfOcrPage {
  pageNumber: number;
  text: string;
  confidence: number;
}

export interface ScannedPdfOcrOptions {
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

const STAGE_LABELS: Record<string, string> = {
  'loading tesseract core': 'Loading OCR engine…',
  'initializing tesseract': 'Initializing OCR engine…',
  'loading language traineddata': 'Loading local English language data…',
  'initializing api': 'Preparing text recognition…',
  'recognizing text': 'Recognizing text…',
};

function formatStatusLabel(rawStatus: string): string {
  const key = rawStatus.trim().toLowerCase();
  return STAGE_LABELS[key] ?? 'Processing image…';
}

function cleanRecognizedText(raw: string | undefined): string {
  return (raw ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .trim();
}

async function createLocalOcrWorker(
  onLog: (status: string, progress: number) => void
) {
  const { createWorker, OEM } = await import('tesseract.js');
  const origin = window.location.origin;

  return createWorker('eng', OEM.LSTM_ONLY, {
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
    worker = await createLocalOcrWorker((rawStatus, pctRaw) => {
      if (aborted) return;
      const label = formatStatusLabel(rawStatus);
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
    loadingTask = pdfjs.getDocument(
      options.password ? { data, password: options.password } : { data }
    );
    const pdfDoc = await loadingTask.promise;

    if (aborted || options.signal?.aborted) {
      await pdfDoc.cleanup();
      throw new ToolkitError('UNKNOWN', 'OCR cancelled.');
    }

    const totalPages = pdfDoc.numPages;
    progressState.totalPages = totalPages;

    options.onProgress?.(5, 'Loading local OCR engine…');
    worker = await createLocalOcrWorker((rawStatus, pctRaw) => {
      if (aborted) return;
      if (progressState.phase === 'init') {
        const label = formatStatusLabel(rawStatus);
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

export const OCR_OFFLINE_ASSETS = [
  '/tesseract/worker.min.js',
  '/tesseract/core/tesseract-core-lstm.wasm.js',
  '/tesseract/core/tesseract-core-simd-lstm.wasm.js',
  '/tesseract/core/tesseract-core-relaxedsimd-lstm.wasm.js',
  '/tesseract/lang/eng.traineddata.gz',
] as const;

async function resolveSwCacheName(): Promise<string> {
  // 1. Ask active service worker directly when controlling this page.
  if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
    const controller = navigator.serviceWorker.controller;
    const fromSw = await new Promise<string | null>((resolve) => {
      const channel = new MessageChannel();
      const timeout = window.setTimeout(() => resolve(null), 1000);
      channel.port1.onmessage = (event: MessageEvent<{ cacheName?: string }>) => {
        window.clearTimeout(timeout);
        resolve(typeof event.data?.cacheName === 'string' ? event.data.cacheName : null);
      };
      try {
        controller.postMessage({ type: 'GET_CACHE_NAME' }, [channel.port2]);
      } catch {
        window.clearTimeout(timeout);
        resolve(null);
      }
    });
    if (fromSw) return fromSw;
  }

  // 2. Parse CACHE_NAME directly from /sw.js so it matches even before SW controls the page.
  try {
    const swRes = await fetch('/sw.js', { cache: 'no-store' });
    if (swRes.ok) {
      const source = await swRes.text();
      const match = source.match(/const\s+CACHE_NAME\s*=\s*['"]([^'"]+)['"]/);
      if (match?.[1]) return match[1];
    }
  } catch {
    // Ignore when offline or unavailable
  }

  // 3. Fall back to an existing private-toolkit-* cache if present.
  if ('caches' in window) {
    const keys = await caches.keys();
    const existing = keys.find((key) => key.startsWith('private-toolkit-'));
    if (existing) return existing;
  }

  return 'private-toolkit-dev-v1';
}

export async function areOcrAssetsCached(): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return false;
  }
  try {
    const cacheName = await resolveSwCacheName();
    const hasCache = await caches.has(cacheName);
    if (!hasCache) return false;
    const cache = await caches.open(cacheName);
    for (const url of OCR_OFFLINE_ASSETS) {
      const match = await cache.match(url);
      if (!match) return false;
    }
    return true;
  } catch {
    return false;
  }
}

export async function cacheOcrAssetsOffline(
  onProgress?: (progress: number, message: string) => void
): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    throw new ToolkitError(
      'UNKNOWN',
      'Cache API is not available in this browser context.'
    );
  }

  const cacheName = await resolveSwCacheName();
  const cache = await caches.open(cacheName);
  const total = OCR_OFFLINE_ASSETS.length;

  for (let i = 0; i < total; i++) {
    const url = OCR_OFFLINE_ASSETS[i];
    const filename = url.split('/').pop() ?? url;
    const basePct = Math.round((i / total) * 100);
    onProgress?.(basePct, `Caching ${filename} (${i + 1}/${total})…`);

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
    onProgress?.(Math.round(((i + 1) / total) * 100), `Cached ${filename} (${i + 1}/${total})`);
  }

  onProgress?.(100, 'Ready offline');
}

