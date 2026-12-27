import { useEffect, useRef, useState } from 'react';
import type { ProcessingState } from '../../components/ProcessingStatus';
import { useI18n } from '../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../lib';
import {
  applyPdfPageEdits,
  renderPdfPageThumbnails,
  type PageEditSpec,
  type PdfPageThumbnail,
} from '../../services/pdfService';

export function getPdfBaseName(filename: string): string {
  return filename.replace(/\.pdf$/i, '').trim() || 'document';
}

export interface UsePdfPagesLoaderOptions {
  outputSuffix: string;
  onLoaded?: (thumbnails: PdfPageThumbnail[], file: File) => void;
  onCleared?: () => void;
}

export function usePdfPagesLoader({
  outputSuffix,
  onLoaded,
  onCleared,
}: UsePdfPagesLoaderOptions) {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [originalThumbnails, setOriginalThumbnails] = useState<PdfPageThumbnail[]>([]);
  const [thumbStatus, setThumbStatus] = useState<ProcessingState>('idle');
  const [thumbProgress, setThumbProgress] = useState(0);
  const [thumbMessage, setThumbMessage] = useState('');
  const [outputName, setOutputName] = useState('');
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  const [saveStatus, setSaveStatus] = useState<ProcessingState>('idle');
  const [saveProgress, setSaveProgress] = useState(0);
  const [saveMessage, setSaveMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [resultPages, setResultPages] = useState(0);

  const abortRef = useRef<AbortController | null>(null);
  const onLoadedRef = useRef(onLoaded);
  onLoadedRef.current = onLoaded;
  const onClearedRef = useRef(onCleared);
  onClearedRef.current = onCleared;

  const file = files[0] ?? null;

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const clearResult = () => {
    setSaveStatus('idle');
    setSaveProgress(0);
    setSaveMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setResultPages(0);
  };

  const loadThumbnails = (target: File, password?: string) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setThumbStatus('processing');
    setThumbProgress(5);
    setThumbMessage(t('pdfPagesLoader.rendering'));
    setPasswordError(null);

    void renderPdfPageThumbnails(target, {
      targetWidth: 220,
      signal: controller.signal,
      password,
      onProgress: (done, total) => {
        setThumbProgress(Math.round((done / total) * 100));
        setThumbMessage(
          t('pdfPagesLoader.loadingPage')
            .replace('{done}', String(done))
            .replace('{total}', String(total))
        );
      },
    })
      .then((rendered) => {
        if (controller.signal.aborted) return;
        setOriginalThumbnails(rendered);
        setNeedsPassword(false);
        setPasswordError(null);
        setPdfPassword(password);
        setThumbStatus('idle');
        setThumbProgress(100);
        setThumbMessage('');
        onLoadedRef.current?.(rendered, target);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        const message = getFriendlyErrorMessage(err, locale);
        if (isPasswordRequiredError(err)) {
          setNeedsPassword(true);
          setPasswordError(password ? message : null);
          setPdfPassword(undefined);
          setThumbStatus('idle');
          setThumbProgress(0);
          setThumbMessage('');
        } else {
          setNeedsPassword(false);
          setThumbStatus('error');
          setThumbProgress(0);
          setThumbMessage(message);
        }
      });
  };

  const handleFilesChange = (nextFiles: File[]) => {
    abortRef.current?.abort();
    clearResult();
    setOriginalThumbnails([]);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    onClearedRef.current?.();

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setOutputName('');
      setThumbStatus('idle');
      setThumbProgress(0);
      setThumbMessage('');
      return;
    }

    setOutputName(`${getPdfBaseName(selected[0].name)}-${outputSuffix}`);
    loadThumbnails(selected[0]);
  };

  const savePages = async (specs: PageEditSpec[]) => {
    if (!file || specs.length === 0 || saveStatus === 'processing') return;

    clearResult();
    setSaveStatus('processing');
    setSaveProgress(2);
    setSaveMessage(t('pdfPagesLoader.preparing'));

    try {
      const output = await applyPdfPageEdits(
        file,
        specs,
        outputName,
        (pct, msg) => {
          setSaveProgress(pct);
          setSaveMessage(msg);
        },
        pdfPassword
      );
      setDownloadBlob(output.blob);
      setDownloadName(output.name);
      setResultPages(output.pageCount);
      setSaveStatus('success');
    } catch (err) {
      setSaveStatus('error');
      setSaveProgress(0);
      setSaveMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const resetAll = () => {
    abortRef.current?.abort();
    setFiles([]);
    setOriginalThumbnails([]);
    setThumbStatus('idle');
    setThumbProgress(0);
    setThumbMessage('');
    setOutputName('');
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    clearResult();
    onClearedRef.current?.();
  };

  return {
    file,
    files,
    originalThumbnails,
    thumbStatus,
    thumbProgress,
    thumbMessage,
    outputName,
    setOutputName,
    needsPassword,
    passwordError,
    saveStatus,
    saveProgress,
    saveMessage,
    downloadBlob,
    downloadName,
    resultPages,
    isProcessing: saveStatus === 'processing',
    hasLoadedPages: originalThumbnails.length > 0,
    clearResult,
    loadThumbnails,
    handleFilesChange,
    savePages,
    resetAll,
  };
}
