import { useEffect, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { buildSuffixedFilename, dedupeOutputFilenames } from '../../../lib/batchNames';
import { runSequentialBatch } from '../../../lib/batchRunner';
import { downloadFilesSequentially } from '../../../lib/download';
import { createZipBlob } from '../../../services/zipService';
import type { JsonBatchItem } from './JsonFormatterBatchList';
import {
  processJsonText,
  type IndentOption,
  type JsonBatchAction,
} from './jsonFormatterUtils';

export interface UseJsonFormatterBatchOptions {
  items: readonly JsonBatchItem[];
  onItemsChange: (items: JsonBatchItem[]) => void;
  indent: IndentOption;
  sortKeys: boolean;
}

export function useJsonFormatterBatch({
  items,
  onItemsChange,
  indent,
  sortKeys,
}: UseJsonFormatterBatchOptions) {
  const { t } = useI18n();
  const [action, setAction] = useState<JsonBatchAction>('format');
  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const idCounter = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      cancelDownloadsRef.current?.();
      cancelDownloadsRef.current = null;
    };
  }, []);

  const isProcessing = status === 'processing';
  const files = items.map((item) => item.file);
  const validOutputs = items
    .filter((item) => item.status === 'valid' && item.outputBlob && item.outputName)
    .map((item) => ({ name: item.outputName!, blob: item.outputBlob! }));

  const clearRunState = (resetItems = false) => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setZipBlob(null);
    if (
      resetItems &&
      items.some((item) => item.status !== 'pending' || item.outputBlob || item.error)
    ) {
      onItemsChange(
        items.map((item) => ({
          ...item,
          status: 'pending',
          error: null,
          outputName: null,
          outputBlob: null,
        }))
      );
    }
  };

  const handleFilesChange = (incoming: File[]) => {
    const existing = new Set(items.map((item) => item.file));
    const added = incoming.filter((file) => !existing.has(file));
    if (added.length === 0) return;

    abortRef.current?.abort();
    clearRunState();

    const resetExisting: JsonBatchItem[] = items.map((item) => ({
      ...item,
      status: 'pending',
      error: null,
      outputName: null,
      outputBlob: null,
    }));
    const nextItems: JsonBatchItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `json-${idCounter.current}`,
        file,
        status: 'pending',
        error: null,
        outputName: null,
        outputBlob: null,
      };
    });
    onItemsChange([...resetExisting, ...nextItems]);
  };

  const handleRemoveItem = (id: string) => {
    if (isProcessing) return;
    clearRunState();
    onItemsChange(items.filter((item) => item.id !== id));
  };

  const handleRunBatch = async () => {
    if (items.length === 0 || isProcessing) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearRunState();
    setStatus('processing');
    setProgress(4);
    setStatusMessage(t('jsonFormatter.batch.processing'));

    const suffix = action === 'format' ? '-formatted' : action === 'minify' ? '-minified' : '';
    const outputNames = dedupeOutputFilenames(
      items.map((item) => item.file.name),
      (rawName) => buildSuffixedFilename(rawName, suffix, '.json', 'data')
    );

    const updatedItems: JsonBatchItem[] = items.map((item) => ({
      ...item,
      status: 'pending',
      error: null,
      outputName: null,
      outputBlob: null,
    }));

    const batchOutcome = await runSequentialBatch(
      items,
      async (item, index) => {
        try {
          const text = await item.file.text();
          const res = processJsonText(text, action, indent, sortKeys);
          if (res.ok) {
            const blob = new Blob([res.outputText], { type: 'application/json;charset=utf-8' });
            updatedItems[index] = {
              ...item,
              status: 'valid',
              error: null,
              outputName: outputNames[index],
              outputBlob: blob,
            };
          } else {
            updatedItems[index] = {
              ...item,
              status: 'invalid',
              error: res.error,
              outputName: null,
              outputBlob: null,
            };
          }
        } catch {
          updatedItems[index] = {
            ...item,
            status: 'invalid',
            error: {
              message: t('jsonFormatter.batch.readError'),
              line: null,
              column: null,
              snippet: null,
            },
            outputName: null,
            outputBlob: null,
          };
        }
        return updatedItems[index];
      },
      {
        signal: controller.signal,
        onProgress: (p) => {
          if (!controller.signal.aborted) {
            setProgress(Math.round(p.percent * 0.9));
            setStatusMessage(
              t('jsonFormatter.batch.progress')
                .replace('{done}', String(p.completed))
                .replace('{total}', String(p.total))
            );
          }
        },
      }
    );

    if (batchOutcome.aborted || controller.signal.aborted) {
      clearRunState(true);
      return;
    }

    onItemsChange(updatedItems);
    const valid = updatedItems.filter(
      (item) => item.status === 'valid' && item.outputBlob && item.outputName
    );
    const invalidCount = updatedItems.length - valid.length;

    if (valid.length > 1 && action !== 'validate') {
      try {
        const archive = await createZipBlob(
          valid.map((item) => ({ name: item.outputName!, blob: item.outputBlob! }))
        );
        if (!controller.signal.aborted) {
          setZipBlob(archive);
        }
      } catch {
        setZipBlob(null);
      }
    }

    if (abortRef.current === controller) {
      abortRef.current = null;
    }

    setProgress(100);
    setStatus(valid.length > 0 ? 'success' : 'error');
    setStatusMessage(
      invalidCount === 0
        ? t('jsonFormatter.batch.summaryAllValid').replace('{count}', String(valid.length))
        : t('jsonFormatter.batch.summaryMixed')
            .replace('{valid}', String(valid.length))
            .replace('{invalid}', String(invalidCount))
    );
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleDownloadAllSeparately = () => {
    if (validOutputs.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(validOutputs, 180);
  };

  return {
    action,
    setAction,
    status,
    progress,
    statusMessage,
    zipBlob,
    downloadMode,
    setDownloadMode,
    isProcessing,
    files,
    validOutputs,
    clearRunState,
    handleFilesChange,
    handleRemoveItem,
    handleRunBatch,
    handleCancel,
    handleDownloadAllSeparately,
  };
}
