import { useEffect, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import {
  extractPdfPages,
  renderPdfPageThumbnails,
  splitPdfByGroups,
  type PdfOutputFile,
  type PdfPageThumbnail,
} from '../../../services/pdfService';
import { createZipBlob } from '../../../services/zipService';

export type ExtractOutputMode = 'single' | 'zip';

export function useExtractPagesState() {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [thumbnails, setThumbnails] = useState<PdfPageThumbnail[]>([]);
  const [thumbStatus, setThumbStatus] = useState<ProcessingState>('idle');
  const [thumbProgress, setThumbProgress] = useState(0);
  const [thumbMessage, setThumbMessage] = useState('');
  const [selectedPages, setSelectedPages] = useState<Set<number>>(new Set());
  const [outputMode, setOutputMode] = useState<ExtractOutputMode>('single');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [outputFiles, setOutputFiles] = useState<PdfOutputFile[]>([]);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [zipName, setZipName] = useState('');

  const thumbAbortRef = useRef<AbortController | null>(null);
  const extractAbortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  const file = files[0] ?? null;

  useEffect(() => {
    return () => {
      thumbAbortRef.current?.abort();
      extractAbortRef.current?.abort();
      cancelDownloadsRef.current?.();
    };
  }, []);

  const clearResult = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setOutputFiles([]);
    setZipBlob(null);
    setZipName('');
  };

  const loadThumbnails = (target: File, password?: string) => {
    thumbAbortRef.current?.abort();
    const controller = new AbortController();
    thumbAbortRef.current = controller;

    setThumbStatus('processing');
    setThumbProgress(5);
    setThumbMessage(t('extractPages.statusRendering'));
    setPasswordError(null);

    void renderPdfPageThumbnails(target, {
      targetWidth: 220,
      signal: controller.signal,
      password,
      onProgress: (done, total) => {
        const pct = Math.round((done / total) * 100);
        setThumbProgress(pct);
        setThumbMessage(
          t('extractPages.statusRenderingPage')
            .replace('{done}', String(done))
            .replace('{total}', String(total))
        );
      },
    })
      .then((rendered) => {
        if (controller.signal.aborted) return;
        setThumbnails(rendered);
        setNeedsPassword(false);
        setPasswordError(null);
        setPdfPassword(password);
        setThumbStatus('idle');
        setThumbProgress(100);
        setThumbMessage('');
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
    thumbAbortRef.current?.abort();
    extractAbortRef.current?.abort();
    clearResult();
    setThumbnails([]);
    setSelectedPages(new Set());
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setThumbStatus('idle');
      setThumbProgress(0);
      setThumbMessage('');
      return;
    }

    loadThumbnails(selected[0]);
  };

  const togglePage = (pageNumber: number) => {
    clearResult();
    setSelectedPages((prev) => {
      const next = new Set(prev);
      if (next.has(pageNumber)) {
        next.delete(pageNumber);
      } else {
        next.add(pageNumber);
      }
      return next;
    });
  };

  const selectAll = () => {
    clearResult();
    setSelectedPages(new Set(thumbnails.map((thumb) => thumb.pageNumber)));
  };

  const clearSelection = () => {
    clearResult();
    setSelectedPages(new Set());
  };

  const handleExtract = async () => {
    if (!file || selectedPages.size === 0 || status === 'processing') return;

    extractAbortRef.current?.abort();
    const controller = new AbortController();
    extractAbortRef.current = controller;

    const sortedPages = Array.from(selectedPages).sort((a, b) => a - b);
    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('extractPages.statusPreparing'));

    try {
      if (outputMode === 'zip' && sortedPages.length > 1) {
        const outputs = await splitPdfByGroups(
          file,
          sortedPages.map((p) => [p]),
          (pct, msg) => {
            if (!controller.signal.aborted) {
              setProgress(pct);
              setStatusMessage(msg);
            }
          },
          pdfPassword,
          controller.signal
        );
        if (controller.signal.aborted) return;

        const archive = await createZipBlob(
          outputs.map((entry) => ({ name: entry.name, blob: entry.blob })),
          (pct, msg) => {
            if (!controller.signal.aborted) {
              setProgress(pct);
              setStatusMessage(msg);
            }
          }
        );
        if (controller.signal.aborted) return;

        setOutputFiles(outputs);
        setZipBlob(archive);
        setZipName(
          `${getBaseName(file.name, { extension: '.pdf', fallback: 'document' })}-pages.zip`
        );
        setProgress(100);
        setStatusMessage(
          t('extractPages.statusExtractedZip').replace('{count}', String(sortedPages.length))
        );
      } else {
        const output = await extractPdfPages(
          file,
          sortedPages,
          undefined,
          (pct, msg) => {
            if (!controller.signal.aborted) {
              setProgress(pct);
              setStatusMessage(msg);
            }
          },
          pdfPassword
        );
        if (controller.signal.aborted) return;

        setOutputFiles([output]);
        setZipBlob(null);
        setZipName('');
        setProgress(100);
        setStatusMessage(
          t(
            output.pageCount === 1
              ? 'extractPages.statusExtractedOne'
              : 'extractPages.statusExtractedMany'
          ).replace('{count}', String(output.pageCount))
        );
      }

      setStatus('success');
    } catch (err) {
      if (controller.signal.aborted || (err instanceof Error && err.name === 'AbortError')) {
        clearResult();
        return;
      }
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleCancel = () => {
    extractAbortRef.current?.abort();
    clearResult();
  };

  const handleDownloadAllSeparately = () => {
    if (outputFiles.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(
      outputFiles.map((entry) => ({ blob: entry.blob, name: entry.name })),
      180
    );
  };

  const handleReset = () => {
    thumbAbortRef.current?.abort();
    extractAbortRef.current?.abort();
    setFiles([]);
    setThumbnails([]);
    setThumbStatus('idle');
    setThumbProgress(0);
    setThumbMessage('');
    setSelectedPages(new Set());
    setOutputMode('single');
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    clearResult();
  };

  return {
    files,
    file,
    thumbnails,
    thumbStatus,
    thumbProgress,
    thumbMessage,
    selectedPages,
    outputMode,
    setOutputMode,
    downloadMode,
    setDownloadMode,
    needsPassword,
    passwordError,
    status,
    progress,
    statusMessage,
    outputFiles,
    zipBlob,
    zipName,
    isProcessing: status === 'processing',
    clearResult,
    loadThumbnails,
    handleFilesChange,
    togglePage,
    selectAll,
    clearSelection,
    handleExtract,
    handleCancel,
    handleDownloadAllSeparately,
    handleReset,
  };
}
