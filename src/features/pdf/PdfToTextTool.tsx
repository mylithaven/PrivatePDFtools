import { useMemo, useState } from 'react';
import { AlertCircle, AlertTriangle, Check, Copy, FileText } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize, getFriendlyErrorMessage, isPasswordRequiredError } from '../../lib';
import { extractTextFromPdf, type PdfToTextResult } from '../../services/pdfService';

export interface PdfToTextToolProps {
  onBack: () => void;
}

export function PdfToTextTool({ onBack }: PdfToTextToolProps) {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [includePageHeaders, setIncludePageHeaders] = useState(true);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [extracted, setExtracted] = useState<PdfToTextResult | null>(null);
  const [copied, setCopied] = useState(false);

  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  const runExtraction = async (target: File, password?: string) => {
    setStatus('processing');
    setProgress(4);
    setStatusMessage(t('pdfToText.statusPreparing'));
    setExtracted(null);
    setCopied(false);
    setPasswordError(null);

    try {
      const result = await extractTextFromPdf(
        target,
        { password },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );

      setNeedsPassword(false);
      setPasswordError(null);
      setExtracted(result);
      setStatus('success');
    } catch (err) {
      const message = getFriendlyErrorMessage(err, locale);
      if (isPasswordRequiredError(err)) {
        setNeedsPassword(true);
        setPasswordError(password ? message : null);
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

  const handleFilesChange = (nextFiles: File[]) => {
    const selected = nextFiles.slice(0, 1);
    setFiles(selected);
    setExtracted(null);
    setCopied(false);
    setNeedsPassword(false);
    setPasswordError(null);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');

    if (selected.length > 0) {
      void runExtraction(selected[0]);
    }
  };

  const combinedText = useMemo(() => {
    if (!extracted) return '';
    if (extracted.pages.length <= 1 || !includePageHeaders) {
      return extracted.pages.map((p) => p.text).filter(Boolean).join('\n\n');
    }
    return extracted.pages
      .map((p) => `${t('pdfToText.pageHeaderLine').replace('{page}', String(p.pageNumber))}\n${p.text}`)
      .join('\n\n');
  }, [extracted, includePageHeaders, t]);

  const txtBlob = useMemo(() => {
    if (!extracted) return null;
    return new Blob([combinedText], { type: 'text/plain;charset=utf-8' });
  }, [extracted, combinedText]);

  const downloadName = useMemo(() => {
    if (!file) return 'extracted.txt';
    const base = file.name.replace(/\.pdf$/i, '').trim() || 'document';
    return `${base}.txt`;
  }, [file]);

  const handleCopy = async () => {
    if (!combinedText) return;
    try {
      await navigator.clipboard.writeText(combinedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older/restricted clipboard contexts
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
    setFiles([]);
    setNeedsPassword(false);
    setPasswordError(null);
    setExtracted(null);
    setCopied(false);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  };

  return (
    <ToolLayout
      title={t('pdfToText.title')}
      description={t('pdfToText.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={file || extracted ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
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
              {t('pdfToText.scannedWarning')}
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? t('pdfToText.dropzone.replace') : t('pdfToText.dropzone.choose')}
            hint={t('pdfToText.dropzone.hint')}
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
                  {extracted && (
                    <>
                      {' · '}
                      {extracted.pageCount} {t(extracted.pageCount === 1 ? 'pdfToText.pageSingular' : 'pdfToText.pagePlural')}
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
              note={t('pdfToText.passwordNote')}
              onSubmit={(pwd) => void runExtraction(file, pwd)}
            />
          )}
        </div>
      }
      settings={
        extracted && extracted.pages.length > 1 ? (
          <div className="flex items-center justify-between gap-[var(--space-3)]">
            <div>
              <p
                className="font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                {t('pdfToText.includeHeadersTitle')}
              </p>
              <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                {t('pdfToText.includeHeadersDesc')}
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
              {includePageHeaders ? t('pdfToText.toggleOn') : t('pdfToText.toggleOff')}
            </button>
          </div>
        ) : undefined
      }
      result={
        status !== 'idle' || extracted ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />

            {extracted && status === 'success' && !extracted.hasText && (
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
                  {t('pdfToText.noTextWarning')}
                </p>
              </div>
            )}

            {extracted && status === 'success' && extracted.hasText && (
              <div className="space-y-[var(--space-3)]">
                <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {extracted.wordCount.toLocaleString()} {t(extracted.wordCount === 1 ? 'pdfToText.wordSingular' : 'pdfToText.wordPlural')} ·{' '}
                    {extracted.characterCount.toLocaleString()} {t('pdfToText.charsLabel')}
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
                          <span>{t('pdfToText.copied')}</span>
                        </>
                      ) : (
                        <>
                          <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                          <span>{t('pdfToText.copyText')}</span>
                        </>
                      )}
                    </button>
                    {txtBlob && (
                      <DownloadButton blob={txtBlob} filename={downloadName} label={t('pdfToText.downloadTxt')} />
                    )}
                  </div>
                </div>

                <textarea
                  readOnly
                  value={combinedText}
                  aria-label={t('pdfToText.textareaAria')}
                  rows={12}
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

export default PdfToTextTool;
