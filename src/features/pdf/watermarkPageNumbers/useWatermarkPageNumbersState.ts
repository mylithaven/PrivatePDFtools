import { useMemo, useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import {
  applyWatermarkAndPageNumbers,
  parsePageRanges,
  renderPdfFirstPageThumbnail,
  type PageNumberFormat,
  type PageNumberPosition,
  type WatermarkPosition,
} from '../../../services/pdfService';

export interface ParsedPageRangeState {
  pages: number[] | null | undefined;
  error: string | null;
}

export function useWatermarkPageNumbersState() {
  const { t } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [metaLoading, setMetaLoading] = useState(false);
  const [metaError, setMetaError] = useState<string | null>(null);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  // Range selector
  const [rangeMode, setRangeMode] = useState<'all' | 'custom'>('all');
  const [rangeInput, setRangeInput] = useState('');

  // Watermark options
  const [wmEnabled, setWmEnabled] = useState(true);
  const [wmText, setWmText] = useState('CONFIDENTIAL');
  const [wmOpacity, setWmOpacity] = useState(25);
  const [wmSize, setWmSize] = useState(48);
  const [wmRotation, setWmRotation] = useState(-35);
  const [wmPosition, setWmPosition] = useState<WatermarkPosition>('center');

  // Page number options
  const [pnEnabled, setPnEnabled] = useState(false);
  const [pnPosition, setPnPosition] = useState<PageNumberPosition>('bottom-center');
  const [pnStart, setPnStart] = useState('1');
  const [pnFormat, setPnFormat] = useState<PageNumberFormat>('x-of-y');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');

  const file = files[0] ?? null;

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
  };

  const loadPdfMeta = (target: File, password?: string) => {
    setMetaLoading(true);
    setMetaError(null);
    setPasswordError(null);

    void renderPdfFirstPageThumbnail(target, 120, password)
      .then((res) => {
        setThumbnailUrl(res.thumbnailUrl);
        setPageCount(res.pageCount);
        setRangeInput(res.pageCount > 1 ? `1-${res.pageCount}` : '1');
        setNeedsPassword(false);
        setPasswordError(null);
        setPdfPassword(password);
        setMetaLoading(false);
      })
      .catch((err) => {
        const message = getFriendlyErrorMessage(err);
        if (isPasswordRequiredError(err)) {
          setNeedsPassword(true);
          setPasswordError(password ? message : null);
          setPdfPassword(undefined);
        } else {
          setNeedsPassword(false);
          setMetaError(message);
        }
        setMetaLoading(false);
      });
  };

  const handleFilesChange = (nextFiles: File[]) => {
    clearResult();
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    setThumbnailUrl(null);
    setPageCount(null);
    setRangeInput('');

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setMetaLoading(false);
      return;
    }

    loadPdfMeta(selected[0]);
  };

  const parsedRange = useMemo<ParsedPageRangeState>(() => {
    if (rangeMode !== 'custom' || !pageCount) {
      return { pages: undefined, error: null };
    }
    if (!rangeInput.trim()) {
      return { pages: null, error: t('watermarkPdf.enterRangeError') };
    }
    try {
      const groups = parsePageRanges(rangeInput, pageCount);
      const flat = Array.from(new Set(groups.flat())).sort((a, b) => a - b);
      return { pages: flat, error: null };
    } catch (err) {
      return { pages: null, error: getFriendlyErrorMessage(err) };
    }
  }, [rangeMode, rangeInput, pageCount, t]);

  const handleApply = async () => {
    if (!file || !pageCount || status === 'processing') return;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('watermarkPdf.statusPreparing'));

    try {
      const output = await applyWatermarkAndPageNumbers(
        file,
        {
          watermark: {
            enabled: wmEnabled,
            text: wmText,
            opacity: wmOpacity / 100,
            fontSize: wmSize,
            rotation: wmRotation,
            position: wmPosition,
          },
          pageNumbers: {
            enabled: pnEnabled,
            position: pnPosition,
            startNumber: Math.max(0, Number(pnStart) || 1),
            format: pnFormat,
          },
          pageNumbersToApply:
            rangeMode === 'custom' && parsedRange.pages ? parsedRange.pages : undefined,
          password: pdfPassword,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );

      setDownloadBlob(output.blob);
      setDownloadName(output.name);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleReset = () => {
    setFiles([]);
    setPageCount(null);
    setThumbnailUrl(null);
    setMetaLoading(false);
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    setRangeMode('all');
    setRangeInput('');
    clearResult();
  };

  const isProcessing = status === 'processing';
  const hasValidStamp = (wmEnabled && wmText.trim().length > 0) || pnEnabled;
  const hasValidRange = rangeMode === 'all' || (!parsedRange.error && !!parsedRange.pages?.length);
  const canApply = !!file && !!pageCount && !metaError && !isProcessing && hasValidStamp && hasValidRange;

  return {
    files,
    file,
    pageCount,
    thumbnailUrl,
    metaLoading,
    metaError,
    needsPassword,
    passwordError,
    rangeMode,
    setRangeMode,
    rangeInput,
    setRangeInput,
    parsedRange,
    wmEnabled,
    setWmEnabled,
    wmText,
    setWmText,
    wmOpacity,
    setWmOpacity,
    wmSize,
    setWmSize,
    wmRotation,
    setWmRotation,
    wmPosition,
    setWmPosition,
    pnEnabled,
    setPnEnabled,
    pnPosition,
    setPnPosition,
    pnStart,
    setPnStart,
    pnFormat,
    setPnFormat,
    status,
    progress,
    statusMessage,
    downloadBlob,
    downloadName,
    isProcessing,
    canApply,
    clearResult,
    loadPdfMeta,
    handleFilesChange,
    handleApply,
    handleReset,
  };
}
