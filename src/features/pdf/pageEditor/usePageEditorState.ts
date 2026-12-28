import { useEffect, useRef, useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import { getBaseName } from '../../../lib/fileNames';
import { applyPdfPageEdits, renderPdfPageThumbnails } from '../../../services/pdfService';
import {
  deletePageFromList,
  duplicatePageInList,
  movePageInList,
  restoreOriginalPages,
  reversePageList,
  rotateAllPages,
  rotatePageInList,
  type EditablePage,
} from './pageEditorHelpers';

export function usePageEditorState() {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [originalPages, setOriginalPages] = useState<EditablePage[]>([]);
  const [pages, setPages] = useState<EditablePage[]>([]);
  const [thumbStatus, setThumbStatus] = useState<ProcessingState>('idle');
  const [thumbProgress, setThumbProgress] = useState(0);
  const [thumbMessage, setThumbMessage] = useState('');
  const [outputName, setOutputName] = useState('');
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [resultPages, setResultPages] = useState(0);

  const idCounter = useRef(0);
  const abortRef = useRef<AbortController | null>(null);

  const file = files[0] ?? null;

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const nextId = () => {
    idCounter.current += 1;
    return `page-${idCounter.current}`;
  };

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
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
    setThumbMessage(t('pageEditor.renderingThumbnails'));
    setPasswordError(null);

    void renderPdfPageThumbnails(target, {
      targetWidth: 220,
      signal: controller.signal,
      password,
      onProgress: (done, total) => {
        setThumbProgress(Math.round((done / total) * 100));
        setThumbMessage(
          t('pageEditor.renderingProgress')
            .replace('{done}', String(done))
            .replace('{total}', String(total))
        );
      },
    })
      .then((rendered) => {
        if (controller.signal.aborted) return;
        const editable: EditablePage[] = rendered.map((thumb) => ({
          id: nextId(),
          sourcePageNumber: thumb.pageNumber,
          thumbnailUrl: thumb.thumbnailUrl,
          rotation: 0,
        }));
        setOriginalPages(editable);
        setPages(editable);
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
    abortRef.current?.abort();
    clearResult();
    setOriginalPages([]);
    setPages([]);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setOutputName('');
      setThumbStatus('idle');
      setThumbProgress(0);
      setThumbMessage('');
      return;
    }

    setOutputName(`${getBaseName(selected[0].name, { extension: '.pdf', fallback: 'document' })}-edited`);
    loadThumbnails(selected[0]);
  };

  const movePage = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= pages.length || fromIndex === toIndex) return;
    clearResult();
    setPages((prev) => movePageInList(prev, fromIndex, toIndex));
  };

  const rotatePage = (id: string, delta: number) => {
    clearResult();
    setPages((prev) => rotatePageInList(prev, id, delta));
  };

  const rotateAll = (delta: number) => {
    if (pages.length === 0) return;
    clearResult();
    setPages((prev) => rotateAllPages(prev, delta));
  };

  const duplicatePage = (index: number) => {
    clearResult();
    setPages((prev) => duplicatePageInList(prev, index, nextId()));
  };

  const deletePage = (id: string) => {
    clearResult();
    setPages((prev) => deletePageFromList(prev, id));
  };

  const reverseOrder = () => {
    if (pages.length < 2) return;
    clearResult();
    setPages((prev) => reversePageList(prev));
  };

  const restoreOriginal = () => {
    clearResult();
    setPages(restoreOriginalPages(originalPages, nextId));
  };

  const handleSave = async () => {
    if (!file || pages.length === 0 || status === 'processing') return;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('pageEditor.preparingPages'));

    try {
      const output = await applyPdfPageEdits(
        file,
        pages.map((p) => ({ sourcePageNumber: p.sourcePageNumber, rotation: p.rotation })),
        outputName,
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        },
        pdfPassword
      );
      setDownloadBlob(output.blob);
      setDownloadName(output.name);
      setResultPages(output.pageCount);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setFiles([]);
    setOriginalPages([]);
    setPages([]);
    setThumbStatus('idle');
    setThumbProgress(0);
    setThumbMessage('');
    setOutputName('');
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    clearResult();
  };

  const isProcessing = status === 'processing';
  const hasLoadedPages = originalPages.length > 0;

  return {
    files,
    file,
    pages,
    thumbStatus,
    thumbProgress,
    thumbMessage,
    outputName,
    setOutputName,
    needsPassword,
    passwordError,
    status,
    progress,
    statusMessage,
    downloadBlob,
    downloadName,
    resultPages,
    isProcessing,
    hasLoadedPages,
    clearResult,
    loadThumbnails,
    handleFilesChange,
    movePage,
    rotatePage,
    rotateAll,
    duplicatePage,
    deletePage,
    reverseOrder,
    restoreOriginal,
    handleSave,
    handleReset,
  };
}
