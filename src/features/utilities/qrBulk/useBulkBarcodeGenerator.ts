import { useEffect, useMemo, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { runSequentialBatch } from '../../../lib/batchRunner';
import { createZipBlob } from '../../../services/zipService';
import type { BarcodeFormat } from '../barcode/barcodeLogic';
import {
  buildBulkPngFilenames,
  MAX_BULK_LINES,
  replaceBulkLineValue,
  validateBulkBarcodeLines,
  type BulkBarcodeLineValidation,
} from './bulkCodeHelpers';
import type { BulkGeneratedPng, BulkLineFailure } from './useBulkQrGenerator';

export interface UseBulkBarcodeOptions {
  format: BarcodeFormat;
  rawText: string;
  barWidth: number;
  barHeight: number;
  margin: number;
  displayValue: boolean;
  lineColor: string;
  background: string;
  onRawTextChange: (next: string) => void;
}

export function useBulkBarcodeGenerator({
  format,
  rawText,
  barWidth,
  barHeight,
  margin,
  displayValue,
  lineColor,
  background,
  onRawTextChange,
}: UseBulkBarcodeOptions) {
  const { t } = useI18n();
  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [generated, setGenerated] = useState<BulkGeneratedPng[]>([]);
  const [failedLines, setFailedLines] = useState<BulkLineFailure[]>([]);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const summary = useMemo(
    () => validateBulkBarcodeLines(rawText, format, MAX_BULK_LINES),
    [rawText, format]
  );

  const isGenerating = status === 'processing';
  const canGenerate =
    summary.validItems.length > 0 &&
    summary.invalidItems.length === 0 &&
    !summary.exceedsLimit &&
    !isGenerating;

  const clearResults = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setGenerated([]);
    setFailedLines([]);
    setZipBlob(null);
  };

  const markCancelled = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage(t('qrBulk.cancelledNote'));
    setGenerated([]);
    setFailedLines([]);
    setZipBlob(null);
  };

  const localizeLineError = (item: BulkBarcodeLineValidation): string => {
    switch (item.errorCode) {
      case 'asciiOnly':
        return t('barcode.error.asciiOnly');
      case 'digitsOnly':
        return t('barcode.error.digitsOnly');
      case 'ean12Digits':
        return t('barcode.error.ean12Digits').replace(
          '{expected}',
          String(item.expectedCheckDigit ?? '')
        );
      case 'eanWrongLength':
        return t('barcode.error.eanWrongLength').replace(
          '{count}',
          String(item.digitCount ?? '')
        );
      case 'eanInvalidCheck':
        return t('barcode.error.eanInvalidCheck')
          .replace('{expected}', String(item.expectedCheckDigit ?? ''))
          .replace('{actual}', String(item.actualCheckDigit ?? ''));
      default:
        return t('barcode.renderError');
    }
  };

  const handleApplySuggestion = (lineNumber: number, suggested: string) => {
    onRawTextChange(replaceBulkLineValue(rawText, lineNumber, suggested));
    clearResults();
  };

  const handleGenerate = async () => {
    if (!canGenerate) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResults();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(
      t('qrBulk.generatingProgress')
        .replace('{done}', '0')
        .replace('{total}', String(summary.validItems.length))
    );

    try {
      const mod = await import('jsbarcode');
      const JsBarcode = (mod.default ?? mod) as unknown as (
        element: Element | HTMLCanvasElement,
        data: string,
        options?: Record<string, unknown>
      ) => void;

      if (controller.signal.aborted) {
        markCancelled();
        return;
      }

      const filenames = buildBulkPngFilenames(
        summary.validItems.map((item) => ({ lineNumber: item.lineNumber, value: item.normalizedValue })),
        format.toLowerCase()
      );
      const nextItems: BulkGeneratedPng[] = [];
      const nextFailures: BulkLineFailure[] = [];

      const outcome = await runSequentialBatch(
        summary.validItems,
        async (item, idx) => {
          const canvas = document.createElement('canvas');
          try {
            JsBarcode(canvas, item.normalizedValue, {
              format,
              width: barWidth * 2,
              height: barHeight * 2,
              margin: margin * 2,
              displayValue,
              lineColor,
              background,
              fontSize: 32,
              textMargin: 12,
              flat: false,
            });
            const blob = await new Promise<Blob | null>((resolve) => {
              canvas.toBlob((b) => resolve(b), 'image/png');
            });
            if (!blob) {
              nextFailures.push({ lineNumber: item.lineNumber, reason: t('barcode.renderError') });
              return null;
            }
            const out: BulkGeneratedPng = { lineNumber: item.lineNumber, name: filenames[idx], blob };
            nextItems.push(out);
            return out;
          } catch {
            nextFailures.push({ lineNumber: item.lineNumber, reason: t('barcode.renderError') });
            return null;
          } finally {
            canvas.width = 0;
            canvas.height = 0;
          }
        },
        {
          signal: controller.signal,
          onProgress: ({ completed, total }) => {
            setProgress(Math.min(88, Math.round((completed / Math.max(1, total)) * 88)));
            setStatusMessage(
              t('qrBulk.generatingProgress')
                .replace('{done}', String(completed))
                .replace('{total}', String(total))
            );
          },
        }
      );

      if (outcome.aborted || controller.signal.aborted) {
        markCancelled();
        return;
      }

      setGenerated(nextItems);
      setFailedLines(nextFailures);

      if (nextItems.length === 0) {
        setStatus('error');
        setProgress(0);
        setStatusMessage(t('barcode.renderError'));
        return;
      }

      if (nextItems.length > 1) {
        const archive = await createZipBlob(
          nextItems.map((entry) => ({ name: entry.name, blob: entry.blob })),
          (pct) => {
            if (!controller.signal.aborted) setProgress(Math.max(88, pct));
          }
        );
        if (controller.signal.aborted) {
          markCancelled();
          return;
        }
        setZipBlob(archive);
      } else {
        setZipBlob(null);
      }

      setProgress(100);
      setStatus('success');
      setStatusMessage(
        nextFailures.length > 0
          ? t('qrBulk.partialSummary')
              .replace('{done}', String(nextItems.length))
              .replace('{failed}', String(nextFailures.length))
          : t('qrBulk.readySummary').replace('{count}', String(nextItems.length))
      );
    } catch {
      if (controller.signal.aborted) {
        markCancelled();
        return;
      }
      setStatus('error');
      setProgress(0);
      setStatusMessage(t('barcode.renderError'));
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
    }
  };

  return {
    status,
    progress,
    statusMessage,
    generated,
    failedLines,
    zipBlob,
    downloadMode,
    setDownloadMode,
    summary,
    isGenerating,
    canGenerate,
    clearResults,
    localizeLineError,
    handleApplySuggestion,
    handleGenerate,
    handleCancel: () => abortRef.current?.abort(),
  };
}
