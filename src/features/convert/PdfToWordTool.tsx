import { useMemo, useState } from 'react';
import { AlertCircle, AlertTriangle, FileText, Info } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import {
  formatFileSize,
  getFriendlyErrorMessage,
  isPasswordRequiredError,
} from '../../lib';
import {
  buildDocxFromExtractedText,
  convertPdfToWord,
  type PdfToWordResult,
} from '../../services/pdfToWordService';

export interface PdfToWordToolProps {
  onBack: () => void;
}

export function PdfToWordTool({ onBack }: PdfToWordToolProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pageBreaks, setPageBreaks] = useState(true);
  const [includePageLabels, setIncludePageLabels] = useState(false);
  const [filename, setFilename] = useState('');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<PdfToWordResult | null>(null);

  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  const runConversion = async (
    target: File,
    opts?: { password?: string; nextPageBreaks?: boolean; nextLabels?: boolean; nextFilename?: string }
  ) => {
    setStatus('processing');
    setProgress(4);
    setStatusMessage('Preparing PDF…');
    setPasswordError(null);

    try {
      const nextResult = await convertPdfToWord(
        target,
        {
          password: opts?.password,
          pageBreaks: opts?.nextPageBreaks ?? pageBreaks,
          includePageLabels: opts?.nextLabels ?? includePageLabels,
          outputFilename: opts?.nextFilename ?? filename,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );

      setNeedsPassword(false);
      setPasswordError(null);
      setResult(nextResult);
      setStatus('success');
    } catch (err) {
      const message = getFriendlyErrorMessage(err);
      if (isPasswordRequiredError(err)) {
        setNeedsPassword(true);
        setPasswordError(opts?.password ? message : null);
        setStatus('idle');
        setProgress(0);
        setStatusMessage('');
      } else {
        setNeedsPassword(false);
        setStatus('error');
        setProgress(0);
        setStatusMessage(message);
      }
    }
  };

  const rebuildDocx = async (overrides: {
    pageBreaks?: boolean;
    includePageLabels?: boolean;
    outputFilename?: string;
  }) => {
    if (!file || !result || !result.hasText || isProcessing) return;
    setStatus('processing');
    setProgress(78);
    setStatusMessage('Updating .docx…');
    try {
      const rebuilt = await buildDocxFromExtractedText(
        result.extracted,
        file.name,
        {
          pageBreaks: overrides.pageBreaks ?? pageBreaks,
          includePageLabels: overrides.includePageLabels ?? includePageLabels,
          outputFilename: overrides.outputFilename ?? filename,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );
      setResult(rebuilt);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const selected = nextFiles.slice(0, 1);
    setFiles(selected);
    setResult(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');

    if (selected.length === 0) {
      setFilename('');
      return;
    }

    const baseName = selected[0].name.replace(/\.pdf$/i, '').trim() || 'document';
    setFilename(baseName);
    void runConversion(selected[0], { nextFilename: baseName });
  };

  const handleReset = () => {
    setFiles([]);
    setNeedsPassword(false);
    setPasswordError(null);
    setPageBreaks(true);
    setIncludePageLabels(false);
    setFilename('');
    setResult(null);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  };

  const previewText = useMemo(() => {
    if (!result || !result.hasText) return '';
    return result.extracted.pages
      .map((p) =>
        includePageLabels && result.extracted.pages.length > 1
          ? `Page ${p.pageNumber}\n${p.text}`
          : p.text
      )
      .filter(Boolean)
      .join('\n\n');
  }, [result, includePageLabels]);

  return (
    <ToolLayout
      title="PDF to Word"
      description="Extract selectable text from a PDF and save it as a .docx Word file directly in your browser."
      onBack={onBack}
      backLabel="Convert"
      onReset={file || result ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div className="space-y-[var(--space-2)]">
            <div
              role="note"
              className="flex items-start gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <Info
                size={16}
                strokeWidth={1.75}
                className="mt-0.5 shrink-0"
                style={{ color: 'var(--color-accent)' }}
                aria-hidden="true"
              />
              <p className="text-[var(--text-sm)] font-medium leading-snug">
                Text only; layout and images are not preserved.
              </p>
            </div>

            <div
              role="alert"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-warning)',
              }}
            >
              <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">
                Scanned PDFs have no text and cannot be converted here. For scanned or photo-based PDFs, use{' '}
                <a
                  href="/pdf/ocr"
                  className="font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ outlineColor: 'var(--color-accent)' }}
                >
                  Scanned PDF to Text (OCR)
                </a>
                .
              </p>
            </div>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? 'Replace PDF file' : 'Choose a PDF file'}
            hint="Tap to browse or drag and drop a single PDF (no uploads)"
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
                {status === 'error' ? (
                  <AlertCircle
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-error)' }}
                    aria-hidden="true"
                  />
                ) : (
                  <FileText
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                )}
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
                  {result && (
                    <>
                      {' · '}
                      {result.pageCount} page{result.pageCount === 1 ? '' : 's'}
                    </>
                  )}
                </p>
              </div>
            </div>
          )}

          {file && needsPassword && (
            <PdfPasswordPrompt
              error={passwordError}
              busy={isProcessing}
              note="Used only in memory to unlock this file for text extraction."
              onSubmit={(pwd) => void runConversion(file, { password: pwd })}
            />
          )}
        </div>
      }
      settings={
        result && result.hasText ? (
          <div className="space-y-[var(--space-4)]">
            {result.pageCount > 1 && (
              <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
                <div className="flex items-center justify-between gap-[var(--space-3)]">
                  <div>
                    <p
                      className="font-medium"
                      style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                    >
                      Page breaks
                    </p>
                    <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                      Keep each PDF page on its own Word page.
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-pressed={pageBreaks}
                    disabled={isProcessing}
                    onClick={() => {
                      const next = !pageBreaks;
                      setPageBreaks(next);
                      void rebuildDocx({ pageBreaks: next });
                    }}
                    className="min-h-[36px] shrink-0 rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: pageBreaks ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                      borderColor: pageBreaks ? 'var(--color-accent)' : 'var(--color-border)',
                      color: pageBreaks ? 'var(--color-accent)' : 'var(--color-text-muted)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {pageBreaks ? 'On' : 'Off'}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-[var(--space-3)]">
                  <div>
                    <p
                      className="font-medium"
                      style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                    >
                      Include page labels
                    </p>
                    <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                      Add &ldquo;Page N&rdquo; before each page’s text.
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-pressed={includePageLabels}
                    disabled={isProcessing}
                    onClick={() => {
                      const next = !includePageLabels;
                      setIncludePageLabels(next);
                      void rebuildDocx({ includePageLabels: next });
                    }}
                    className="min-h-[36px] shrink-0 rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: includePageLabels ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                      borderColor: includePageLabels ? 'var(--color-accent)' : 'var(--color-border)',
                      color: includePageLabels ? 'var(--color-accent)' : 'var(--color-text-muted)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {includePageLabels ? 'On' : 'Off'}
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-1.5 sm:max-w-sm">
              <label
                htmlFor="pdf-word-filename"
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                Output filename
              </label>
              <input
                id="pdf-word-filename"
                type="text"
                value={filename}
                disabled={isProcessing}
                onChange={(e) => setFilename(e.target.value)}
                onBlur={() => void rebuildDocx({ outputFilename: filename })}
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
        ) : undefined
      }
      result={
        status !== 'idle' || result ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />

            {result && status === 'success' && !result.hasText && (
              <div
                className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-sm)]"
                style={{
                  backgroundColor: 'var(--color-warning-soft)',
                  borderColor: 'var(--color-warning)',
                  color: 'var(--color-warning)',
                }}
              >
                <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p className="leading-snug">
                  No selectable text was found in this PDF. Scanned PDFs have no text layer—try{' '}
                  <a
                    href="/pdf/ocr"
                    className="font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{ outlineColor: 'var(--color-accent)' }}
                  >
                    Scanned PDF to Text (OCR)
                  </a>{' '}
                  instead.
                </p>
              </div>
            )}

            {result && status === 'success' && result.hasText && result.blob && (
              <div className="space-y-[var(--space-3)]">
                <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-0.5">
                    <p
                      className="tabular-nums"
                      style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                    >
                      {result.name} · {formatFileSize(result.blob.size)}
                    </p>
                    <p
                      className="tabular-nums"
                      style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                    >
                      {result.wordCount.toLocaleString()} word{result.wordCount === 1 ? '' : 's'} ·{' '}
                      {result.characterCount.toLocaleString()} chars · Text only
                    </p>
                  </div>
                  <DownloadButton blob={result.blob} filename={result.name} label="Download .docx" />
                </div>

                <textarea
                  readOnly
                  value={previewText}
                  aria-label="Extracted text preview"
                  rows={10}
                  className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    fontSize: 'var(--text-sm)',
                    fontFamily: 'var(--font-mono)',
                    outlineColor: 'var(--color-accent)',
                  }}
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default PdfToWordTool;
