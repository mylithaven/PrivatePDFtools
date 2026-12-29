import { useEffect, useMemo, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { runSequentialBatch } from '../../../lib/batchRunner';
import { createZipBlob } from '../../../services/zipService';
import { loadQrCode, type ErrorCorrectionLevel } from '../QrCodeCanvasPanel';
import { buildBulkPngFilenames, MAX_BULK_LINES, parseBulkLines } from './bulkCodeHelpers';

export const QR_BULK_SIZES = [256, 512, 768, 1024] as const;
export const QR_BULK_EC_LEVELS: ReadonlyArray<{ id: ErrorCorrectionLevel; label: string }> = [
  { id: 'L', label: 'L (7%)' },
  { id: 'M', label: 'M (15%)' },
  { id: 'Q', label: 'Q (25%)' },
  { id: 'H', label: 'H (30%)' },
];

export interface BulkGeneratedPng {
  lineNumber: number;
  name: string;
  blob: Blob;
}

export interface BulkLineFailure {
  lineNumber: number;
  reason: string;
}

export function useBulkQrGenerator(rawText: string, onRawTextChange: (next: string) => void) {
  const { t } = useI18n();
  const [size, setSize] = useState<(typeof QR_BULK_SIZES)[number]>(512);
  const [ecLevel, setEcLevel] = useState<ErrorCorrectionLevel>('M');
  const [marginModules, setMarginModules] = useState(2);
  const [fgColor, setFgColor] = useState('#111827');
  const [bgColor, setBgColor] = useState('#ffffff');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [generated, setGenerated] = useState<BulkGeneratedPng[]>([]);
  const [failures, setFailures] = useState<BulkLineFailure[]>([]);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const parsed = useMemo(() => parseBulkLines(rawText, MAX_BULK_LINES), [rawText]);
  const isGenerating = status === 'processing';
  const canGenerate = parsed.lines.length > 0 && !parsed.exceedsLimit && !isGenerating;

  const clearResults = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setGenerated([]);
    setFailures([]);
    setZipBlob(null);
  };

  const handleTextChange = (next: string) => {
    abortRef.current?.abort();
    onRawTextChange(next);
    clearResults();
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const markCancelled = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage(t('qrBulk.cancelledNote'));
    setGenerated([]);
    setFailures([]);
    setZipBlob(null);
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
        .replace('{total}', String(parsed.lines.length))
    );

    try {
      const QRCode = await loadQrCode();
      if (controller.signal.aborted) {
        markCancelled();
        return;
      }

      const filenames = buildBulkPngFilenames(parsed.lines, 'qr');
      const nextItems: BulkGeneratedPng[] = [];
      const nextFailures: BulkLineFailure[] = [];

      const outcome = await runSequentialBatch(
        parsed.lines,
        async (line, idx) => {
          const canvas = document.createElement('canvas');
          try {
            await QRCode.toCanvas(canvas, line.value, {
              width: size,
              margin: marginModules,
              errorCorrectionLevel: ecLevel,
              color: { dark: fgColor, light: bgColor },
            });
            const blob = await new Promise<Blob | null>((resolve) => {
              canvas.toBlob((b) => resolve(b), 'image/png');
            });
            if (!blob) {
              nextFailures.push({ lineNumber: line.lineNumber, reason: t('qrPanel.errorPrefix') });
              return null;
            }
            const item: BulkGeneratedPng = { lineNumber: line.lineNumber, name: filenames[idx], blob };
            nextItems.push(item);
            return item;
          } catch (err) {
            const msg =
              err instanceof Error && /too big/i.test(err.message)
                ? t('qrPanel.tooLongError')
                : t('qrPanel.errorPrefix');
            nextFailures.push({ lineNumber: line.lineNumber, reason: msg });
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
      setFailures(nextFailures);

      if (nextItems.length === 0) {
        setStatus('error');
        setProgress(0);
        setStatusMessage(t('qrPanel.errorPrefix'));
        return;
      }

      if (nextItems.length > 1) {
        const archive = await createZipBlob(
          nextItems.map((item) => ({ name: item.name, blob: item.blob })),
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
      setStatusMessage(t('qrPanel.errorPrefix'));
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
    }
  };

  return {
    size,
    setSize: (v: (typeof QR_BULK_SIZES)[number]) => { setSize(v); clearResults(); },
    ecLevel,
    setEcLevel: (v: ErrorCorrectionLevel) => { setEcLevel(v); clearResults(); },
    marginModules,
    setMarginModules: (v: number) => { setMarginModules(v); clearResults(); },
    fgColor,
    setFgColor: (v: string) => { setFgColor(v); clearResults(); },
    bgColor,
    setBgColor: (v: string) => { setBgColor(v); clearResults(); },
    status,
    progress,
    statusMessage,
    generated,
    failures,
    zipBlob,
    downloadMode,
    setDownloadMode,
    parsed,
    isGenerating,
    canGenerate,
    handleTextChange,
    handleGenerate,
    handleCancel,
  };
}
