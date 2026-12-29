import { useCallback, useEffect, useRef, useState } from 'react';
import type { ProcessingState } from '../../components/ProcessingStatus';
import { runSequentialBatch } from '../../lib/batchRunner';
import {
  createLocalOcrSession,
  type OcrLanguage,
  type OcrWorkerSession,
} from '../../services/ocrService';

export interface BatchOcrRunOptions<TItem, TResult> {
  items: readonly TItem[];
  startingMessage: string;
  onItemProcess: (
    item: TItem,
    index: number,
    session: OcrWorkerSession,
    signal: AbortSignal
  ) => Promise<TResult>;
  onInitProgress?: (pct: number, message: string) => void;
  onError?: (err: unknown) => string;
}

export interface BatchOcrRunOutcome<TResult> {
  aborted: boolean;
  failed: boolean;
  results: TResult[];
  errorMessage?: string;
}

/**
 * Shared batch OCR hook that lazily creates ONE local Tesseract.js worker
 * per language, reuses it sequentially across the entire queue, and always
 * terminates the worker on completion, error, cancel, or unmount (PERF-2, PRIV-6).
 */
export function useBatchOcr(language: OcrLanguage) {
  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');

  const abortRef = useRef<AbortController | null>(null);
  const sessionRef = useRef<OcrWorkerSession | null>(null);
  const mountedRef = useRef(true);

  const terminateActiveSession = useCallback(async () => {
    const active = sessionRef.current;
    sessionRef.current = null;
    if (active) {
      await active.terminate();
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
      abortRef.current = null;
      void terminateActiveSession();
    };
  }, [terminateActiveSession]);

  // If the language changes between runs, make sure any previous session is terminated.
  useEffect(() => {
    if (sessionRef.current && sessionRef.current.language !== language) {
      abortRef.current?.abort();
      abortRef.current = null;
      void terminateActiveSession();
    }
  }, [language, terminateActiveSession]);

  const cancel = useCallback(() => {
    abortRef.current?.abort();
    void terminateActiveSession();
  }, [terminateActiveSession]);

  const resetStatus = useCallback(() => {
    if (!mountedRef.current) return;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  }, []);

  const setResultStatus = useCallback(
    (nextStatus: ProcessingState, nextProgress: number, nextMessage: string) => {
      if (!mountedRef.current) return;
      setStatus(nextStatus);
      setProgress(nextProgress);
      setStatusMessage(nextMessage);
    },
    []
  );

  const runBatch = useCallback(
    async <TItem, TResult>(
      options: BatchOcrRunOptions<TItem, TResult>
    ): Promise<BatchOcrRunOutcome<TResult>> => {
      abortRef.current?.abort();
      await terminateActiveSession();

      const controller = new AbortController();
      abortRef.current = controller;

      if (mountedRef.current) {
        setStatus('processing');
        setProgress(1);
        setStatusMessage(options.startingMessage);
      }

      let session: OcrWorkerSession | null = null;
      try {
        session = await createLocalOcrSession(language, {
          signal: controller.signal,
          onProgress: (pct, msg) => {
            if (controller.signal.aborted || !mountedRef.current) return;
            const scaled = Math.max(1, Math.min(12, Math.round(pct * 0.12)));
            setProgress(scaled);
            setStatusMessage(msg);
            options.onInitProgress?.(pct, msg);
          },
        });
        sessionRef.current = session;

        if (controller.signal.aborted) {
          return { aborted: true, failed: false, results: [] };
        }

        const activeSession = session;
        const batchResult = await runSequentialBatch<TItem, TResult>(
          options.items,
          (item, index, itemSignal) =>
            options.onItemProcess(item, index, activeSession, itemSignal ?? controller.signal),
          { signal: controller.signal }
        );

        if (batchResult.aborted || controller.signal.aborted) {
          return { aborted: true, failed: false, results: [] };
        }

        return { aborted: false, failed: false, results: batchResult.results };
      } catch (err) {
        if (controller.signal.aborted || (err instanceof Error && err.name === 'AbortError')) {
          return { aborted: true, failed: false, results: [] };
        }
        const message = options.onError ? options.onError(err) : 'OCR processing failed.';
        return { aborted: false, failed: true, results: [], errorMessage: message };
      } finally {
        if (session) {
          if (sessionRef.current === session) {
            sessionRef.current = null;
          }
          await session.terminate();
        }
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
      }
    },
    [language, terminateActiveSession]
  );

  return {
    status,
    progress,
    statusMessage,
    isProcessing: status === 'processing',
    setResultStatus,
    resetStatus,
    runBatch,
    cancel,
  };
}
