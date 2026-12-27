import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, AlertTriangle, Check, Copy, FileText, Loader2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { OcrOfflineCard } from '../../components/OcrOfflineCard';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n, type TranslationKey } from '../../i18n';
import { formatFileSize, getFriendlyErrorMessage, isPasswordRequiredError } from '../../lib';
import {
  runScannedPdfOcr,
  type OcrLanguage,
  type ScannedPdfOcrResult,
} from '../../services/ocrService';
import { renderPdfFirstPageThumbnail } from '../../services/pdfService';

const DPI_OPTIONS: ReadonlyArray<{ value: 150 | 200 | 300; label: string; hintKey: TranslationKey }> = [
  { value: 150, label: '150 DPI', hintKey: 'pdfOcr.dpi.150.hint' },
  { value: 200, label: '200 DPI', hintKey: 'pdfOcr.dpi.200.hint' },
  { value: 300, label: '300 DPI', hintKey: 'pdfOcr.dpi.300.hint' },
];

const PDF_OCR_TOOL_COPY: Record<
  OcrLanguage,
  {
    titleKey: TranslationKey;
    descriptionKey: TranslationKey;
    langNameKey: TranslationKey;
    downloadSuffix: string;
  }
> = {
  eng: {
    titleKey: 'pdfOcr.eng.title',
    descriptionKey: 'pdfOcr.eng.description',
    langNameKey: 'ocrOffline.lang.eng',
    downloadSuffix: '-ocr.txt',
  },
  hin: {
    titleKey: 'pdfOcr.hin.title',
    descriptionKey: 'pdfOcr.hin.description',
    langNameKey: 'ocrOffline.lang.hin',
    downloadSuffix: '-hindi-ocr.txt',
  },
  mar: {
    titleKey: 'pdfOcr.mar.title',
    descriptionKey: 'pdfOcr.mar.description',
    langNameKey: 'ocrOffline.lang.mar',
    downloadSuffix: '-marathi-ocr.txt',
  },
};

export interface ScannedPdfToTextToolProps {
  onBack: () => void;
  language?: OcrLanguage;
}

export function ScannedPdfToTextTool({ onBack, language = 'eng' }: ScannedPdfToTextToolProps) {
  const { locale, t } = useI18n();
  const copy = PDF_OCR_TOOL_COPY[language];
  const localizedLangName = t(copy.langNameKey);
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
    setStatusMessage(t('pdfOcr.statusPreparing'));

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
      setStatusMessage(getFriendlyErrorMessage(err, locale));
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
      title={t(copy.titleKey)}
      description={t(copy.descriptionKey)}
      onBack={onBack}
      backLabel={t('nav.pdf')}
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
            label={file ? t('pdfOcr.dropzone.replace') : t('pdfOcr.dropzone.choose')}
            hint={t('pdfOcr.dropzone.hint')}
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
                    alt={t('pdfOcr.previewAlt').replace('{name}', file.name)}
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
                      {pageCount}{' '}
                      {pageCount === 1 ? t('pdfOcr.pageSingular') : t('pdfOcr.pagePlural')}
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
              note={t('pdfOcr.passwordNote')}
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
                {t('pdfOcr.resolutionLabel')}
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
                        {t(option.hintKey)}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[var(--text-xs)] leading-snug" style={{ color: 'var(--color-text-muted)' }}>
                {t('pdfOcr.workerHint').replace('{lang}', localizedLangName)}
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
                    {t('pdfOcr.includeHeadersTitle')}
                  </p>
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {t('pdfOcr.includeHeadersHint')}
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
                  {includePageHeaders ? t('pdfOcr.toggleOn') : t('pdfOcr.toggleOff')}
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
              {isProcessing ? t('pdfOcr.actionRunning') : t('pdfOcr.actionRun')}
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
                {t('pdfOcr.cancel')}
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
                  {(result.pageCount === 1
                    ? t('pdfOcr.noTextOnePage')
                    : t('pdfOcr.noTextManyPages')
                  )
                    .replace('{lang}', localizedLangName)
                    .replace('{count}', String(result.pageCount))}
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
                    {result.wordCount.toLocaleString()}{' '}
                    {result.wordCount === 1
                      ? t('pdfOcr.wordSingular')
                      : t('pdfOcr.wordPlural')}
                    {' · '}
                    {t('pdfOcr.avgConfidence').replace('{confidence}', String(result.confidence))}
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
                          <span>{t('pdfOcr.copied')}</span>
                        </>
                      ) : (
                        <>
                          <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                          <span>{t('pdfOcr.copyText')}</span>
                        </>
                      )}
                    </button>
                    {txtBlob && (
                      <DownloadButton
                        blob={txtBlob}
                        filename={downloadName}
                        label={t('pdfOcr.downloadTxt')}
                      />
                    )}
                  </div>
                </div>

                <textarea
                  readOnly
                  value={combinedText}
                  aria-label={t('pdfOcr.textareaAria')}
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
