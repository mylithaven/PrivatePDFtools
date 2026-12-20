import { ToolkitError, normalizeError } from '../lib/errors';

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
  const { createWorker, OEM } = await import('tesseract.js');
  const origin = window.location.origin;

  let worker: Awaited<ReturnType<typeof createWorker>> | null = null;
  let aborted = false;

  const handleAbort = () => {
    aborted = true;
    if (worker) {
      void worker.terminate();
    }
  };
  options.signal?.addEventListener('abort', handleAbort, { once: true });

  try {
    worker = await createWorker('eng', OEM.LSTM_ONLY, {
      workerPath: `${origin}/tesseract/worker.min.js`,
      workerBlobURL: false,
      corePath: `${origin}/tesseract/core`,
      langPath: `${origin}/tesseract/lang`,
      gzip: true,
      cacheMethod: 'none',
      logger: (msg) => {
        if (aborted) return;
        const label = formatStatusLabel(msg.status);
        const pctRaw = typeof msg.progress === 'number' ? msg.progress : 0;
        let pct = 5;
        if (msg.status === 'recognizing text') {
          pct = 35 + Math.round(pctRaw * 63);
        } else if (msg.status === 'loading language traineddata') {
          pct = 15 + Math.round(pctRaw * 15);
        } else if (msg.status === 'loading tesseract core') {
          pct = 5 + Math.round(pctRaw * 10);
        } else if (msg.status === 'initializing api' || msg.status === 'initializing tesseract') {
          pct = 30;
        }
        options.onProgress?.(Math.min(98, pct), label);
      },
    });

    if (aborted || options.signal?.aborted) {
      throw new ToolkitError('UNKNOWN', 'Text recognition cancelled.');
    }

    const { data } = await worker.recognize(file);
    if (aborted || options.signal?.aborted) {
      throw new ToolkitError('UNKNOWN', 'Text recognition cancelled.');
    }

    const cleanedText = (data.text ?? '')
      .replace(/\r\n?/g, '\n')
      .replace(/[ \t]+\n/g, '\n')
      .trim();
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
