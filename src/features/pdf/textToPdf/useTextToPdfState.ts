import { useEffect, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import {
  textToPdf,
  type TextToPdfPageSize,
  type TextToPdfResult,
} from '../../../services/pdfService';
import {
  appendUniqueFiles,
  buildBatchPdfFilenames,
  type ConversionQueueItemStatus,
} from '../../convert/batchConversionHelpers';
import { runTextFilePdfBatch } from '../../convert/runTextFilePdfBatch';
import type { TextToPdfQueueItem } from './TextToPdfFileList';

export function useTextToPdfState() {
  const { t, locale } = useI18n();
  const [items, setItems] = useState<TextToPdfQueueItem[]>([]);
  const [text, setText] = useState('');
  const [fontSize, setFontSize] = useState(12);
  const [marginPt, setMarginPt] = useState(54);
  const [pageSize, setPageSize] = useState<TextToPdfPageSize>('a4');
  const [filename, setFilename] = useState('document');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [results, setResults] = useState<TextToPdfResult[]>([]);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);

  const idCounter = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      cancelDownloadsRef.current?.();
      cancelDownloadsRef.current = null;
    };
  }, []);

  const updateItemState = (
    id: string,
    itemStatus: ConversionQueueItemStatus,
    error: string | null,
    result: TextToPdfResult | null
  ) => {
    setItems((prev) =>
      prev.map((curr) =>
        curr.id === id ? { ...curr, itemStatus, error, result } : curr
      )
    );
  };

  const clearResult = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResults([]);
    setZipBlob(null);
    setItems((prev) =>
      prev.map((item) =>
        item.itemStatus === 'pending' && !item.error && !item.result
          ? item
          : { ...item, itemStatus: 'pending', error: null, result: null }
      )
    );
  };

  const loadSingleFileIntoEditor = (item: TextToPdfQueueItem) => {
    setFilename(getBaseName(item.file.name, { extension: '.txt', sanitize: true, fallback: 'document' }));
    void item.file
      .text()
      .then((content) => {
        setText(content);
      })
      .catch(() => {
        updateItemState(item.id, 'error', t('textToPdf.fileReadError'), null);
      });
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const added = appendUniqueFiles(items, nextFiles);
    if (added.length === 0) return;

    abortRef.current?.abort();
    clearResult();

    const newItems: TextToPdfQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `text-pdf-${idCounter.current}`,
        file,
        itemStatus: 'pending',
        error: null,
        result: null,
      };
    });

    const nextList = [...items, ...newItems];
    setItems(nextList);

    if (nextList.length === 1) {
      loadSingleFileIntoEditor(nextList[0]);
    }
  };

  const handleRemoveItem = (id: string) => {
    if (status === 'processing') return;
    clearResult();
    const remaining = items.filter((item) => item.id !== id);
    setItems(remaining);
    if (remaining.length === 1) {
      loadSingleFileIntoEditor(remaining[0]);
    } else if (remaining.length === 0 && items.length === 1) {
      setFilename('document');
    }
  };

  const isProcessing = status === 'processing';
  const hasBatchFiles = items.length > 1;
  const canBuild = (hasBatchFiles || text.trim().length > 0) && !isProcessing;

  const handleBuildPdf = async () => {
    if (!canBuild) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResult();
    setStatus('processing');
    setProgress(4);
    setStatusMessage(t('textToPdf.statusPreparing'));

    try {
      if (!hasBatchFiles) {
        if (items.length === 1) {
          updateItemState(items[0].id, 'processing', null, null);
        }

        const output = await textToPdf(
          text,
          {
            fontSize,
            marginPt,
            pageSize,
            outputFilename: filename,
          },
          (pct, msg) => {
            if (!controller.signal.aborted) {
              setProgress(pct);
              setStatusMessage(msg);
            }
          }
        );

        if (controller.signal.aborted) {
          clearResult();
          return;
        }

        if (items.length === 1) {
          updateItemState(items[0].id, 'done', null, output);
        }

        setResults([output]);
        setZipBlob(null);
        setProgress(100);
        setStatusMessage(
          t(output.pageCount === 1 ? 'textToPdf.statusCreatedOne' : 'textToPdf.statusCreatedMany').replace(
            '{count}',
            String(output.pageCount)
          )
        );
        setStatus('success');
        return;
      }

      const snapshot = items;
      const outputNames = buildBatchPdfFilenames(
        snapshot.map((item) => item.file.name),
        { stripExtension: '.txt', fallbackBase: 'document' }
      );

      const batchOutcome = await runTextFilePdfBatch({
        items: snapshot,
        outputNames,
        signal: controller.signal,
        locale,
        readErrorMessage: t('textToPdf.fileReadError'),
        emptyFileErrorMessage: t('textToPdf.errorEmptyFile'),
        onItemStatus: updateItemState,
        onItemStart: (index, total) => {
          setStatusMessage(
            t('textToPdf.statusConvertingItem')
              .replace('{done}', String(index + 1))
              .replace('{total}', String(total))
          );
        },
        onProgress: (pct, msg) => {
          setProgress(pct);
          if (msg) setStatusMessage(msg);
        },
        convertContent: (content, name) =>
          textToPdf(content, {
            fontSize,
            marginPt,
            pageSize,
            outputFilename: name,
          }),
      });

      if (batchOutcome.aborted || controller.signal.aborted) {
        clearResult();
        return;
      }

      const { succeeded, zipBlob: archive } = batchOutcome;
      if (succeeded.length === 0) {
        setResults([]);
        setZipBlob(null);
        setProgress(0);
        setStatus('error');
        setStatusMessage(t('textToPdf.errorAllFailed'));
        return;
      }

      setResults(succeeded);
      setZipBlob(archive);
      setProgress(100);
      if (succeeded.length === 1) {
        setStatusMessage(t('textToPdf.statusSingleReady'));
      } else if (succeeded.length < snapshot.length) {
        setStatusMessage(
          t('textToPdf.statusPartialReady')
            .replace('{succeeded}', String(succeeded.length))
            .replace('{total}', String(snapshot.length))
        );
      } else {
        setStatusMessage(
          t('textToPdf.statusBatchReady').replace('{count}', String(succeeded.length))
        );
      }
      setStatus('success');
    } catch (err) {
      if (controller.signal.aborted) {
        clearResult();
        return;
      }
      if (items.length === 1) {
        updateItemState(items[0].id, 'error', getFriendlyErrorMessage(err, locale), null);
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

  const handleDownloadAllSeparately = () => {
    if (results.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(
      results.map((res) => ({ name: res.name, blob: res.blob })),
      180
    );
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setItems([]);
    setText('');
    setFontSize(12);
    setMarginPt(54);
    setPageSize('a4');
    setFilename('document');
    setDownloadMode('zip');
    clearResult();
  };

  return {
    items,
    text,
    setText,
    fontSize,
    setFontSize,
    marginPt,
    setMarginPt,
    pageSize,
    setPageSize,
    filename,
    setFilename,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    results,
    zipBlob,
    isProcessing,
    hasBatchFiles,
    canBuild,
    clearResult,
    handleFilesChange,
    handleRemoveItem,
    handleBuildPdf,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
