import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../../../i18n';
import { runSequentialBatch } from '../../../lib/batchRunner';
import {
  formatQrResultsCsv,
  formatQrResultsText,
  type QrExportRow,
  type QrImageResultRow,
} from './qrReaderBatchHelpers';

interface BarcodeResult {
  rawValue: string;
}

export interface BarcodeDetectorInstance {
  detect(source: ImageBitmap | HTMLVideoElement | HTMLCanvasElement): Promise<BarcodeResult[]>;
}

export interface BarcodeDetectorConstructor {
  new (options?: { formats?: string[] }): BarcodeDetectorInstance;
  getSupportedFormats?: () => Promise<string[]>;
}

export function getBarcodeDetectorCtor(): BarcodeDetectorConstructor | null {
  if (typeof window === 'undefined') return null;
  const ctor = (window as unknown as { BarcodeDetector?: BarcodeDetectorConstructor })
    .BarcodeDetector;
  return typeof ctor === 'function' ? ctor : null;
}

function buildRows(files: File[]): QrImageResultRow[] {
  return files.map((file, idx) => ({
    id: `${idx}-${file.name}-${file.size}-${file.lastModified}`,
    file,
    status: 'pending',
    values: [],
    error: null,
  }));
}

export function useQrBatchScanner(onBeforeScanStart?: () => void) {
  const { t } = useI18n();
  const [scanFiles, setScanFiles] = useState<File[]>([]);
  const [rows, setRows] = useState<QrImageResultRow[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [progressDone, setProgressDone] = useState(0);
  const [progressTotal, setProgressTotal] = useState(0);
  const [unsupportedError, setUnsupportedError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const runTokenRef = useRef(0);

  const stopScan = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      stopScan();
    };
  }, [stopScan]);

  const startBatchScan = useCallback(
    (nextFiles: File[]) => {
      onBeforeScanStart?.();
      runTokenRef.current += 1;
      const token = runTokenRef.current;
      stopScan();

      setScanFiles(nextFiles);
      setCancelled(false);
      setUnsupportedError(null);
      setProgressDone(0);
      setProgressTotal(nextFiles.length);

      if (nextFiles.length === 0) {
        setRows([]);
        setIsScanning(false);
        return;
      }

      const ctor = getBarcodeDetectorCtor();
      if (!ctor) {
        setRows([]);
        setIsScanning(false);
        setUnsupportedError(t('qrReader.error.unsupported'));
        return;
      }

      const initialRows = buildRows(nextFiles);
      setRows(initialRows);
      setIsScanning(true);

      const controller = new AbortController();
      abortRef.current = controller;
      const detector = new ctor({ formats: ['qr_code'] });

      void (async () => {
        const { aborted } = await runSequentialBatch(
          initialRows,
          async (entry, idx) => {
            if (runTokenRef.current !== token || controller.signal.aborted) return;
            setRows((prev) =>
              prev.map((row, i) => (i === idx ? { ...row, status: 'scanning' } : row))
            );

            try {
              const bitmap = await createImageBitmap(entry.file);
              let values: string[] = [];
              try {
                if (runTokenRef.current !== token || controller.signal.aborted) return;
                const found = await detector.detect(bitmap);
                values = Array.from(
                  new Set(found.map((item) => item.rawValue.trim()).filter(Boolean))
                );
              } finally {
                bitmap.close();
              }

              if (runTokenRef.current !== token || controller.signal.aborted) return;
              setRows((prev) =>
                prev.map((row, i) =>
                  i === idx
                    ? {
                        ...row,
                        status: values.length > 0 ? 'found' : 'none',
                        values,
                        error: null,
                      }
                    : row
                )
              );
            } catch {
              if (runTokenRef.current !== token || controller.signal.aborted) return;
              setRows((prev) =>
                prev.map((row, i) =>
                  i === idx
                    ? {
                        ...row,
                        status: 'error',
                        values: [],
                        error: t('qrReader.error.imageScanFailed'),
                      }
                    : row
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
          setRows((prev) =>
            prev.map((row) =>
              row.status === 'scanning' ? { ...row, status: 'pending' } : row
            )
          );
        }
        abortRef.current = null;
        setIsScanning(false);
      })();
    },
    [onBeforeScanStart, stopScan, t]
  );

  const removeRowAt = useCallback(
    (index: number) => {
      startBatchScan(scanFiles.filter((_, i) => i !== index));
    },
    [scanFiles, startBatchScan]
  );

  const resetBatch = useCallback(() => {
    runTokenRef.current += 1;
    stopScan();
    setScanFiles([]);
    setRows([]);
    setIsScanning(false);
    setCancelled(false);
    setProgressDone(0);
    setProgressTotal(0);
    setUnsupportedError(null);
  }, [stopScan]);

  const exportRows = useMemo<QrExportRow[]>(
    () =>
      rows.flatMap((row) => {
        if (row.status === 'pending' || row.status === 'scanning') return [];
        const statusLabel =
          row.status === 'found'
            ? 'Found'
            : row.status === 'none'
              ? t('qrReader.batch.noCodeFound')
              : row.error ?? t('qrReader.error.imageScanFailed');
        return [
          {
            fileName: row.file.name,
            status: row.status,
            values: row.values,
            statusLabel,
          },
        ];
      }),
    [rows, t]
  );

  const txtContent = useMemo(() => formatQrResultsText(exportRows), [exportRows]);
  const csvContent = useMemo(() => formatQrResultsCsv(exportRows), [exportRows]);
  const txtBlob = useMemo(
    () => (exportRows.length > 0 ? new Blob([txtContent], { type: 'text/plain;charset=utf-8' }) : null),
    [exportRows.length, txtContent]
  );
  const csvBlob = useMemo(
    () => (exportRows.length > 0 ? new Blob([csvContent], { type: 'text/csv;charset=utf-8' }) : null),
    [exportRows.length, csvContent]
  );
  const foundCount = useMemo(
    () => rows.filter((row) => row.status === 'found').length,
    [rows]
  );

  return {
    scanFiles,
    rows,
    exportRows,
    foundCount,
    isScanning,
    cancelled,
    progressDone,
    progressTotal,
    unsupportedError,
    txtContent,
    txtBlob,
    csvBlob,
    startBatchScan,
    cancelScan: stopScan,
    removeRowAt,
    resetBatch,
  };
}
