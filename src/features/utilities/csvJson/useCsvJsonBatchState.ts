import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import { useI18n } from '../../../i18n';
import { runSequentialBatch } from '../../../lib/batchRunner';
import {
  CsvJsonError,
  csvToJson,
  jsonToCsv,
  type ConversionErrorInfo,
  type CsvDelimiter,
  type DelimiterOption,
  type JsonIndentOption,
} from '../../../lib/csvJson';
import { createZipBlob } from '../../../services/zipService';
import {
  buildBatchCsvJsonFileNames,
  type CsvJsonDirection,
} from './csvJsonBatchHelpers';

export type CsvJsonBatchStatus = 'pending' | 'converting' | 'done' | 'error';

export interface CsvJsonQueueItem {
  id: string;
  file: File;
  outputName: string;
  status: CsvJsonBatchStatus;
  rowCount: number;
  columnCount: number;
  blob: Blob | null;
  error: ConversionErrorInfo | null;
}

export interface CsvJsonBatchOptions {
  direction: CsvJsonDirection;
  csvDelimiter: DelimiterOption;
  hasHeader: boolean;
  inferTypes: boolean;
  jsonIndent: JsonIndentOption;
  jsonCsvDelimiter: CsvDelimiter;
  flattenNested: boolean;
  includeHeader: boolean;
}

function buildQueueItems(files: File[], direction: CsvJsonDirection): CsvJsonQueueItem[] {
  const outputNames = buildBatchCsvJsonFileNames(
    files.map((file) => file.name),
    direction
  );
  return files.map((file, idx) => ({
    id: `${idx}-${file.name}-${file.size}-${file.lastModified}`,
    file,
    outputName: outputNames[idx],
    status: 'pending',
    rowCount: 0,
    columnCount: 0,
    blob: null,
    error: null,
  }));
}

export function useCsvJsonBatchState(options: CsvJsonBatchOptions) {
  const { t } = useI18n();
  const [files, setFilesState] = useState<File[]>([]);
  const [items, setItems] = useState<CsvJsonQueueItem[]>([]);
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');
  const [isConverting, setIsConverting] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [progressDone, setProgressDone] = useState(0);
  const [progressTotal, setProgressTotal] = useState(0);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const runTokenRef = useRef(0);

  const stopActiveRun = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      stopActiveRun();
    };
  }, [stopActiveRun]);

  // Reset results when direction changes so output extensions and statuses stay accurate.
  useEffect(() => {
    runTokenRef.current += 1;
    stopActiveRun();
    setItems((prev) => {
      if (prev.length === 0) return prev;
      return buildQueueItems(files, options.direction);
    });
    setIsConverting(false);
    setCancelled(false);
    setProgressDone(0);
    setProgressTotal(0);
    setZipBlob(null);
  }, [options.direction, files, stopActiveRun]);

  const handleFilesChange = useCallback(
    (nextFiles: File[]) => {
      runTokenRef.current += 1;
      stopActiveRun();
      setFilesState(nextFiles);
      setItems(buildQueueItems(nextFiles, options.direction));
      setIsConverting(false);
      setCancelled(false);
      setProgressDone(0);
      setProgressTotal(0);
      setZipBlob(null);
    },
    [options.direction, stopActiveRun]
  );

  const handleRemoveAt = useCallback(
    (index: number) => {
      handleFilesChange(files.filter((_, i) => i !== index));
    },
    [files, handleFilesChange]
  );

  const handleConvert = useCallback(async () => {
    if (files.length === 0) return;

    runTokenRef.current += 1;
    const token = runTokenRef.current;
    stopActiveRun();

    const controller = new AbortController();
    abortRef.current = controller;

    const queue = buildQueueItems(files, options.direction);
    setItems(queue);
    setIsConverting(true);
    setCancelled(false);
    setProgressDone(0);
    setProgressTotal(queue.length);
    setZipBlob(null);

    const outputMime =
      options.direction === 'csv-to-json'
        ? 'application/json;charset=utf-8'
        : 'text/csv;charset=utf-8';
    const doneEntries: Array<{ name: string; blob: Blob }> = [];

    const { aborted } = await runSequentialBatch(
      queue,
      async (entry, idx) => {
        if (runTokenRef.current !== token || controller.signal.aborted) return;
        setItems((prev) =>
          prev.map((item, i) => (i === idx ? { ...item, status: 'converting' } : item))
        );

        try {
          const text = await entry.file.text();
          if (runTokenRef.current !== token || controller.signal.aborted) return;
          const result =
            options.direction === 'csv-to-json'
              ? csvToJson(text, {
                  delimiter: options.csvDelimiter,
                  hasHeader: options.hasHeader,
                  inferTypes: options.inferTypes,
                  indent: options.jsonIndent,
                })
              : jsonToCsv(text, {
                  delimiter: options.jsonCsvDelimiter,
                  flattenNested: options.flattenNested,
                  includeHeader: options.includeHeader,
                });
          const blob = new Blob([result.output], { type: outputMime });
          doneEntries.push({ name: entry.outputName, blob });
          setItems((prev) =>
            prev.map((item, i) =>
              i === idx
                ? {
                    ...item,
                    status: 'done',
                    rowCount: result.rowCount,
                    columnCount: result.columnCount,
                    blob,
                    error: null,
                  }
                : item
            )
          );
        } catch (err) {
          if (runTokenRef.current !== token || controller.signal.aborted) return;
          const errorInfo: ConversionErrorInfo =
            err instanceof CsvJsonError
              ? {
                  message: err.message,
                  line: err.line,
                  column: err.column,
                  snippet: err.snippet,
                }
              : {
                  message: err instanceof Error ? err.message : t('csvJson.errorFallback'),
                  line: null,
                  column: null,
                  snippet: null,
                };
          setItems((prev) =>
            prev.map((item, i) =>
              i === idx ? { ...item, status: 'error', blob: null, error: errorInfo } : item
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
          item.status === 'converting' ? { ...item, status: 'pending' } : item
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
      setIsConverting(false);
    }
  }, [files, options, stopActiveRun, t]);

  const handleCancel = useCallback(() => {
    stopActiveRun();
  }, [stopActiveRun]);

  const handleReset = useCallback(() => {
    handleFilesChange([]);
  }, [handleFilesChange]);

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
    files,
    items,
    doneItems,
    downloadMode,
    setDownloadMode,
    isConverting,
    cancelled,
    progressDone,
    progressTotal,
    zipBlob,
    handleFilesChange,
    handleRemoveAt,
    handleConvert,
    handleCancel,
    handleReset,
  };
}
