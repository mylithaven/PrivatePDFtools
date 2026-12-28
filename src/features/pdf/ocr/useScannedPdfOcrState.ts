import { useEffect, useMemo, useRef, useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import {
  runScannedPdfOcr,
  type OcrLanguage,
  type ScannedPdfOcrResult,
} from '../../../services/ocrService';
import { renderPdfFirstPageThumbnail } from '../../../services/pdfService';
import {
  buildOcrCombinedText,
  getOcrDownloadName,
  PDF_OCR_TOOL_COPY,
} from './scannedPdfOcrConfig';

export function useScannedPdfOcrState(language: OcrLanguage) {
  const { locale, t } = useI18n();
  const copy = PDF_OCR_TOOL_COPY[language];
  const localizedLangName = t(copy.langNameKey);

  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [metaLoading, setMetaLoading] = useState(false);
  const [metaError, setMetaError] = useState<string | null>(null);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  const [dpi, setDpi] = useState<number>(200);
  const [includePageHeaders, setIncludePageHeaders] = useState(true);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<ScannedPdfOcrResult | null>(null);
  const [copied, setCopied] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResult(null);
    setCopied(false);
  };

  const loadPdfMeta = (target: File, password?: string) => {
    setMetaLoading(true);
    setMetaError(null);
    setPasswordError(null);

    void renderPdfFirstPageThumbnail(target, 120, password)
      .then((res) => {
        setThumbnailUrl(res.thumbnailUrl);
        setPageCount(res.pageCount);
        setNeedsPassword(false);
        setPasswordError(null);
        setPdfPassword(password);
        setMetaLoading(false);
      })
      .catch((err) => {
        const message = getFriendlyErrorMessage(err, locale);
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
    abortRef.current?.abort();
    clearResult();
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    setThumbnailUrl(null);
    setPageCount(null);

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setMetaLoading(false);
      return;
    }

    loadPdfMeta(selected[0]);
  };

  const handleRunOcr = async () => {
    if (!file || !pageCount || isProcessing) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('pdfOcr.statusPreparing'));

    try {
      const output = await runScannedPdfOcr(file, {
        language,
        dpi,
        password: pdfPassword,
        signal: controller.signal,
        onProgress: (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        },
      });
      setResult(output);
      setStatus('success');
    } catch (err) {
      if (controller.signal.aborted) {
        setStatus('idle');
        setProgress(0);
        setStatusMessage('');
        return;
      }
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const combinedText = useMemo(
    () => buildOcrCombinedText(result, includePageHeaders),
    [result, includePageHeaders]
  );

  const txtBlob = useMemo(() => {
    if (!result) return null;
    return new Blob([combinedText], { type: 'text/plain;charset=utf-8' });
  }, [result, combinedText]);

  const downloadName = useMemo(
    () => getOcrDownloadName(file?.name ?? null, copy.downloadSuffix),
    [file, copy.downloadSuffix]
  );

  const handleCopy = async () => {
    if (!combinedText) return;
    try {
      await navigator.clipboard.writeText(combinedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = combinedText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setFiles([]);
    setPageCount(null);
    setThumbnailUrl(null);
    setMetaLoading(false);
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    setDpi(200);
    setIncludePageHeaders(true);
    clearResult();
  };

  const handleDpiChange = (nextDpi: number) => {
    setDpi(nextDpi);
    clearResult();
  };

  const handleTogglePageHeaders = () => {
    setIncludePageHeaders((v) => !v);
    setCopied(false);
  };

  const canRun = !!file && !!pageCount && !metaError && !isProcessing;

  return {
    copy,
    localizedLangName,
    files,
    file,
    pageCount,
    thumbnailUrl,
    metaLoading,
    metaError,
    needsPassword,
    passwordError,
    dpi,
    includePageHeaders,
    status,
    progress,
    statusMessage,
    result,
    copied,
    isProcessing,
    combinedText,
    txtBlob,
    downloadName,
    canRun,
    loadPdfMeta,
    handleFilesChange,
    handleRunOcr,
    handleCancel,
    handleCopy,
    handleReset,
    handleDpiChange,
    handleTogglePageHeaders,
  };
}
