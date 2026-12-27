import { useCallback, useMemo, useState } from 'react';
import { type ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import { getBaseName } from '../../../lib/fileNames';
import {
  applySignatureToPdf,
  renderPdfPageForSigning,
  type RenderedSignPage,
  type SignInkColor,
  type SignOverlayItem,
} from '../../../services/signPdfService';
import { computePlacedSignatureBounds, createSignItemId } from './signatureStrokes';

export function useSignPdfState() {
  const { t } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [metaError, setMetaError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [pagePreview, setPagePreview] = useState<RenderedSignPage | null>(null);
  const [pageLoading, setPageLoading] = useState(false);

  const [items, setItems] = useState<SignOverlayItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [padResetCount, setPadResetCount] = useState(0);

  const [outputFilename, setOutputFilename] = useState('');
  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [replacedChars, setReplacedChars] = useState(0);

  const file = files[0] ?? null;
  const isSaving = status === 'processing';
  const totalPages = pagePreview?.pageCount ?? 0;

  const clearResult = useCallback(() => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setReplacedChars(0);
  }, []);

  const loadPage = useCallback(
    async (targetFile: File, pageNumber: number, password?: string) => {
      setPageLoading(true);
      setMetaError(null);
      setPasswordError(null);
      try {
        const rendered = await renderPdfPageForSigning(targetFile, pageNumber, password, 960);
        setPagePreview(rendered);
        setCurrentPage(rendered.pageNumber);
        setNeedsPassword(false);
        setPasswordError(null);
        setPdfPassword(password);
      } catch (err) {
        const message = getFriendlyErrorMessage(err);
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
    []
  );

  const handleFilesChange = useCallback(
    (nextFiles: File[]) => {
      clearResult();
      const selected = nextFiles.slice(0, 1);
      setFiles(selected);
      setItems([]);
      setSelectedId(null);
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

      const base = getBaseName(selected[0].name, { extension: '.pdf', fallback: 'document' });
      setOutputFilename(`${base}-signed`);
      void loadPage(selected[0], 1);
    },
    [clearResult, loadPage]
  );

  const handlePageChange = useCallback(
    (nextPage: number) => {
      if (!file || totalPages === 0 || pageLoading) return;
      const clamped = Math.max(1, Math.min(totalPages, nextPage));
      if (clamped === currentPage && pagePreview?.pageNumber === clamped) return;
      setSelectedId(null);
      void loadPage(file, clamped, pdfPassword);
    },
    [file, totalPages, pageLoading, currentPage, pagePreview, loadPage, pdfPassword]
  );

  const placeSignature = useCallback(
    (exported: { dataUrl: string; aspectRatio: number }) => {
      if (!pagePreview) return;
      const bounds = computePlacedSignatureBounds(
        pagePreview.pageWidthPt,
        pagePreview.pageHeightPt,
        exported.aspectRatio
      );
      const id = createSignItemId('sig');
      const newItem: SignOverlayItem = {
        id,
        kind: 'signature',
        pageNumber: currentPage,
        dataUrl: exported.dataUrl,
        ...bounds,
      };
      setItems((prev) => [...prev, newItem]);
      setSelectedId(id);
      clearResult();
    },
    [pagePreview, currentPage, clearResult]
  );

  const addTextOrDate = useCallback(
    (kind: 'text' | 'date', value: string, fontSizePt: number, color: SignInkColor) => {
      if (!pagePreview) return;
      const clean = value.trim();
      if (!clean) return;
      const id = createSignItemId(kind);
      const newItem: SignOverlayItem = {
        id,
        kind,
        pageNumber: currentPage,
        text: clean,
        x: 0.12,
        y: kind === 'date' ? 0.8 : 0.62,
        fontSizePt,
        color,
      };
      setItems((prev) => [...prev, newItem]);
      setSelectedId(id);
      clearResult();
    },
    [pagePreview, currentPage, clearResult]
  );

  const handleSave = useCallback(async () => {
    if (!file || items.length === 0 || isSaving) return;
    clearResult();
    setStatus('processing');
    setProgress(5);
    setStatusMessage(t('signPdf.statusPreparing'));

    try {
      const output = await applySignatureToPdf(
        file,
        items,
        { password: pdfPassword, outputFilename },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );
      setDownloadBlob(output.blob);
      setDownloadName(output.name);
      setReplacedChars(output.replacedCharacters);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  }, [file, items, isSaving, clearResult, pdfPassword, outputFilename, t]);

  const handleReset = useCallback(() => {
    setFiles([]);
    setPdfPassword(undefined);
    setNeedsPassword(false);
    setPasswordError(null);
    setMetaError(null);
    setCurrentPage(1);
    setPagePreview(null);
    setItems([]);
    setSelectedId(null);
    setOutputFilename('');
    setPadResetCount((c) => c + 1);
    clearResult();
  }, [clearResult]);

  const currentPageItems = useMemo(
    () => items.filter((it) => it.pageNumber === currentPage),
    [items, currentPage]
  );

  const selectedItem = useMemo(
    () => items.find((it) => it.id === selectedId) ?? null,
    [items, selectedId]
  );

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
    items,
    setItems,
    currentPageItems,
    selectedId,
    setSelectedId,
    selectedItem,
    padResetCount,
    outputFilename,
    setOutputFilename,
    status,
    progress,
    statusMessage,
    downloadBlob,
    downloadName,
    replacedChars,
    isSaving,
    clearResult,
    loadPage,
    handleFilesChange,
    handlePageChange,
    placeSignature,
    addTextOrDate,
    handleSave,
    handleReset,
  };
}
