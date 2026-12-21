import { useState } from 'react';
import { AlertTriangle, FileText, Info } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { formatFileSize, getFriendlyErrorMessage } from '../../lib';
import {
  convertWordToPdf,
  type WordToPdfPageSize,
  type WordToPdfStats,
} from '../../services/wordToPdfService';

export interface WordToPdfToolProps {
  onBack: () => void;
}

const PAGE_SIZES: Array<{ id: WordToPdfPageSize; label: string }> = [
  { id: 'a4', label: 'A4' },
  { id: 'letter', label: 'Letter' },
];

export function WordToPdfTool({ onBack }: WordToPdfToolProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [pageSize, setPageSize] = useState<WordToPdfPageSize>('a4');
  const [marginPt, setMarginPt] = useState(48);
  const [baseFontSize, setBaseFontSize] = useState(11);
  const [filename, setFilename] = useState('');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [stats, setStats] = useState<WordToPdfStats | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);

  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setPageCount(null);
    setStats(null);
    setWarnings([]);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    clearResult();
    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setFilename('');
      return;
    }

    const docxFile = selected[0];
    setFilename(docxFile.name.replace(/\.docx?$/i, '').trim() || 'document');
  };

  const handleConvert = async () => {
    if (!file || isProcessing) return;

    clearResult();
    setStatus('processing');
    setProgress(4);
    setStatusMessage('Preparing conversion…');

    try {
      const output = await convertWordToPdf(
        file,
        {
          pageSize,
          marginPt,
          baseFontSize,
          outputFilename: filename,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );

      setDownloadBlob(output.blob);
      setDownloadName(output.name);
      setPageCount(output.pageCount);
      setStats(output.stats);
      setWarnings(output.warnings);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleReset = () => {
    setFiles([]);
    setPageSize('a4');
    setMarginPt(48);
    setBaseFontSize(11);
    setFilename('');
    clearResult();
  };

  const summaryParts: string[] = [];
  if (stats) {
    if (stats.headings > 0) {
      summaryParts.push(`${stats.headings} heading${stats.headings === 1 ? '' : 's'}`);
    }
    if (stats.paragraphs > 0) {
      summaryParts.push(`${stats.paragraphs} paragraph${stats.paragraphs === 1 ? '' : 's'}`);
    }
    if (stats.lists > 0) {
      summaryParts.push(`${stats.lists} list${stats.lists === 1 ? '' : 's'}`);
    }
    if (stats.tables > 0) {
      summaryParts.push(`${stats.tables} table${stats.tables === 1 ? '' : 's'}`);
    }
    if (stats.images > 0) {
      summaryParts.push(`${stats.images} image${stats.images === 1 ? '' : 's'}`);
    }
  }

  return (
    <ToolLayout
      title="Word to PDF"
      description="Convert a .docx Word document into a PDF locally in your browser—supporting headings, paragraphs, lists, tables, and images."
      onBack={onBack}
      backLabel="Convert"
      onReset={file || downloadBlob ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div
            role="note"
            className="flex items-start gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
            style={{
              backgroundColor: 'var(--color-warning-soft)',
              borderColor: 'var(--color-warning)',
              color: 'var(--color-warning)',
            }}
          >
            <Info size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-[var(--text-sm)] font-medium leading-snug">
              Basic conversion; complex layouts may differ.
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? 'Replace .docx file' : 'Select a .docx file'}
            hint="Tap to browse or drag and drop a Word document (.docx only, no uploads)"
          />

          {file && (
            <div
              className="flex items-center gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <FileText
                  size={18}
                  strokeWidth={1.75}
                  style={{ color: 'var(--color-text-muted)' }}
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className="truncate font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {file.name}
                </p>
                <p
                  className="mt-0.5 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {formatFileSize(file.size)}
                </p>
              </div>
            </div>
          )}
        </div>
      }
      settings={
        <div className="space-y-[var(--space-5)]">
          <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
            <div className="space-y-1.5">
              <div className="flex justify-between text-[var(--text-sm)]">
                <label
                  htmlFor="word-pdf-font-size"
                  className="font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  Body text size
                </label>
                <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {baseFontSize} pt
                </span>
              </div>
              <input
                id="word-pdf-font-size"
                type="range"
                min={9}
                max={14}
                step={0.5}
                value={baseFontSize}
                disabled={isProcessing}
                onChange={(e) => {
                  setBaseFontSize(Number(e.target.value));
                  clearResult();
                }}
                className="w-full accent-[var(--color-accent)]"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[var(--text-sm)]">
                <label
                  htmlFor="word-pdf-margin"
                  className="font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  Margins
                </label>
                <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {marginPt} pt
                </span>
              </div>
              <input
                id="word-pdf-margin"
                type="range"
                min={24}
                max={90}
                step={6}
                value={marginPt}
                disabled={isProcessing}
                onChange={(e) => {
                  setMarginPt(Number(e.target.value));
                  clearResult();
                }}
                className="w-full accent-[var(--color-accent)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
            <div className="space-y-1.5">
              <span
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                Page size
              </span>
              <div
                role="group"
                aria-label="Page size"
                className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                {PAGE_SIZES.map((option) => {
                  const active = pageSize === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      disabled={isProcessing}
                      onClick={() => {
                        setPageSize(option.id);
                        clearResult();
                      }}
                      className="min-h-[40px] rounded-[var(--radius-sm)] px-2 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                      style={{
                        backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                        color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                        boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                        outlineColor: 'var(--color-accent)',
                      }}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="word-pdf-filename"
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                Output filename
              </label>
              <input
                id="word-pdf-filename"
                type="text"
                value={filename}
                disabled={isProcessing}
                onChange={(e) => {
                  setFilename(e.target.value);
                  clearResult();
                }}
                placeholder="document"
                className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>
          </div>

          <p className="text-[var(--text-xs)] leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            Uses standard Helvetica fonts locally in your browser. Non-Latin scripts or emojis may appear as &ldquo;?&rdquo;.
          </p>
        </div>
      }
      actions={
        <button
          type="button"
          onClick={handleConvert}
          disabled={!file || isProcessing}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {isProcessing ? 'Converting to PDF…' : 'Convert to PDF'}
        </button>
      }
      result={
        status !== 'idle' || downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {stats && stats.replacedCharacters > 0 && status === 'success' && (
              <div
                className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-warning-soft)',
                  borderColor: 'var(--color-warning)',
                  color: 'var(--color-warning)',
                }}
              >
                <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p className="leading-snug">
                  {stats.replacedCharacters} character
                  {stats.replacedCharacters === 1 ? ' was' : 's were'} not supported by the built-in Helvetica font and replaced with &ldquo;?&rdquo;.
                </p>
              </div>
            )}
            {warnings.length > 0 && status === 'success' && (
              <div
                className="rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-muted)',
                }}
              >
                <p className="font-medium" style={{ color: 'var(--color-text)' }}>
                  Conversion notes
                </p>
                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                  {warnings.map((w, idx) => (
                    <li key={idx}>{w}</li>
                  ))}
                </ul>
              </div>
            )}
            {downloadBlob && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-0.5">
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {downloadName} · {formatFileSize(downloadBlob.size)}
                    {pageCount !== null && (
                      <>
                        {' · '}
                        {pageCount} page{pageCount === 1 ? '' : 's'}
                      </>
                    )}
                  </p>
                  {summaryParts.length > 0 && (
                    <p
                      className="tabular-nums"
                      style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                    >
                      Converted: {summaryParts.join(', ')}
                    </p>
                  )}
                </div>
                <DownloadButton blob={downloadBlob} filename={downloadName} label="Download PDF" />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default WordToPdfTool;
