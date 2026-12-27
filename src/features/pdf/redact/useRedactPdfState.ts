import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import {
  exportRedactedPdf,
  renderPdfPageForRedaction,
  type RedactDpi,
  type RedactPdfResult,
  type RedactionBox,
  type RenderedRedactPage,
} from '../../../services/redactPdfService';
import { moveRedactionBox, summarizeRedactedPages } from './redactGeometry';

export function useRedactPdfState() {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [metaError, setMetaError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [pagePreview, setPagePreview] = useState<RenderedRedactPage | null>(null);
  const [pageLoading, setPageLoading] = useState(false);

  const [boxes, setBoxes] = useState<RedactionBox[]>([]);
  const [selectedBoxId, setSelectedBoxId] = useState<string | null>(null);
  const [dpi, setDpi] = useState<RedactDpi>(200);
  const [outputFilename, setOutputFilename] = useState('');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<RedactPdfResult | null>(null);

  const file = files[0] ?? null;
  const totalPages = pagePreview?.pageCount ?? 0;
  const isProcessing = status === 'processing';

  const clearResult = useCallback(() => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResult(null);
  }, []);

  const loadPage = useCallback(
    async (targetFile: File, pageNumber: number, password?: string) => {
      setPageLoading(true);
      setMetaError(null);
      setPasswordError(null);
      try {
        const rendered = await renderPdfPageForRedaction(targetFile, pageNumber, password, 960);
        setPagePreview(rendered);
        setCurrentPage(rendered.pageNumber);
        setNeedsPassword(false);
        setPasswordError(null);
        setPdfPassword(password);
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

  // Allow deleting selected redaction box with Backspace/Delete
  useEffect(() => {
    if (!selectedBoxId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        setBoxes((prev) => prev.filter((b) => b.id !== selectedBoxId));
        setSelectedBoxId(null);
        clearResult();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedBoxId, clearResult]);

  const handleFilesChange = (nextFiles: File[]) => {
    clearResult();
    const selected = nextFiles.slice(0, 1);
    setFiles(selected);
    setBoxes([]);
    setSelectedBoxId(null);
    setPagePreview(null);
    setCurrentPage(1);
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);

    if (selected.length === 0) {
      setOutputFilename('');
      return;
    }

    const base = selected[0].name.replace(/\.pdf$/i, '').trim() || 'document';
    setOutputFilename(`${base}-redacted`);
    void loadPage(selected[0], 1);
  };

  const handlePageChange = (nextPage: number) => {
    if (!file || totalPages === 0 || pageLoading) return;
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === currentPage && pagePreview?.pageNumber === clamped) return;
    setSelectedBoxId(null);
    void loadPage(file, clamped, pdfPassword);
  };

  const addRedactionBox = (box: RedactionBox) => {
    setBoxes((prev) => [...prev, box]);
    setSelectedBoxId(box.id);
    clearResult();
  };

  const moveBox = (boxId: string, originX: number, originY: number, dx: number, dy: number) => {
    setBoxes((prev) =>
      prev.map((box) => (box.id === boxId ? moveRedactionBox(box, originX, originY, dx, dy) : box))
    );
    clearResult();
  };

  const currentPageBoxes = useMemo(
    () => boxes.filter((b) => b.pageNumber === currentPage),
    [boxes, currentPage]
  );

  const pageSummaries = useMemo(() => summarizeRedactedPages(boxes), [boxes]);

  const undoLastBoxOnPage = () => {
    const last = currentPageBoxes[currentPageBoxes.length - 1];
    if (!last) return;
    setBoxes((prev) => prev.filter((b) => b.id !== last.id));
    if (selectedBoxId === last.id) setSelectedBoxId(null);
    clearResult();
  };

  const removeSelectedBox = () => {
    if (!selectedBoxId) return;
    setBoxes((prev) => prev.filter((b) => b.id !== selectedBoxId));
    setSelectedBoxId(null);
    clearResult();
  };

  const clearCurrentPageBoxes = () => {
    setBoxes((prev) => prev.filter((b) => b.pageNumber !== currentPage));
    setSelectedBoxId(null);
    clearResult();
  };

  const updateDpi = (nextDpi: RedactDpi) => {
    setDpi(nextDpi);
    clearResult();
  };

  const updateOutputFilename = (nextName: string) => {
    setOutputFilename(nextName);
    clearResult();
  };

  const handleExport = async () => {
    if (!file || boxes.length === 0 || isProcessing) return;
    clearResult();
    setStatus('processing');
    setProgress(4);
    setStatusMessage(t('redactPdf.preparingStatus'));

    try {
      const output = await exportRedactedPdf(
        file,
        boxes,
        { dpi, password: pdfPassword, outputFilename },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );
      setResult(output);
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
    setBoxes([]);
    setSelectedBoxId(null);
    setDpi(200);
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
    boxes,
    currentPageBoxes,
    pageSummaries,
    selectedBoxId,
    setSelectedBoxId,
    dpi,
    outputFilename,
    status,
    progress,
    statusMessage,
    result,
    isProcessing,
    loadPage,
    handleFilesChange,
    handlePageChange,
    addRedactionBox,
    moveBox,
    undoLastBoxOnPage,
    removeSelectedBox,
    clearCurrentPageBoxes,
    updateDpi,
    updateOutputFilename,
    handleExport,
    handleReset,
  };
}
