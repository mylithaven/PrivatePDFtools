import { useRef, useState, type DragEvent } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import { buildSuffixedFilename } from '../../../lib/batchNames';
import { splitFilenameParts } from '../../../lib/fileNames';
import { mergePdfFiles, renderPdfFirstPageThumbnail } from '../../../services/pdfService';
import {
  computeMergeSummary,
  movePdfItem,
  sanitizePdfFilename,
  type PdfItem,
} from './mergePdfHelpers';

function defaultMergeBaseName(firstFileName?: string): string {
  if (!firstFileName) return 'merged';
  const filename = buildSuffixedFilename(firstFileName, '-merged', '.pdf', 'merged');
  return splitFilenameParts(filename).base;
}

export function useMergePdfState() {
  const { t } = useI18n();
  const [items, setItems] = useState<PdfItem[]>([]);
  const [outputName, setOutputName] = useState('merged');
  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultPages, setResultPages] = useState<number>(0);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const idCounter = useRef(0);
  const hasEditedOutputNameRef = useRef(false);

  const handleOutputNameChange = (value: string) => {
    hasEditedOutputNameRef.current = true;
    setOutputName(value);
  };

  const clearResult = () => {
    setResultBlob(null);
    setResultPages(0);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  };

  const loadThumbnailForItem = (id: string, file: File, password?: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, thumbnailLoading: true, passwordError: null, thumbnailError: null }
          : item
      )
    );

    void renderPdfFirstPageThumbnail(file, 112, password)
      .then(({ thumbnailUrl, pageCount }) => {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  thumbnailUrl,
                  pageCount,
                  thumbnailLoading: false,
                  thumbnailError: null,
                  needsPassword: false,
                  passwordError: null,
                  password,
                }
              : item
          )
        );
      })
      .catch((err) => {
        const message = getFriendlyErrorMessage(err);
        const locked = isPasswordRequiredError(err);
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  thumbnailLoading: false,
                  thumbnailError: locked ? null : message,
                  needsPassword: locked,
                  passwordError: locked && password ? message : null,
                  password: locked ? undefined : item.password,
                }
              : item
          )
        );
      });
  };

  const handleFilesChange = (nextFiles: File[]) => {
    // FileDropzone with multiple appends to current files array
    const existingFiles = new Set(items.map((item) => item.file));
    const added = nextFiles.filter((file) => !existingFiles.has(file));
    if (added.length === 0) return;

    clearResult();

    const newItems: PdfItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `pdf-${idCounter.current}`,
        file,
        pageCount: null,
        thumbnailUrl: null,
        thumbnailLoading: true,
        thumbnailError: null,
        needsPassword: false,
        passwordError: null,
      };
    });

    const nextItems = [...items, ...newItems];
    setItems(nextItems);
    if (!hasEditedOutputNameRef.current) {
      setOutputName(defaultMergeBaseName(nextItems[0]?.file.name));
    }

    for (const item of newItems) {
      loadThumbnailForItem(item.id, item.file);
    }
  };

  const handleRemove = (id: string) => {
    clearResult();
    const nextItems = items.filter((item) => item.id !== id);
    setItems(nextItems);
    if (!hasEditedOutputNameRef.current) {
      setOutputName(defaultMergeBaseName(nextItems[0]?.file.name));
    }
  };

  const moveItem = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= items.length || fromIndex === toIndex) return;
    clearResult();
    const nextItems = movePdfItem(items, fromIndex, toIndex);
    setItems(nextItems);
    if (!hasEditedOutputNameRef.current) {
      setOutputName(defaultMergeBaseName(nextItems[0]?.file.name));
    }
  };

  const handleDragStart = (index: number) => {
    setDragIndex(index);
  };

  const handleDragOver = (e: DragEvent<HTMLLIElement>, index: number) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === index) return;
    setDragOverIndex(index);
  };

  const handleDrop = (e: DragEvent<HTMLLIElement>, targetIndex: number) => {
    e.preventDefault();
    if (dragIndex !== null && dragIndex !== targetIndex) {
      moveItem(dragIndex, targetIndex);
    }
    setDragIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    setDragOverIndex(null);
  };

  const handleMerge = async () => {
    if (items.length < 2 || status === 'processing') return;

    setResultBlob(null);
    setResultPages(0);
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('mergePdf.statusPreparing'));

    try {
      const { blob, pageCount } = await mergePdfFiles(
        items.map((item) => item.file),
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        },
        items.map((item) => item.password)
      );
      setResultBlob(blob);
      setResultPages(pageCount);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleReset = () => {
    setItems([]);
    hasEditedOutputNameRef.current = false;
    setOutputName('merged');
    clearResult();
  };

  const isProcessing = status === 'processing';
  const { hasLockedItems, totalSelectedPages, allPagesKnown } = computeMergeSummary(items);
  const downloadFilename = sanitizePdfFilename(outputName);

  return {
    items,
    outputName,
    setOutputName: handleOutputNameChange,
    status,
    progress,
    statusMessage,
    resultBlob,
    resultPages,
    dragIndex,
    dragOverIndex,
    isProcessing,
    hasLockedItems,
    totalSelectedPages,
    allPagesKnown,
    downloadFilename,
    loadThumbnailForItem,
    handleFilesChange,
    handleRemove,
    moveItem,
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleDragEnd,
    handleMerge,
    handleReset,
  };
}
