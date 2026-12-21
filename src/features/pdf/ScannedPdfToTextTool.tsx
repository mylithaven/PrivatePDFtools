import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, AlertTriangle, Check, Copy, FileText, Loader2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { OcrOfflineCard } from '../../components/OcrOfflineCard';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { formatFileSize, getFriendlyErrorMessage, isPasswordRequiredError } from '../../lib';
import {
  OCR_LANGUAGES,
  runScannedPdfOcr,
  type OcrLanguage,
  type ScannedPdfOcrResult,
} from '../../services/ocrService';
import { renderPdfFirstPageThumbnail } from '../../services/pdfService';

const DPI_OPTIONS = [
  { value: 150, label: '150 DPI', hint: 'Faster' },
  { value: 200, label: '200 DPI', hint: 'Balanced' },
  { value: 300, label: '300 DPI', hint: 'Crisper' },
] as const;

const PDF_OCR_TOOL_COPY: Record<
  OcrLanguage,
  { title: string; description: string; downloadSuffix: string }
> = {
  eng: {
    title: 'Scanned PDF to Text',
    description: 'Render each PDF page one at a time and recognize English text locally with Tesseract.js.',
    downloadSuffix: '-ocr.txt',
  },
  hin: {
    title: 'Hindi PDF OCR (हिन्दी)',
    description: 'Render each scanned PDF page one at a time and recognize Hindi (Devanagari) text locally with Tesseract.js.',
    downloadSuffix: '-hindi-ocr.txt',
  },
  mar: {
    title: 'Marathi PDF OCR (मराठी)',
    description: 'Render each scanned PDF page one at a time and recognize Marathi (Devanagari) text locally with Tesseract.js.',
    downloadSuffix: '-marathi-ocr.txt',
  },
};

export interface ScannedPdfToTextToolProps {
  onBack: () => void;
  language?: OcrLanguage;
}

export function ScannedPdfToTextTool({ onBack, language = 'eng' }: ScannedPdfToTextToolProps) {
  const langConfig = OCR_LANGUAGES[language];
  const copy = PDF_OCR_TOOL_COPY[language];
  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [metaLoading, setMetaLoading] = useState(false);
  const [metaError, setMetaError] = useState<string | null>(null);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  const [dpi, setDpi] = useState<number>(200);
  const [includePageHeaders, setIncludePageHeaders] = useState(true);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<ScannedPdfOcrResult | null>(null);
  const [copied, setCopied] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResult(null);
    setCopied(false);
  };

  const loadPdfMeta = (target: File, password?: string) => {
    setMetaLoading(true);
    setMetaError(null);
    setPasswordError(null);

    void renderPdfFirstPageThumbnail(target, 120, password)
      .then((res) => {
        setThumbnailUrl(res.thumbnailUrl);
        setPageCount(res.pageCount);
        setNeedsPassword(false);
        setPasswordError(null);
        setPdfPassword(password);
        setMetaLoading(false);
      })
      .catch((err) => {
        const message = getFriendlyErrorMessage(err);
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
    abortRef.current?.abort();
    clearResult();
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    setThumbnailUrl(null);
    setPageCount(null);

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setMetaLoading(false);
      return;
    }

    loadPdfMeta(selected[0]);
  };

  const handleRunOcr = async () => {
    if (!file || !pageCount || isProcessing) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage('Preparing scanned PDF…');

    try {
      const output = await runScannedPdfOcr(file, {
        language,
        dpi,
        password: pdfPassword,
        signal: controller.signal,
        onProgress: (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        },
      });
      setResult(output);
      setStatus('success');
    } catch (err) {
      if (controller.signal.aborted) {
        setStatus('idle');
        setProgress(0);
        setStatusMessage('');
        return;
      }
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const combinedText = useMemo(() => {
    if (!result) return '';
    if (result.pages.length <= 1 || !includePageHeaders) {
      return result.pages.map((p) => p.text).filter(Boolean).join('\n\n');
    }
    return result.pages
      .map((p) => `--- Page ${p.pageNumber} ---\n${p.text}`)
      .join('\n\n');
  }, [result, includePageHeaders]);

  const txtBlob = useMemo(() => {
    if (!result) return null;
    return new Blob([combinedText], { type: 'text/plain;charset=utf-8' });
  }, [result, combinedText]);

  const downloadName = useMemo(() => {
    if (!file) return `ocr-pdf-text${copy.downloadSuffix}`;
    const base = file.name.replace(/\.pdf$/i, '').trim() || 'document';
    return `${base}${copy.downloadSuffix}`;
  }, [file, copy.downloadSuffix]);

  const handleCopy = async () => {
    if (!combinedText) return;
    try {
      await navigator.clipboard.writeText(combinedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = combinedText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setFiles([]);
    setPageCount(null);
    setThumbnailUrl(null);
    setMetaLoading(false);
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    setDpi(200);
    setIncludePageHeaders(true);
    clearResult();
  };

  const canRun = !!file && !!pageCount && !metaError && !isProcessing;

  return (
    <ToolLayout
      title={copy.title}
      description={copy.description}
      onBack={onBack}
      backLabel="PDF Tools"
      onReset={file || result ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <OcrOfflineCard language={language} />

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? 'Replace PDF file' : 'Choose a PDF file'}
            hint="Tap to browse or drag and drop a scanned PDF"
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
                className="flex h-16 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {metaLoading && (
                  <Loader2
                    size={16}
                    strokeWidth={2}
                    className="animate-spin"
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                )}
                {!metaLoading && thumbnailUrl && (
                  <img
                    src={thumbnailUrl}
                    alt={`First page preview of ${file.name}`}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
                {!metaLoading && !thumbnailUrl && (
                  metaError ? (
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
                  )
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
                  {pageCount !== null && (
                    <>
                      {' · '}
                      {pageCount} page{pageCount === 1 ? '' : 's'}
                    </>
                  )}
                </p>
                {metaError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {metaError}
                  </p>
                )}
              </div>
            </div>
          )}

          {file && needsPassword && (
            <PdfPasswordPrompt
              error={passwordError}
              busy={metaLoading}
              note="Used only in memory to unlock this file for OCR."
              onSubmit={(pwd) => loadPdfMeta(file, pwd)}
            />
          )}
        </div>
      }
      settings={
        file && pageCount && !metaError ? (
          <div className="space-y-[var(--space-4)]">
            <div className="space-y-[var(--space-2)]">
              <span
                className="block font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                Render resolution
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {DPI_OPTIONS.map((option) => {
                  const active = dpi === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={active}
                      disabled={isProcessing}
                      onClick={() => {
                        setDpi(option.value);
                        clearResult();
                      }}
                      className="flex min-h-[48px] flex-col items-center justify-center rounded-[var(--radius-sm)] border px-2 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                      style={{
                        backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                        borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                        color: active ? 'var(--color-accent)' : 'var(--color-text)',
                        outlineColor: 'var(--color-accent)',
                      }}
                    >
                      <span className="text-[var(--text-xs)] font-semibold tabular-nums">
                        {option.label}
                      </span>
                      <span
                        className="text-[11px]"
                        style={{
                          color: active ? 'var(--color-accent)' : 'var(--color-text-muted)',
                        }}
                      >
                        {option.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[var(--text-xs)] leading-snug" style={{ color: 'var(--color-text-muted)' }}>
                Pages are rendered and recognized one at a time in {langConfig.label} using the local OCR worker (no uploads).
              </p>
            </div>

            {pageCount > 1 && (
              <div
                className="flex items-center justify-between gap-[var(--space-3)] border-t pt-[var(--space-4)]"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <div>
                  <p
                    className="font-medium"
                    style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                  >
                    Include page headers
                  </p>
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    Adds &ldquo;--- Page N ---&rdquo; between pages.
                  </p>
                </div>
                <button
                  type="button"
                  aria-pressed={includePageHeaders}
                  onClick={() => {
                    setIncludePageHeaders((v) => !v);
                    setCopied(false);
                  }}
                  className="min-h-[36px] rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: includePageHeaders ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                    borderColor: includePageHeaders ? 'var(--color-accent)' : 'var(--color-border)',
                    color: includePageHeaders ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {includePageHeaders ? 'On' : 'Off'}
                </button>
              </div>
            )}
          </div>
        ) : undefined
      }
      actions={
        file && pageCount && !metaError ? (
          <>
            <button
              type="button"
              onClick={() => void handleRunOcr()}
              disabled={!canRun}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {isProcessing ? 'Recognizing text…' : 'Run OCR'}
            </button>
            {isProcessing && (
              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-sm)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                Cancel
              </button>
            )}
          </>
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
                  No readable {langConfig.label} text was detected across {result.pageCount} page
                  {result.pageCount === 1 ? '' : 's'}. Try a higher DPI (300 DPI) if the scan is faint or small.
                </p>
              </div>
            )}

            {result && status === 'success' && result.hasText && (
              <div className="space-y-[var(--space-3)]">
                <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {result.wordCount.toLocaleString()} word{result.wordCount === 1 ? '' : 's'}
                    {' · '}
                    {result.confidence}% avg confidence
                  </p>
                  <div className="flex flex-col gap-[var(--space-2)] sm:flex-row">
                    <button
                      type="button"
                      onClick={() => void handleCopy()}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        borderColor: copied ? 'var(--color-success)' : 'var(--color-border)',
                        color: copied ? 'var(--color-success)' : 'var(--color-text)',
                        outlineColor: 'var(--color-accent)',
                      }}
                    >
                      {copied ? (
                        <>
                          <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                          <span>Copy text</span>
                        </>
                      )}
                    </button>
                    {txtBlob && (
                      <DownloadButton blob={txtBlob} filename={downloadName} label="Download .txt" />
                    )}
                  </div>
                </div>

                <textarea
                  readOnly
                  value={combinedText}
                  aria-label="OCR extracted PDF text"
                  rows={12}
                  className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    fontSize: 'var(--text-sm)',
                    fontFamily: language === 'eng' ? 'var(--font-mono)' : 'var(--font-sans)',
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

export default ScannedPdfToTextTool;
