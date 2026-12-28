import { useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import {
  applyPdfPageTools,
  renderPdfFirstPageThumbnail,
  type BlankPagePlacement,
  type BlankPageSizeOption,
  type StandardPdfPageSize,
} from '../../../services/pdfService';
import { computePageToolsValidation } from './pageToolsValidation';

export function usePageToolsState() {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [metaLoading, setMetaLoading] = useState(false);
  const [metaError, setMetaError] = useState<string | null>(null);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  // Insert blank pages state
  const [insertEnabled, setInsertEnabled] = useState(true);
  const [placement, setPlacement] = useState<BlankPagePlacement>('end');
  const [targetPage, setTargetPage] = useState('1');
  const [blankCount, setBlankCount] = useState('1');
  const [blankSize, setBlankSize] = useState<BlankPageSizeOption>('match');

  // Resize pages state
  const [resizeEnabled, setResizeEnabled] = useState(false);
  const [resizeTarget, setResizeTarget] = useState<StandardPdfPageSize>('a4');
  const [keepOrientation, setKeepOrientation] = useState(true);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [resultPageCount, setResultPageCount] = useState<number | null>(null);

  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setResultPageCount(null);
  };

  const loadPdfMeta = (target: File, password?: string) => {
    setMetaLoading(true);
    setMetaError(null);
    setPasswordError(null);

    void renderPdfFirstPageThumbnail(target, 120, password)
      .then((res) => {
        setThumbnailUrl(res.thumbnailUrl);
        setPageCount(res.pageCount);
        setTargetPage('1');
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

  const {
    parsedCount,
    parsedPageNum,
    isBlankCountValid,
    isTargetPageValid,
    canApply,
  } = computePageToolsValidation({
    hasFile: Boolean(file),
    pageCount,
    hasMetaError: Boolean(metaError),
    isProcessing,
    insertEnabled,
    resizeEnabled,
    placement,
    targetPage,
    blankCount,
  });

  const handleApply = async () => {
    if (!canApply || !file) return;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('pageTools.statusPreparing'));

    try {
      const output = await applyPdfPageTools(
        file,
        {
          insertBlank: {
            enabled: insertEnabled,
            placement,
            pageNumber: parsedPageNum,
            count: parsedCount,
            pageSize: blankSize,
          },
          resizePages: {
            enabled: resizeEnabled,
            targetSize: resizeTarget,
            keepOrientation,
          },
          password: pdfPassword,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );

      setDownloadBlob(output.blob);
      setDownloadName(output.name);
      setResultPageCount(output.pageCount);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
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
    setInsertEnabled(true);
    setPlacement('end');
    setTargetPage('1');
    setBlankCount('1');
    setBlankSize('match');
    setResizeEnabled(false);
    setResizeTarget('a4');
    setKeepOrientation(true);
    clearResult();
  };

  return {
    files,
    file,
    pageCount,
    thumbnailUrl,
    metaLoading,
    metaError,
    needsPassword,
    passwordError,
    insertEnabled,
    setInsertEnabled,
    placement,
    setPlacement,
    targetPage,
    setTargetPage,
    blankCount,
    setBlankCount,
    blankSize,
    setBlankSize,
    resizeEnabled,
    setResizeEnabled,
    resizeTarget,
    setResizeTarget,
    keepOrientation,
    setKeepOrientation,
    status,
    progress,
    statusMessage,
    downloadBlob,
    downloadName,
    resultPageCount,
    isProcessing,
    isBlankCountValid,
    isTargetPageValid,
    canApply,
    clearResult,
    loadPdfMeta,
    handleFilesChange,
    handleApply,
    handleReset,
  };
}
