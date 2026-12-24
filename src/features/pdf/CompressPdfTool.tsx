import { useRef, useState } from 'react';
import { AlertCircle, AlertTriangle, FileText, Loader2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n, type TranslationKey } from '../../i18n';
import { formatFileSize, getFriendlyErrorMessage, isPasswordRequiredError } from '../../lib';
import {
  compressPdf,
  renderPdfFirstPageThumbnail,
  type CompressPdfResult,
} from '../../services/pdfService';

const DPI_OPTIONS: ReadonlyArray<{ value: number; label: string; hintKey: TranslationKey }> = [
  { value: 72, label: '72 DPI', hintKey: 'compressPdf.dpiHint.72' },
  { value: 100, label: '100 DPI', hintKey: 'compressPdf.dpiHint.100' },
  { value: 120, label: '120 DPI', hintKey: 'compressPdf.dpiHint.120' },
  { value: 150, label: '150 DPI', hintKey: 'compressPdf.dpiHint.150' },
  { value: 200, label: '200 DPI', hintKey: 'compressPdf.dpiHint.200' },
];

export interface CompressPdfToolProps {
  onBack: () => void;
}

export function CompressPdfTool({ onBack }: CompressPdfToolProps) {
  const { t } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [metaLoading, setMetaLoading] = useState(false);
  const [metaError, setMetaError] = useState<string | null>(null);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  const [dpi, setDpi] = useState(120);
  const [quality, setQuality] = useState(65);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<CompressPdfResult | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResult(null);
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

  const handleCompress = async () => {
    if (!file || !pageCount || isProcessing) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('compressPdf.statusPreparing'));

    try {
      const output = await compressPdf(
        file,
        {
          dpi,
          quality: quality / 100,
          password: pdfPassword,
          signal: controller.signal,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );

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
    setDpi(120);
    setQuality(65);
    clearResult();
  };

  const canCompress = !!file && !!pageCount && !metaError && !isProcessing;

  const sizeDiffPercent = result
    ? Math.round(((result.compressedSize - result.originalSize) / Math.max(1, result.originalSize)) * 100)
    : 0;

  return (
    <ToolLayout
      title={t('compressPdf.title')}
      description={t('compressPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={file || result ? handleReset : undefined}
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
              <strong>{t('compressPdf.warningTitle')}</strong> {t('compressPdf.warningBody')}
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? t('compressPdf.dropzone.replace') : t('compressPdf.dropzone.choose')}
            hint={t('compressPdf.dropzone.hint')}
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
                    alt={`${t('compressPdf.previewAltPrefix')} ${file.name}`}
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
                      {pageCount === 1 ? t('compressPdf.pageSingular') : t('compressPdf.pagePlural')}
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
              note={t('compressPdf.passwordNote')}
              onSubmit={(pwd) => loadPdfMeta(file, pwd)}
            />
          )}
        </div>
      }
      settings={
        file && pageCount && !metaError ? (
          <div className="space-y-[var(--space-5)]">
            <div className="space-y-[var(--space-2)]">
              <span
                className="block font-semibold"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                {t('compressPdf.dpiLabel')}
              </span>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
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
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[var(--text-sm)]">
                <label htmlFor="compress-pdf-quality" className="font-semibold" style={{ color: 'var(--color-text)' }}>
                  {t('compressPdf.qualityLabel')}
                </label>
                <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {quality}%
                </span>
              </div>
              <input
                id="compress-pdf-quality"
                type="range"
                min={20}
                max={95}
                step={5}
                value={quality}
                disabled={isProcessing}
                onChange={(e) => {
                  setQuality(Number(e.target.value));
                  clearResult();
                }}
                className="w-full accent-[var(--color-accent)]"
              />
              <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                {t('compressPdf.memoryHint')}
              </p>
            </div>
          </div>
        ) : undefined
      }
      actions={
        file && pageCount && !metaError ? (
          <>
            <button
              type="button"
              onClick={() => void handleCompress()}
              disabled={!canCompress}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {isProcessing ? t('compressPdf.actionCompressing') : t('compressPdf.actionCompress')}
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
                {t('compressPdf.actionCancel')}
              </button>
            )}
          </>
        ) : undefined
      }
      result={
        status !== 'idle' || result ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />

            {result && status === 'success' && file && (
              <div className="space-y-[var(--space-4)]">
                <div
                  className="grid grid-cols-3 gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <div>
                    <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                      {t('compressPdf.statOriginal')}
                    </p>
                    <p
                      className="mt-0.5 font-semibold tabular-nums"
                      style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                    >
                      {formatFileSize(result.originalSize)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                      {t('compressPdf.statResult')}
                    </p>
                    <p
                      className="mt-0.5 font-semibold tabular-nums"
                      style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                    >
                      {formatFileSize(result.compressedSize)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                      {t('compressPdf.statChange')}
                    </p>
                    <p
                      className="mt-0.5 font-semibold tabular-nums"
                      style={{
                        color: result.isLarger ? 'var(--color-warning)' : 'var(--color-success)',
                        fontSize: 'var(--text-sm)',
                      }}
                    >
                      {sizeDiffPercent > 0 ? `+${sizeDiffPercent}%` : `${sizeDiffPercent}%`}
                    </p>
                  </div>
                </div>

                {result.isLarger && (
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
                      {t('compressPdf.largerWarning')}
                    </p>
                  </div>
                )}

                <div className="flex flex-col gap-[var(--space-2)] sm:flex-row sm:items-center sm:justify-end">
                  {result.isLarger ? (
                    <>
                      <DownloadButton
                        blob={result.blob}
                        filename={result.name}
                        label={t('compressPdf.downloadAnyway')}
                        variant="secondary"
                      />
                      <DownloadButton
                        blob={file}
                        filename={file.name}
                        label={t('compressPdf.downloadOriginal')}
                        variant="primary"
                      />
                    </>
                  ) : (
                    <DownloadButton
                      blob={result.blob}
                      filename={result.name}
                      label={t('compressPdf.downloadCompressed')}
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default CompressPdfTool;
