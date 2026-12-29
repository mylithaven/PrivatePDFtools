import { ToolkitError, normalizeError } from '../../lib/errors';
import {
  cleanRecognizedText,
  computeOcrTextStats,
  formatStatusLabel,
  normalizeOcrConfidence,
  type OcrLanguage,
  type OcrResult,
} from './ocrConfig';

export interface OcrWorkerSession {
  language: OcrLanguage;
  recognize: (
    image: File | HTMLCanvasElement,
    onProgress?: (progress: number, message: string) => void
  ) => Promise<OcrResult>;
  terminate: () => Promise<void>;
}

export interface CreateLocalOcrSessionOptions {
  signal?: AbortSignal;
  onProgress?: (progress: number, message: string) => void;
}

/**
 * Creates a single local Tesseract.js worker session for a given language
 * so batch queues can reuse one WASM core + traineddata instance and terminate
 * it cleanly at the end or immediately on abort (PERF-2, PRIV-6).
 */
export async function createLocalOcrSession(
  language: OcrLanguage,
  options: CreateLocalOcrSessionOptions = {}
): Promise<OcrWorkerSession> {
  if (options.signal?.aborted) {
    throw new DOMException('OCR cancelled.', 'AbortError');
  }

  let terminated = false;
  let activeRecognizeProgress: ((progress: number, message: string) => void) | null = null;
  let worker: Awaited<ReturnType<(typeof import('tesseract.js'))['createWorker']>> | null = null;
  let terminatePromise: Promise<void> | null = null;

  const terminate = async (): Promise<void> => {
    if (terminatePromise) return terminatePromise;
    terminated = true;
    activeRecognizeProgress = null;
    terminatePromise = (async () => {
      if (worker) {
        const current = worker;
        worker = null;
        try {
          await current.terminate();
        } catch {
          // Ignore termination errors during cleanup
        }
      }
    })();
    return terminatePromise;
  };

  const handleAbort = () => {
    void terminate();
  };
  options.signal?.addEventListener('abort', handleAbort, { once: true });

  try {
    options.onProgress?.(5, 'Loading OCR module…');
    const { createWorker, OEM } = await import('tesseract.js');
    if (terminated || options.signal?.aborted) {
      throw new DOMException('OCR cancelled.', 'AbortError');
    }

    const origin = window.location.origin;
    worker = await createWorker(language, OEM.LSTM_ONLY, {
      workerPath: `${origin}/tesseract/worker.min.js`,
      workerBlobURL: false,
      corePath: `${origin}/tesseract/core`,
      langPath: `${origin}/tesseract/lang`,
      gzip: true,
      cacheMethod: 'none',
      logger: (msg) => {
        if (terminated || options.signal?.aborted) return;
        const rawStatus = msg.status ?? '';
        const pctRaw = typeof msg.progress === 'number' ? msg.progress : 0;
        const label = formatStatusLabel(rawStatus, language);

        if (activeRecognizeProgress) {
          const pct = rawStatus === 'recognizing text' ? Math.round(pctRaw * 100) : 0;
          activeRecognizeProgress(Math.min(99, Math.max(0, pct)), label);
          return;
        }

        let pct = 10;
        if (rawStatus === 'loading tesseract core') {
          pct = 10 + Math.round(pctRaw * 35);
        } else if (rawStatus === 'loading language traineddata') {
          pct = 45 + Math.round(pctRaw * 35);
        } else if (rawStatus === 'initializing api' || rawStatus === 'initializing tesseract') {
          pct = 88;
        }
        options.onProgress?.(Math.min(95, pct), label);
      },
    });

    if (terminated || options.signal?.aborted) {
      await terminate();
      throw new DOMException('OCR cancelled.', 'AbortError');
    }

    options.onProgress?.(100, formatStatusLabel('initializing api', language));
  } catch (err) {
    options.signal?.removeEventListener('abort', handleAbort);
    await terminate();
    if (terminated || options.signal?.aborted) {
      throw new DOMException('OCR cancelled.', 'AbortError');
    }
    throw normalizeError(err);
  }

  return {
    language,
    recognize: async (image, onProgress) => {
      if (terminated || options.signal?.aborted || !worker) {
        throw new DOMException('OCR cancelled.', 'AbortError');
      }
      if (image instanceof File && image.size === 0) {
        throw new ToolkitError('INVALID_FILE', 'This image file appears to be empty.');
      }

      activeRecognizeProgress = onProgress ?? null;
      try {
        const { data } = await worker.recognize(image);
        if (terminated || options.signal?.aborted) {
          throw new DOMException('OCR cancelled.', 'AbortError');
        }
        const cleanedText = cleanRecognizedText(data.text);
        const { characterCount, wordCount } = computeOcrTextStats(cleanedText);
        const confidence = normalizeOcrConfidence(data.confidence);
        onProgress?.(100, 'Text recognition complete');
        return { text: cleanedText, confidence, wordCount, characterCount };
      } catch (err) {
        if (terminated || options.signal?.aborted) {
          throw new DOMException('OCR cancelled.', 'AbortError');
        }
        throw normalizeError(err);
      } finally {
        activeRecognizeProgress = null;
      }
    },
    terminate: async () => {
      options.signal?.removeEventListener('abort', handleAbort);
      await terminate();
    },
  };
}
