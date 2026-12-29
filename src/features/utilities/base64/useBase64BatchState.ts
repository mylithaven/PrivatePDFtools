import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import { useI18n } from '../../../i18n';
import { bytesToBase64 } from '../../../lib/base64';
import { runSequentialBatch } from '../../../lib/batchRunner';
import { createZipBlob } from '../../../services/zipService';
import {
  buildBatchBase64FileNames,
  type Base64QueueItem,
} from './base64BatchHelpers';

interface UseBase64BatchStateOptions {
  files: File[];
  includeDataUri: boolean;
  fileUrlSafe: boolean;
}

export function useBase64BatchState({
  files,
  includeDataUri,
  fileUrlSafe,
}: UseBase64BatchStateOptions) {
  const { t } = useI18n();
  const [items, setItems] = useState<Base64QueueItem[]>([]);
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');
  const [isEncoding, setIsEncoding] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [progressDone, setProgressDone] = useState(0);
  const [progressTotal, setProgressTotal] = useState(0);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const runTokenRef = useRef(0);

  const isBatchMode = files.length > 1;

  const stopActiveRun = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      stopActiveRun();
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, [stopActiveRun]);

  useEffect(() => {
    runTokenRef.current += 1;
    const token = runTokenRef.current;
    stopActiveRun();

    if (!isBatchMode) {
      setItems([]);
      setIsEncoding(false);
      setCancelled(false);
      setProgressDone(0);
      setProgressTotal(0);
      setZipBlob(null);
      setCopiedId(null);
      return;
    }

    const outputNames = buildBatchBase64FileNames(files.map((file) => file.name));
    const initialItems: Base64QueueItem[] = files.map((file, idx) => ({
      id: `${idx}-${file.name}-${file.size}-${file.lastModified}`,
      file,
      outputName: outputNames[idx],
      status: 'pending',
      output: '',
      blob: null,
      error: null,
    }));

    const controller = new AbortController();
    abortRef.current = controller;

    setItems(initialItems);
    setIsEncoding(true);
    setCancelled(false);
    setProgressDone(0);
    setProgressTotal(initialItems.length);
    setZipBlob(null);
    setCopiedId(null);

    const useUrlSafe = fileUrlSafe && !includeDataUri;

    void (async () => {
      const doneEntries: Array<{ name: string; blob: Blob }> = [];

      const { aborted } = await runSequentialBatch(
        initialItems,
        async (entry, idx) => {
          if (runTokenRef.current !== token || controller.signal.aborted) {
            return;
          }
          setItems((prev) =>
            prev.map((item, i) => (i === idx ? { ...item, status: 'encoding' } : item))
          );

          try {
            const buffer = await entry.file.arrayBuffer();
            if (runTokenRef.current !== token || controller.signal.aborted) {
              return;
            }
            const bytes = new Uint8Array(buffer);
            const payload = bytesToBase64(bytes, useUrlSafe);
            const mime = entry.file.type || 'application/octet-stream';
            const output = includeDataUri ? `data:${mime};base64,${payload}` : payload;
            const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
            doneEntries.push({ name: entry.outputName, blob });
            setItems((prev) =>
              prev.map((item, i) =>
                i === idx ? { ...item, status: 'done', output, blob, error: null } : item
              )
            );
          } catch {
            if (runTokenRef.current !== token || controller.signal.aborted) {
              return;
            }
            setItems((prev) =>
              prev.map((item, i) =>
                i === idx
                  ? { ...item, status: 'error', error: t('base64.file.errorTooLarge') }
                  : item
              )
            );
          }
        },
        {
          signal: controller.signal,
          onProgress: ({ completed, total }) => {
            if (runTokenRef.current !== token) return;
            setProgressDone(completed);
            setProgressTotal(total);
          },
        }
      );

      if (runTokenRef.current !== token) return;

      if (aborted) {
        setCancelled(true);
        setItems((prev) =>
          prev.map((item) =>
            item.status === 'encoding' ? { ...item, status: 'pending' } : item
          )
        );
      }

      if (doneEntries.length > 1) {
        try {
          const createdZip = await createZipBlob(doneEntries);
          if (runTokenRef.current === token) {
            setZipBlob(createdZip);
          }
        } catch {
          if (runTokenRef.current === token) {
            setZipBlob(null);
          }
        }
      }

      if (runTokenRef.current === token) {
        abortRef.current = null;
        setIsEncoding(false);
      }
    })();
  }, [files, fileUrlSafe, includeDataUri, isBatchMode, stopActiveRun, t]);

  const handleCancel = useCallback(() => {
    stopActiveRun();
  }, [stopActiveRun]);

  const handleCopyItem = useCallback(async (item: Base64QueueItem) => {
    if (!item.output) return;
    try {
      await navigator.clipboard.writeText(item.output);
      setCopiedId(item.id);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  }, []);

  const doneItems = useMemo(
    () =>
      items.flatMap((item) =>
        item.status === 'done' && item.blob
          ? [{ name: item.outputName, blob: item.blob }]
          : []
      ),
    [items]
  );

  return {
    isBatchMode,
    items,
    doneItems,
    downloadMode,
    setDownloadMode,
    isEncoding,
    cancelled,
    progressDone,
    progressTotal,
    zipBlob,
    copiedId,
    handleCancel,
    handleCopyItem,
  };
}
