import { useState } from 'react';
import { AlertCircle, FileText, Loader2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize, getFriendlyErrorMessage, isPasswordRequiredError } from '../../lib';
import {
  applyPdfPageTools,
  renderPdfFirstPageThumbnail,
  type BlankPagePlacement,
  type BlankPageSizeOption,
  type StandardPdfPageSize,
} from '../../services/pdfService';

export interface PageToolsToolProps {
  onBack: () => void;
}

const PLACEMENT_OPTIONS: Array<{
  id: BlankPagePlacement;
  labelKey: 'pageTools.pos.start' | 'pageTools.pos.before' | 'pageTools.pos.after' | 'pageTools.pos.end';
}> = [
  { id: 'start', labelKey: 'pageTools.pos.start' },
  { id: 'before', labelKey: 'pageTools.pos.before' },
  { id: 'after', labelKey: 'pageTools.pos.after' },
  { id: 'end', labelKey: 'pageTools.pos.end' },
];

const BLANK_SIZE_OPTIONS: Array<{ id: BlankPageSizeOption; label: string; labelKey?: 'pageTools.size.match' }> = [
  { id: 'match', label: 'Match document', labelKey: 'pageTools.size.match' },
  { id: 'a4', label: 'A4' },
  { id: 'letter', label: 'Letter' },
];

const RESIZE_TARGET_OPTIONS: Array<{ id: StandardPdfPageSize; label: string; detail: string }> = [
  { id: 'a4', label: 'A4', detail: '210 × 297 mm' },
  { id: 'letter', label: 'Letter', detail: '8.5 × 11 in' },
];

export function PageToolsTool({ onBack }: PageToolsToolProps) {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [metaLoading, setMetaLoading] = useState(false);
  const [metaError, setMetaError] = useState<string | null>(null);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [pdfPassword, setPdfPassword] = useState<string | undefined>(undefined);

  // Insert blank pages state
  const [insertEnabled, setInsertEnabled] = useState(true);
  const [placement, setPlacement] = useState<BlankPagePlacement>('end');
  const [targetPage, setTargetPage] = useState('1');
  const [blankCount, setBlankCount] = useState('1');
  const [blankSize, setBlankSize] = useState<BlankPageSizeOption>('match');

  // Resize pages state
  const [resizeEnabled, setResizeEnabled] = useState(false);
  const [resizeTarget, setResizeTarget] = useState<StandardPdfPageSize>('a4');
  const [keepOrientation, setKeepOrientation] = useState(true);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [resultPageCount, setResultPageCount] = useState<number | null>(null);

  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setResultPageCount(null);
  };

  const loadPdfMeta = (target: File, password?: string) => {
    setMetaLoading(true);
    setMetaError(null);
    setPasswordError(null);

    void renderPdfFirstPageThumbnail(target, 120, password)
      .then((res) => {
        setThumbnailUrl(res.thumbnailUrl);
        setPageCount(res.pageCount);
        setTargetPage('1');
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

  const parsedCount = Math.max(1, Math.min(100, Math.round(Number(blankCount) || 0)));
  const parsedPageNum = pageCount
    ? Math.max(1, Math.min(pageCount, Math.round(Number(targetPage) || 1)))
    : 1;

  const isBlankCountValid =
    !insertEnabled ||
    (Number.isFinite(Number(blankCount)) && Number(blankCount) >= 1 && Number(blankCount) <= 100);
  const isTargetPageValid =
    !insertEnabled ||
    placement === 'start' ||
    placement === 'end' ||
    (!!pageCount &&
      Number.isFinite(Number(targetPage)) &&
      Number(targetPage) >= 1 &&
      Number(targetPage) <= pageCount);

  const canApply =
    !!file &&
    !!pageCount &&
    !metaError &&
    !isProcessing &&
    (insertEnabled || resizeEnabled) &&
    isBlankCountValid &&
    isTargetPageValid;

  const handleApply = async () => {
    if (!canApply || !file) return;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('pageTools.statusPreparing'));

    try {
      const output = await applyPdfPageTools(
        file,
        {
          insertBlank: {
            enabled: insertEnabled,
            placement,
            pageNumber: parsedPageNum,
            count: parsedCount,
            pageSize: blankSize,
          },
          resizePages: {
            enabled: resizeEnabled,
            targetSize: resizeTarget,
            keepOrientation,
          },
          password: pdfPassword,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );

      setDownloadBlob(output.blob);
      setDownloadName(output.name);
      setResultPageCount(output.pageCount);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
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
    setInsertEnabled(true);
    setPlacement('end');
    setTargetPage('1');
    setBlankCount('1');
    setBlankSize('match');
    setResizeEnabled(false);
    setResizeTarget('a4');
    setKeepOrientation(true);
    clearResult();
  };

  return (
    <ToolLayout
      title={t('pageTools.title')}
      description={t('pageTools.description')}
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
            label={file ? t('pageTools.dropzone.replace') : t('pageTools.dropzone.choose')}
            hint={t('pageTools.dropzone.hint')}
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
                    alt={t('pageTools.previewAlt').replace('{name}', file.name)}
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
                      {pageCount} {t(pageCount === 1 ? 'pageTools.pageSingular' : 'pageTools.pagePlural')}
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
              note={t('pageTools.passwordNote')}
              onSubmit={(pwd) => loadPdfMeta(file, pwd)}
            />
          )}
        </div>
      }
      settings={
        file && pageCount && !metaError ? (
          <div className="space-y-[var(--space-6)]">
            {/* Insert blank pages */}
            <div className="space-y-[var(--space-3)]">
              <div className="flex items-center justify-between gap-[var(--space-3)]">
                <span
                  className="font-semibold"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {t('pageTools.insertTitle')}
                </span>
                <button
                  type="button"
                  aria-pressed={insertEnabled}
                  disabled={isProcessing}
                  onClick={() => {
                    setInsertEnabled((v) => !v);
                    clearResult();
                  }}
                  className="min-h-[36px] rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: insertEnabled ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                    borderColor: insertEnabled ? 'var(--color-accent)' : 'var(--color-border)',
                    color: insertEnabled ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {insertEnabled ? t('pageTools.toggleOn') : t('pageTools.toggleOff')}
                </button>
              </div>

              {insertEnabled && (
                <div className="space-y-[var(--space-3)]">
                  <div className="space-y-1">
                    <span
                      className="block text-[var(--text-xs)] font-medium"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {t('pageTools.positionLabel')}
                    </span>
                    <div
                      role="group"
                      aria-label={t('pageTools.positionAria')}
                      className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
                    >
                      {PLACEMENT_OPTIONS.map((option) => {
                        const active = placement === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            aria-pressed={active}
                            disabled={isProcessing}
                            onClick={() => {
                              setPlacement(option.id);
                              clearResult();
                            }}
                            className="min-h-[40px] rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                            style={{
                              backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                              borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                              color: active ? 'var(--color-accent)' : 'var(--color-text)',
                              outlineColor: 'var(--color-accent)',
                            }}
                          >
                            {t(option.labelKey)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
                    {(placement === 'before' || placement === 'after') && (
                      <div className="space-y-1">
                        <label
                          htmlFor="pt-page-num"
                          className="block text-[var(--text-xs)] font-medium"
                          style={{ color: 'var(--color-text-muted)' }}
                        >
                          {t(placement === 'before' ? 'pageTools.beforePageLabel' : 'pageTools.afterPageLabel').replace(
                            '{total}',
                            String(pageCount)
                          )}
                        </label>
                        <input
                          id="pt-page-num"
                          type="number"
                          min={1}
                          max={pageCount}
                          inputMode="numeric"
                          value={targetPage}
                          disabled={isProcessing}
                          onChange={(e) => {
                            setTargetPage(e.target.value);
                            clearResult();
                          }}
                          className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                          style={{
                            backgroundColor: 'var(--color-bg)',
                            borderColor: isTargetPageValid ? 'var(--color-border)' : 'var(--color-error)',
                            color: 'var(--color-text)',
                            outlineColor: 'var(--color-accent)',
                          }}
                        />
                      </div>
                    )}

                    <div className="space-y-1">
                      <label
                        htmlFor="pt-blank-count"
                        className="block text-[var(--text-xs)] font-medium"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {t('pageTools.blankCountLabel')}
                      </label>
                      <input
                        id="pt-blank-count"
                        type="number"
                        min={1}
                        max={100}
                        inputMode="numeric"
                        value={blankCount}
                        disabled={isProcessing}
                        onChange={(e) => {
                          setBlankCount(e.target.value);
                          clearResult();
                        }}
                        className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          borderColor: isBlankCountValid ? 'var(--color-border)' : 'var(--color-error)',
                          color: 'var(--color-text)',
                          outlineColor: 'var(--color-accent)',
                        }}
                      />
                    </div>
                  </div>

                  {!resizeEnabled && (
                    <div className="space-y-1">
                      <span
                        className="block text-[var(--text-xs)] font-medium"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {t('pageTools.blankSizeLabel')}
                      </span>
                      <div
                        role="group"
                        aria-label={t('pageTools.blankSizeAria')}
                        className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
                        style={{ backgroundColor: 'var(--color-bg)' }}
                      >
                        {BLANK_SIZE_OPTIONS.map((option) => {
                          const active = blankSize === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              aria-pressed={active}
                              disabled={isProcessing}
                              onClick={() => {
                                setBlankSize(option.id);
                                clearResult();
                              }}
                              className="min-h-[38px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                              style={{
                                backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                                color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                                boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                                outlineColor: 'var(--color-accent)',
                              }}
                            >
                              {option.labelKey ? t(option.labelKey) : option.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Resize pages */}
            <div
              className="space-y-[var(--space-3)] border-t pt-[var(--space-5)]"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <div className="flex items-center justify-between gap-[var(--space-3)]">
                <span
                  className="font-semibold"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {t('pageTools.resizeTitle')}
                </span>
                <button
                  type="button"
                  aria-pressed={resizeEnabled}
                  disabled={isProcessing}
                  onClick={() => {
                    setResizeEnabled((v) => !v);
                    clearResult();
                  }}
                  className="min-h-[36px] rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: resizeEnabled ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                    borderColor: resizeEnabled ? 'var(--color-accent)' : 'var(--color-border)',
                    color: resizeEnabled ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {resizeEnabled ? t('pageTools.toggleOn') : t('pageTools.toggleOff')}
                </button>
              </div>

              {resizeEnabled && (
                <div className="space-y-[var(--space-3)]">
                  <div className="grid grid-cols-2 gap-2">
                    {RESIZE_TARGET_OPTIONS.map((option) => {
                      const active = resizeTarget === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={active}
                          disabled={isProcessing}
                          onClick={() => {
                            setResizeTarget(option.id);
                            clearResult();
                          }}
                          className="flex min-h-[52px] flex-col items-center justify-center rounded-[var(--radius-md)] border px-3 py-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                          style={{
                            backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                            borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                            color: active ? 'var(--color-accent)' : 'var(--color-text)',
                            outlineColor: 'var(--color-accent)',
                          }}
                        >
                          <span className="text-[var(--text-sm)] font-semibold">{option.label}</span>
                          <span
                            className="text-[11px] tabular-nums"
                            style={{
                              color: active ? 'var(--color-accent)' : 'var(--color-text-muted)',
                            }}
                          >
                            {option.detail}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-[var(--space-3)]">
                    <div>
                      <p
                        className="text-[var(--text-xs)] font-medium"
                        style={{ color: 'var(--color-text)' }}
                      >
                        {t('pageTools.preserveOrientationTitle')}
                      </p>
                      <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                        {t('pageTools.preserveOrientationDesc').replace(
                          '{target}',
                          resizeTarget === 'a4' ? 'A4' : 'Letter'
                        )}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-pressed={keepOrientation}
                      disabled={isProcessing}
                      onClick={() => {
                        setKeepOrientation((v) => !v);
                        clearResult();
                      }}
                      className="min-h-[36px] shrink-0 rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{
                        backgroundColor: keepOrientation ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                        borderColor: keepOrientation ? 'var(--color-accent)' : 'var(--color-border)',
                        color: keepOrientation ? 'var(--color-accent)' : 'var(--color-text-muted)',
                        outlineColor: 'var(--color-accent)',
                      }}
                    >
                      {keepOrientation ? t('pageTools.toggleOn') : t('pageTools.toggleOff')}
                    </button>
                  </div>

                  <p className="text-[var(--text-xs)] leading-snug" style={{ color: 'var(--color-text-muted)' }}>
                    {t('pageTools.resizeHint')}
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : undefined
      }
      actions={
        file && pageCount && !metaError ? (
          <button
            type="button"
            onClick={() => void handleApply()}
            disabled={!canApply}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing ? t('pageTools.actionBuilding') : t('pageTools.actionApply')}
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
                  {downloadName} · {formatFileSize(downloadBlob.size)}
                  {resultPageCount !== null && (
                    <>
                      {' · '}
                      {resultPageCount} {t(resultPageCount === 1 ? 'pageTools.pageSingular' : 'pageTools.pagePlural')}
                    </>
                  )}
                </p>
                <DownloadButton blob={downloadBlob} filename={downloadName} label={t('pageTools.downloadPdf')} />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default PageToolsTool;
