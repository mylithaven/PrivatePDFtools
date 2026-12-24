import { useMemo, useState } from 'react';
import { AlertCircle, FileText, Loader2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize, getFriendlyErrorMessage, isPasswordRequiredError } from '../../lib';
import { getBaseName } from '../../lib/fileNames';
import {
  parsePageRanges,
  renderPdfFirstPageThumbnail,
  splitPdfByGroups,
  splitPdfEveryPage,
  type PdfOutputFile,
} from '../../services/pdfService';
import { createZipBlob } from '../../services/zipService';

type SplitMode = 'range' | 'every';

export interface SplitPdfToolProps {
  onBack: () => void;
}


export function SplitPdfTool({ onBack }: SplitPdfToolProps) {
  const { t } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [metaLoading, setMetaLoading] = useState(false);
  const [metaError, setMetaError] = useState<string | null>(null);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  const [mode, setMode] = useState<SplitMode>('range');
  const [rangeInput, setRangeInput] = useState('');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [outputFiles, setOutputFiles] = useState<PdfOutputFile[]>([]);
  const [isZipOutput, setIsZipOutput] = useState(false);

  const file = files[0] ?? null;

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setOutputFiles([]);
    setIsZipOutput(false);
  };

  const loadPdfMeta = (target: File, password?: string) => {
    setMetaLoading(true);
    setMetaError(null);
    setPasswordError(null);

    void renderPdfFirstPageThumbnail(target, 120, password)
      .then((res) => {
        setThumbnailUrl(res.thumbnailUrl);
        setPageCount(res.pageCount);
        setRangeInput(res.pageCount > 1 ? `1-${res.pageCount}` : '1');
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
    clearResult();
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    setThumbnailUrl(null);
    setPageCount(null);
    setRangeInput('');

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setMetaLoading(false);
      return;
    }

    loadPdfMeta(selected[0]);
  };

  const rangePreview = useMemo(() => {
    if (mode !== 'range' || !pageCount || !rangeInput.trim()) {
      return { groups: null, error: null as string | null };
    }
    try {
      const groups = parsePageRanges(rangeInput, pageCount);
      return { groups, error: null as string | null };
    } catch (err) {
      return { groups: null, error: getFriendlyErrorMessage(err) };
    }
  }, [mode, pageCount, rangeInput]);

  const handleSplit = async () => {
    if (!file || !pageCount || status === 'processing') return;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('splitPdf.statusPreparing'));

    try {
      let outputs: PdfOutputFile[];

      if (mode === 'every') {
        outputs = await splitPdfEveryPage(
          file,
          (pct, msg) => {
            setProgress(pct);
            setStatusMessage(msg);
          },
          pdfPassword
        );
      } else {
        const groups = parsePageRanges(rangeInput, pageCount);
        outputs = await splitPdfByGroups(
          file,
          groups,
          (pct, msg) => {
            setProgress(pct);
            setStatusMessage(msg);
          },
          pdfPassword
        );
      }

      setOutputFiles(outputs);

      if (outputs.length === 1) {
        setDownloadBlob(outputs[0].blob);
        setDownloadName(outputs[0].name);
        setIsZipOutput(false);
        setProgress(100);
        setStatusMessage(t('splitPdf.statusReady'));
      } else {
        const zipBlob = await createZipBlob(
          outputs.map((entry) => ({ name: entry.name, blob: entry.blob })),
          (pct, msg) => {
            setProgress(pct);
            setStatusMessage(msg);
          }
        );
        setDownloadBlob(zipBlob);
        setDownloadName(`${getBaseName(file.name, { extension: '.pdf', fallback: 'document' })}-split.zip`);
        setIsZipOutput(true);
        setProgress(100);
        setStatusMessage(`${t('splitPdf.statusZipPrefix')} ${outputs.length} ${t('splitPdf.statusZipSuffix')}`);
      }

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleReset = () => {
    setFiles([]);
    setPageCount(null);
    setThumbnailUrl(null);
    setMetaLoading(false);
    setMetaError(null);
    setNeedsPassword(false);
    setPasswordError(null);
    setPdfPassword(undefined);
    setRangeInput('');
    clearResult();
  };

  const isProcessing = status === 'processing';
  const canSplit =
    !!file &&
    !!pageCount &&
    !metaError &&
    !isProcessing &&
    (mode === 'every' || (!!rangePreview.groups && !rangePreview.error));

  return (
    <ToolLayout
      title={t('splitPdf.title')}
      description={t('splitPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={file || downloadBlob ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? t('splitPdf.dropzone.replace') : t('splitPdf.dropzone.choose')}
            hint={t('splitPdf.dropzone.hint')}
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
                    alt={`${t('splitPdf.previewAltPrefix')} ${file.name}`}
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
                      {pageCount} {pageCount === 1 ? t('splitPdf.pageSingular') : t('splitPdf.pagePlural')}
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
              note={t('splitPdf.passwordNote')}
              onSubmit={(pwd) => loadPdfMeta(file, pwd)}
            />
          )}
        </div>
      }
      settings={
        file && pageCount && !metaError ? (
          <div className="space-y-[var(--space-4)]">
            <div
              role="group"
              aria-label={t('splitPdf.modeAriaLabel')}
              className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
              style={{ backgroundColor: 'var(--color-bg)' }}
            >
              {([
                { id: 'range', label: t('splitPdf.modeRange') },
                { id: 'every', label: t('splitPdf.modeEvery') },
              ] as const).map((option) => {
                const active = mode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    disabled={isProcessing}
                    onClick={() => {
                      setMode(option.id);
                      clearResult();
                    }}
                    className="min-h-[40px] rounded-[var(--radius-sm)] px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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

            {mode === 'range' ? (
              <div className="space-y-[var(--space-2)]">
                <label
                  htmlFor="split-ranges"
                  className="block font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {t('splitPdf.rangesLabel')}
                </label>
                <input
                  id="split-ranges"
                  type="text"
                  value={rangeInput}
                  onChange={(e) => {
                    setRangeInput(e.target.value);
                    clearResult();
                  }}
                  disabled={isProcessing}
                  placeholder={t('splitPdf.rangesPlaceholder')}
                  className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: rangePreview.error ? 'var(--color-error)' : 'var(--color-border)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                />
                {rangePreview.error ? (
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {rangePreview.error}
                  </p>
                ) : rangePreview.groups ? (
                  <p
                    className="tabular-nums text-[var(--text-xs)]"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {t('splitPdf.rangeCreatesPrefix')} {rangePreview.groups.length}{' '}
                    {rangePreview.groups.length === 1
                      ? t('splitPdf.rangeFileSingular')
                      : t('splitPdf.rangeFilePlural')}
                    {rangePreview.groups.length > 1 ? ` ${t('splitPdf.rangeZipSuffix')}` : ''}
                  </p>
                ) : (
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {t('splitPdf.rangesHintPrefix')} 1–{pageCount}.
                  </p>
                )}
              </div>
            ) : (
              <p
                className="tabular-nums text-[var(--text-sm)]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {t('splitPdf.everyPrefix')} {pageCount}{' '}
                {pageCount === 1 ? t('splitPdf.pageSingular') : t('splitPdf.pagePlural')}{' '}
                {t('splitPdf.everyInto')} {pageCount}{' '}
                {pageCount === 1
                  ? t('splitPdf.everySeparateSingular')
                  : t('splitPdf.everySeparatePlural')}
                {pageCount > 1 ? t('splitPdf.everyZipSuffix') : '.'}
              </p>
            )}
          </div>
        ) : undefined
      }
      actions={
        file && pageCount && !metaError ? (
          <button
            type="button"
            onClick={handleSplit}
            disabled={!canSplit}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing ? t('splitPdf.actionSplitting') : t('splitPdf.actionSplit')}
          </button>
        ) : undefined
      }
      result={
        status !== 'idle' || downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {downloadBlob && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {downloadName} · {outputFiles.length}{' '}
                  {outputFiles.length === 1 ? t('splitPdf.fileSingular') : t('splitPdf.filePlural')} ·{' '}
                  {formatFileSize(downloadBlob.size)}
                </p>
                <DownloadButton
                  blob={downloadBlob}
                  filename={downloadName}
                  label={isZipOutput ? t('splitPdf.downloadZip') : t('splitPdf.downloadPdf')}
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default SplitPdfTool;
