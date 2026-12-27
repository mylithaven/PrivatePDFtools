import { useCallback, useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import {
  cropPdfPages,
  renderPdfPageForCrop,
  type NormalizedCropBox,
  type RenderedCropPage,
} from '../../../services/cropPdfService';
import { DEFAULT_CROP } from './cropBoxGeometry';

export function useCropPdfState() {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [metaError, setMetaError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [pagePreview, setPagePreview] = useState<RenderedCropPage | null>(null);
  const [pageLoading, setPageLoading] = useState(false);

  const [cropBox, setCropBox] = useState<NormalizedCropBox>(DEFAULT_CROP);
  const [applyMode, setApplyMode] = useState<'all' | 'range'>('all');
  const [rangeInput, setRangeInput] = useState('');
  const [outputFilename, setOutputFilename] = useState('');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [croppedCount, setCroppedCount] = useState<number | null>(null);

  const file = files[0] ?? null;
  const totalPages = pagePreview?.pageCount ?? 0;
  const isProcessing = status === 'processing';

  const clearResult = useCallback(() => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setCroppedCount(null);
  }, []);

  const loadPage = useCallback(
    async (targetFile: File, pageNumber: number, password?: string) => {
      setPageLoading(true);
      setMetaError(null);
      setPasswordError(null);
      try {
        const rendered = await renderPdfPageForCrop(targetFile, pageNumber, password, 820);
        setPagePreview(rendered);
        setCurrentPage(rendered.pageNumber);
        setNeedsPassword(false);
        setPasswordError(null);
        setPdfPassword(password);
        setRangeInput((prev) => prev || (rendered.pageCount > 1 ? `1-${rendered.pageCount}` : '1'));
      } catch (err) {
        const message = getFriendlyErrorMessage(err, locale);
        if (isPasswordRequiredError(err)) {
          setNeedsPassword(true);
          setPasswordError(password ? message : null);
          setPdfPassword(undefined);
        } else {
          setNeedsPassword(false);
          setMetaError(message);
        }
      } finally {
        setPageLoading(false);
      }
    },
    [locale]
  );

  const handleFilesChange = (nextFiles: File[]) => {
    clearResult();
    const selected = nextFiles.slice(0, 1);
    setFiles(selected);
    setPagePreview(null);
    setCurrentPage(1);
    setCropBox(DEFAULT_CROP);
    setApplyMode('all');
    setRangeInput('');
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);

    if (selected.length === 0) {
      setOutputFilename('');
      return;
    }

    const base = selected[0].name.replace(/\.pdf$/i, '').trim() || 'document';
    setOutputFilename(`${base}-cropped`);
    void loadPage(selected[0], 1);
  };

  const handlePageChange = (nextPage: number) => {
    if (!file || totalPages === 0 || pageLoading) return;
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === currentPage && pagePreview?.pageNumber === clamped) return;
    void loadPage(file, clamped, pdfPassword);
  };

  const updateCropBox = (nextBox: NormalizedCropBox) => {
    setCropBox(nextBox);
    clearResult();
  };

  const updateApplyMode = (nextMode: 'all' | 'range') => {
    setApplyMode(nextMode);
    clearResult();
  };

  const updateRangeInput = (nextRange: string) => {
    setRangeInput(nextRange);
    clearResult();
  };

  const updateOutputFilename = (nextName: string) => {
    setOutputFilename(nextName);
    clearResult();
  };

  const handleCropPdf = async () => {
    if (!file || isProcessing) return;
    clearResult();
    setStatus('processing');
    setProgress(5);
    setStatusMessage(t('cropPdf.statusPreparing'));

    try {
      const output = await cropPdfPages(
        file,
        cropBox,
        {
          applyMode,
          rangeInput,
          password: pdfPassword,
          outputFilename,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );
      setDownloadBlob(output.blob);
      setDownloadName(output.name);
      setCroppedCount(output.croppedPageCount);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleReset = () => {
    setFiles([]);
    setPdfPassword(undefined);
    setNeedsPassword(false);
    setPasswordError(null);
    setMetaError(null);
    setCurrentPage(1);
    setPagePreview(null);
    setCropBox(DEFAULT_CROP);
    setApplyMode('all');
    setRangeInput('');
    setOutputFilename('');
    clearResult();
  };

  return {
    files,
    file,
    needsPassword,
    passwordError,
    metaError,
    currentPage,
    totalPages,
    pagePreview,
    pageLoading,
    cropBox,
    applyMode,
    rangeInput,
    outputFilename,
    status,
    progress,
    statusMessage,
    downloadBlob,
    downloadName,
    croppedCount,
    isProcessing,
    loadPage,
    handleFilesChange,
    handlePageChange,
    updateCropBox,
    updateApplyMode,
    updateRangeInput,
    updateOutputFilename,
    handleCropPdf,
    handleReset,
  };
}
