import { useEffect, useMemo, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import {
  parsePageRanges,
  renderPdfFirstPageThumbnail,
  splitPdfByGroups,
  splitPdfEveryPage,
  type PdfOutputFile,
} from '../../../services/pdfService';
import { createZipBlob } from '../../../services/zipService';

export type SplitMode = 'range' | 'every';

export function useSplitPdfState() {
  const { locale, t } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [metaLoading, setMetaLoading] = useState(false);
  const [metaError, setMetaError] = useState<string | null>(null);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  const [mode, setMode] = useState<SplitMode>('range');
  const [rangeInput, setRangeInput] = useState('');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [zipName, setZipName] = useState('');
  const [outputFiles, setOutputFiles] = useState<PdfOutputFile[]>([]);

  const splitAbortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);
  const file = files[0] ?? null;

  useEffect(() => {
    return () => {
      splitAbortRef.current?.abort();
      cancelDownloadsRef.current?.();
    };
  }, []);

  const clearResult = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setZipBlob(null);
    setZipName('');
    setOutputFiles([]);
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
    splitAbortRef.current?.abort();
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

  const rangePreview = useMemo(() => {
    if (mode !== 'range' || !pageCount || !rangeInput.trim()) {
      return { groups: null, error: null as string | null };
    }
    try {
      const groups = parsePageRanges(rangeInput, pageCount);
      return { groups, error: null as string | null };
    } catch (err) {
      return { groups: null, error: getFriendlyErrorMessage(err, locale) };
    }
  }, [locale, mode, pageCount, rangeInput]);

  const handleSplit = async () => {
    if (!file || !pageCount || status === 'processing') return;

    splitAbortRef.current?.abort();
    const controller = new AbortController();
    splitAbortRef.current = controller;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('splitPdf.statusPreparing'));

    try {
      let outputs: PdfOutputFile[];

      if (mode === 'every') {
        outputs = await splitPdfEveryPage(
          file,
          (pct, msg) => {
            if (!controller.signal.aborted) {
              setProgress(pct);
              setStatusMessage(msg);
            }
          },
          pdfPassword,
          controller.signal
        );
      } else {
        const groups = parsePageRanges(rangeInput, pageCount);
        outputs = await splitPdfByGroups(
          file,
          groups,
          (pct, msg) => {
            if (!controller.signal.aborted) {
              setProgress(pct);
              setStatusMessage(msg);
            }
          },
          pdfPassword,
          controller.signal
        );
      }

      if (controller.signal.aborted) return;
      setOutputFiles(outputs);

      if (outputs.length === 1) {
        setZipBlob(null);
        setZipName('');
        setProgress(100);
        setStatusMessage(t('splitPdf.statusReady'));
      } else {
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
        setZipBlob(archive);
        setZipName(`${getBaseName(file.name, { extension: '.pdf', fallback: 'document' })}-split.zip`);
        setProgress(100);
        setStatusMessage(`${t('splitPdf.statusZipPrefix')} ${outputs.length} ${t('splitPdf.statusZipSuffix')}`);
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
    splitAbortRef.current?.abort();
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
    splitAbortRef.current?.abort();
    setFiles([]);
    setPageCount(null);
    setThumbnailUrl(null);
    setMetaLoading(false);
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    setRangeInput('');
    clearResult();
  };

  const isProcessing = status === 'processing';
  const canSplit =
    !!file &&
    !!pageCount &&
    !metaError &&
    !isProcessing &&
    (mode === 'every' || (!!rangePreview.groups && !rangePreview.error));

  return {
    files,
    file,
    pageCount,
    thumbnailUrl,
    metaLoading,
    metaError,
    needsPassword,
    passwordError,
    mode,
    setMode,
    rangeInput,
    setRangeInput,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    zipBlob,
    zipName,
    outputFiles,
    rangePreview,
    isProcessing,
    canSplit,
    clearResult,
    loadPdfMeta,
    handleFilesChange,
    handleSplit,
    handleCancel,
    handleDownloadAllSeparately,
    handleReset,
  };
}
