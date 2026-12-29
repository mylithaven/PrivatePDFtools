import { useEffect, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import {
  markdownToPdf,
  type MarkdownMarginPreset,
  type MarkdownPageSize,
  type MarkdownToPdfResult,
} from '../../../services/markdownToPdfService';
import {
  appendUniqueFiles,
  buildBatchPdfFilenames,
  type ConversionQueueItemStatus,
} from '../batchConversionHelpers';
import { runTextFilePdfBatch } from '../runTextFilePdfBatch';
import type { MarkdownQueueItem } from './MarkdownFileList';
import {
  DEFAULT_MARKDOWN_FILENAME,
  SAMPLE_MARKDOWN,
  getMarkdownBaseFilename,
} from './markdownSample';

export function useMarkdownToPdfState() {
  const { locale, t } = useI18n();
  const [items, setItems] = useState<MarkdownQueueItem[]>([]);
  const [markdown, setMarkdown] = useState('');
  const [mobileTab, setMobileTab] = useState<'write' | 'preview'>('write');

  const [pageSize, setPageSize] = useState<MarkdownPageSize>('a4');
  const [marginPreset, setMarginPreset] = useState<MarkdownMarginPreset>('normal');
  const [fontSize, setFontSize] = useState(11);
  const [pageNumbers, setPageNumbers] = useState(true);
  const [outputFilename, setOutputFilename] = useState(DEFAULT_MARKDOWN_FILENAME);
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [results, setResults] = useState<MarkdownToPdfResult[]>([]);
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
    result: MarkdownToPdfResult | null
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

  const loadSingleFileIntoEditor = (item: MarkdownQueueItem) => {
    setOutputFilename(getMarkdownBaseFilename(item.file.name));
    void item.file
      .text()
      .then((content) => {
        setMarkdown(content);
      })
      .catch(() => {
        updateItemState(item.id, 'error', t('markdownToPdf.fileReadError'), null);
      });
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const added = appendUniqueFiles(items, nextFiles);
    if (added.length === 0) return;

    abortRef.current?.abort();
    clearResult();

    const newItems: MarkdownQueueItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `md-pdf-${idCounter.current}`,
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
      setOutputFilename(DEFAULT_MARKDOWN_FILENAME);
    }
  };

  const handleLoadSample = () => {
    setMarkdown(SAMPLE_MARKDOWN);
    setOutputFilename('project-summary');
    clearResult();
  };

  const isProcessing = status === 'processing';
  const hasBatchFiles = items.length > 1;
  const hasContent = hasBatchFiles || markdown.trim().length > 0;

  const formatSingleStatus = (output: MarkdownToPdfResult) => {
    const statusTemplate =
      output.pageCount === 1
        ? t('markdownToPdf.statusCreatedOne')
        : t('markdownToPdf.statusCreatedMany');
    return statusTemplate
      .replace('{name}', output.name)
      .replace('{count}', String(output.pageCount));
  };

  const handleExport = async () => {
    if (!hasContent || isProcessing) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResult();
    setStatus('processing');
    setProgress(8);
    setStatusMessage(t('markdownToPdf.statusBuilding'));

    try {
      if (!hasBatchFiles) {
        if (items.length === 1) {
          updateItemState(items[0].id, 'processing', null, null);
        }

        const output = await markdownToPdf(markdown, {
          pageSize,
          marginPreset,
          fontSize,
          pageNumbers,
          outputFilename,
        });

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
        setStatusMessage(formatSingleStatus(output));
        setStatus('success');
        return;
      }

      const snapshot = items;
      const outputNames = buildBatchPdfFilenames(
        snapshot.map((item) => item.file.name),
        { fallbackBase: DEFAULT_MARKDOWN_FILENAME }
      );

      const batchOutcome = await runTextFilePdfBatch({
        items: snapshot,
        outputNames,
        signal: controller.signal,
        locale,
        readErrorMessage: t('markdownToPdf.fileReadError'),
        onItemStatus: updateItemState,
        onItemStart: (index, total) => {
          setStatusMessage(
            t('markdownToPdf.statusConvertingItem')
              .replace('{done}', String(index + 1))
              .replace('{total}', String(total))
          );
        },
        onProgress: (pct, msg) => {
          setProgress(pct);
          if (msg) setStatusMessage(msg);
        },
        convertContent: (content, name) =>
          markdownToPdf(content, {
            pageSize,
            marginPreset,
            fontSize,
            pageNumbers,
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
        setStatusMessage(t('markdownToPdf.errorAllFailed'));
        return;
      }

      setResults(succeeded);
      setZipBlob(archive);
      setProgress(100);
      if (succeeded.length === 1) {
        setStatusMessage(formatSingleStatus(succeeded[0]));
      } else if (succeeded.length < snapshot.length) {
        setStatusMessage(
          t('markdownToPdf.statusPartialReady')
            .replace('{succeeded}', String(succeeded.length))
            .replace('{total}', String(snapshot.length))
        );
      } else {
        setStatusMessage(
          t('markdownToPdf.statusBatchReady').replace('{count}', String(succeeded.length))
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
    setMarkdown('');
    setOutputFilename(DEFAULT_MARKDOWN_FILENAME);
    setDownloadMode('zip');
    clearResult();
  };

  return {
    items,
    markdown,
    setMarkdown,
    mobileTab,
    setMobileTab,
    pageSize,
    setPageSize,
    marginPreset,
    setMarginPreset,
    fontSize,
    setFontSize,
    pageNumbers,
    setPageNumbers,
    outputFilename,
    setOutputFilename,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    results,
    zipBlob,
    isProcessing,
    hasBatchFiles,
    hasContent,
    clearResult,
    handleFilesChange,
    handleRemoveItem,
    handleLoadSample,
    handleExport,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
