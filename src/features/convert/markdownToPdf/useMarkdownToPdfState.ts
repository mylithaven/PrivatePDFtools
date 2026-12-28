import { useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import {
  markdownToPdf,
  type MarkdownMarginPreset,
  type MarkdownPageSize,
  type MarkdownToPdfResult,
} from '../../../services/markdownToPdfService';
import {
  DEFAULT_MARKDOWN_FILENAME,
  SAMPLE_MARKDOWN,
  getMarkdownBaseFilename,
} from './markdownSample';

export function useMarkdownToPdfState() {
  const { locale, t } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [markdown, setMarkdown] = useState('');
  const [mobileTab, setMobileTab] = useState<'write' | 'preview'>('write');

  const [pageSize, setPageSize] = useState<MarkdownPageSize>('a4');
  const [marginPreset, setMarginPreset] = useState<MarkdownMarginPreset>('normal');
  const [fontSize, setFontSize] = useState(11);
  const [pageNumbers, setPageNumbers] = useState(true);
  const [outputFilename, setOutputFilename] = useState(DEFAULT_MARKDOWN_FILENAME);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<MarkdownToPdfResult | null>(null);

  const isProcessing = status === 'processing';
  const hasContent = markdown.trim().length > 0;

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResult(null);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const selected = nextFiles.slice(0, 1);
    setFiles(selected);
    clearResult();

    if (selected.length === 0) return;
    const file = selected[0];
    setOutputFilename(getMarkdownBaseFilename(file.name));

    void file
      .text()
      .then((content) => {
        setMarkdown(content);
      })
      .catch((err) => {
        setStatus('error');
        setStatusMessage(getFriendlyErrorMessage(err, locale));
      });
  };

  const handleLoadSample = () => {
    setMarkdown(SAMPLE_MARKDOWN);
    setOutputFilename('project-summary');
    clearResult();
  };

  const handleExport = async () => {
    if (!hasContent || isProcessing) return;
    clearResult();
    setStatus('processing');
    setProgress(35);
    setStatusMessage(t('markdownToPdf.statusBuilding'));

    try {
      const output = await markdownToPdf(markdown, {
        pageSize,
        marginPreset,
        fontSize,
        pageNumbers,
        outputFilename,
      });
      setResult(output);
      setProgress(100);
      const statusTemplate =
        output.pageCount === 1
          ? t('markdownToPdf.statusCreatedOne')
          : t('markdownToPdf.statusCreatedMany');
      setStatusMessage(
        statusTemplate
          .replace('{name}', output.name)
          .replace('{count}', String(output.pageCount))
      );
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleReset = () => {
    setFiles([]);
    setMarkdown('');
    setOutputFilename(DEFAULT_MARKDOWN_FILENAME);
    clearResult();
  };

  return {
    files,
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
    status,
    progress,
    statusMessage,
    result,
    isProcessing,
    hasContent,
    clearResult,
    handleFilesChange,
    handleLoadSample,
    handleExport,
    handleReset,
  };
}
