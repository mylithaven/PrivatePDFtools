import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  Copy,
  Image as ImageIcon,
} from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { OcrOfflineCard } from '../../components/OcrOfflineCard';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { checkMegapixelLimit, formatFileSize, getFriendlyErrorMessage } from '../../lib';
import { getImageDimensions } from '../../services/imageService';
import {
  OCR_LANGUAGES,
  runImageOcr,
  type OcrLanguage,
  type OcrResult,
} from '../../services/ocrService';

const IMAGE_OCR_TOOL_COPY: Record<
  OcrLanguage,
  { title: string; description: string; downloadSuffix: string }
> = {
  eng: {
    title: 'Image OCR',
    description:
      'Extract text from images locally using Tesseract.js (English). The OCR engine and language data are bundled locally and loaded only on this page.',
    downloadSuffix: '.txt',
  },
  hin: {
    title: 'Hindi Image OCR (हिन्दी)',
    description:
      'Extract Hindi (Devanagari) text from photos and screenshots locally using Tesseract.js. The OCR engine and Hindi language data are bundled locally and loaded only on this page.',
    downloadSuffix: '-hindi.txt',
  },
  mar: {
    title: 'Marathi Image OCR (मराठी)',
    description:
      'Extract Marathi (Devanagari) text from photos and screenshots locally using Tesseract.js. The OCR engine and Marathi language data are bundled locally and loaded only on this page.',
    downloadSuffix: '-marathi.txt',
  },
};

export interface ImageOcrToolProps {
  onBack: () => void;
  language?: OcrLanguage;
}

export function ImageOcrTool({ onBack, language = 'eng' }: ImageOcrToolProps) {
  const langConfig = OCR_LANGUAGES[language];
  const copy = IMAGE_OCR_TOOL_COPY[language];
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<OcrResult | null>(null);
  const [copied, setCopied] = useState(false);

  const previewUrlRef = useRef<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResult(null);
    setCopied(false);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    abortRef.current?.abort();
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }

    clearResult();
    setDimensions(null);

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setPreviewUrl(null);
      return;
    }

    const target = selected[0];
    const url = URL.createObjectURL(target);
    previewUrlRef.current = url;
    setPreviewUrl(url);

    void getImageDimensions(target)
      .then((dims) => setDimensions(dims))
      .catch(() => setDimensions(null));
  };

  const handleRunOcr = async () => {
    if (!file || isProcessing) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResult();
    setStatus('processing');
    setProgress(1);
    setStatusMessage('Starting OCR worker…');

    try {
      const output = await runImageOcr(file, {
        language,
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

  const txtBlob = useMemo(() => {
    if (!result) return null;
    return new Blob([result.text], { type: 'text/plain;charset=utf-8' });
  }, [result]);

  const downloadName = useMemo(() => {
    if (!file) return `ocr-text${copy.downloadSuffix}`;
    const dot = file.name.lastIndexOf('.');
    const base = (dot > 0 ? file.name.slice(0, dot) : file.name).trim() || 'image';
    return `${base}${copy.downloadSuffix}`;
  }, [file, copy.downloadSuffix]);

  const handleCopy = async () => {
    if (!result?.text) return;
    try {
      await navigator.clipboard.writeText(result.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = result.text;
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
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setFiles([]);
    setPreviewUrl(null);
    setDimensions(null);
    clearResult();
  };

  const mpWarning =
    dimensions ? checkMegapixelLimit(dimensions.width, dimensions.height) : null;

  return (
    <ToolLayout
      title={copy.title}
      description={copy.description}
      onBack={onBack}
      backLabel="Image Tools"
      onReset={file || result ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <OcrOfflineCard language={language} />

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="image/*"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? 'Replace image' : 'Choose an image'}
            hint="Clear, high-contrast scans and screenshots give the best accuracy"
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
                className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt={file.name}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : status === 'error' ? (
                  <AlertCircle
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-error)' }}
                    aria-hidden="true"
                  />
                ) : (
                  <ImageIcon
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
                  {dimensions && (
                    <>
                      {' · '}
                      {dimensions.width}×{dimensions.height}
                    </>
                  )}
                </p>
                {mpWarning && (
                  <p
                    className="mt-1 flex items-center gap-1 text-[var(--text-xs)]"
                    style={{ color: 'var(--color-warning)' }}
                  >
                    <AlertTriangle size={13} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                    <span>{mpWarning.message}</span>
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      }
      settings={
        file ? (
          <div className="space-y-1.5">
            <p
              className="font-medium"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              Language: {langConfig.label}{langConfig.nativeLabel !== langConfig.label ? ` (${langConfig.nativeLabel})` : ''} (bundled locally)
            </p>
            <p className="text-[var(--text-xs)] leading-snug" style={{ color: 'var(--color-text-muted)' }}>
              Runs in a Web Worker using local worker, WASM core (~3.8 MB), and {langConfig.label} trained data ({langConfig.traineddataSizeLabel}) served from this host with no CDN calls. The first run takes a few seconds to initialize.
            </p>
          </div>
        ) : undefined
      }
      actions={
        file ? (
          <>
            <button
              type="button"
              onClick={() => void handleRunOcr()}
              disabled={isProcessing}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {isProcessing ? 'Extracting text…' : 'Extract text'}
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

            {result && status === 'success' && result.characterCount === 0 && (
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
                  No readable {langConfig.label} text was detected in this image. Try a sharper, higher-contrast image or crop closer to the text.
                </p>
              </div>
            )}

            {result && status === 'success' && result.characterCount > 0 && (
              <div className="space-y-[var(--space-3)]">
                <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {result.wordCount.toLocaleString()} word{result.wordCount === 1 ? '' : 's'}
                    {' · '}
                    {result.confidence}% confidence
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
                  value={result.text}
                  aria-label="Recognized OCR text"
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

export default ImageOcrTool;
