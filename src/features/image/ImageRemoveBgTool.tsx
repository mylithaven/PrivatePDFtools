import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Loader2,
  Trash2,
  User,
} from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize, getFriendlyErrorMessage } from '../../lib';
import {
  MODEL_CACHE_NAME,
  deleteModelCache,
  downloadModelToCache,
  getEstimatedModelBytes,
  getPreferredLocalDevice,
  isCacheApiAvailable,
  isModelCached,
  type ModelDownloadProgress,
} from '../../services/backgroundRemovalConfig';
import {
  REMOVE_BG_MAX_DIMENSION,
  removeImageBackground,
  terminateRemoveBgWorker,
  type RemoveBackgroundResult,
} from '../../services/removeBgService';

export interface ImageRemoveBgToolProps {
  onBack: () => void;
}

const CHECKER_BG_STYLE = {
  backgroundImage:
    'linear-gradient(45deg, rgba(148,163,184,0.28) 25%, transparent 25%), linear-gradient(-45deg, rgba(148,163,184,0.28) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(148,163,184,0.28) 75%), linear-gradient(-45deg, transparent 75%, rgba(148,163,184,0.28) 75%)',
  backgroundSize: '16px 16px',
  backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0',
};

export function ImageRemoveBgTool({ onBack }: ImageRemoveBgToolProps) {
  const { locale, t } = useI18n();
  const preferredDevice = useMemo(() => getPreferredLocalDevice(), []);
  const estimatedBytes = useMemo(() => getEstimatedModelBytes(preferredDevice), [preferredDevice]);
  const cacheAvailable = useMemo(() => isCacheApiAvailable(), []);

  const [modelReady, setModelReady] = useState(false);
  const [checkingCache, setCheckingCache] = useState(true);
  const [downloadingModel, setDownloadingModel] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<ModelDownloadProgress | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const [files, setFiles] = useState<File[]>([]);
  const [inputPreviewUrl, setInputPreviewUrl] = useState<string | null>(null);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<RemoveBackgroundResult | null>(null);

  const downloadAbortRef = useRef<AbortController | null>(null);
  const inputUrlRef = useRef<string | null>(null);
  const resultUrlsRef = useRef<{ preview?: string; orig?: string }>({});

  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  // Check if the local model is already cached under "toolkit-models-v1"
  useEffect(() => {
    let active = true;
    void isModelCached(preferredDevice).then((cached) => {
      if (!active) return;
      setModelReady(cached);
      setCheckingCache(false);
    });
    return () => {
      active = false;
    };
  }, [preferredDevice]);

  // Cleanup object URLs & active download on unmount
  useEffect(() => {
    return () => {
      downloadAbortRef.current?.abort();
      if (inputUrlRef.current) URL.revokeObjectURL(inputUrlRef.current);
      if (resultUrlsRef.current.preview) URL.revokeObjectURL(resultUrlsRef.current.preview);
      if (resultUrlsRef.current.orig) URL.revokeObjectURL(resultUrlsRef.current.orig);
    };
  }, []);

  const revokeResultUrls = () => {
    if (resultUrlsRef.current.preview) URL.revokeObjectURL(resultUrlsRef.current.preview);
    if (resultUrlsRef.current.orig) URL.revokeObjectURL(resultUrlsRef.current.orig);
    resultUrlsRef.current = {};
  };

  const clearResult = () => {
    revokeResultUrls();
    setResult(null);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  };

  const handleDownloadModel = async () => {
    if (downloadingModel) return;
    setDownloadError(null);
    setDownloadingModel(true);
    setDownloadProgress({
      loadedBytes: 0,
      totalBytes: estimatedBytes,
      percent: 0,
      currentFile: t('removeBg.startingDownload'),
    });

    const controller = new AbortController();
    downloadAbortRef.current = controller;

    try {
      await downloadModelToCache(
        (p) => setDownloadProgress(p),
        controller.signal,
        preferredDevice
      );
      setModelReady(true);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setDownloadError(t('removeBg.downloadCancelled'));
      } else {
        setDownloadError(
          err instanceof Error ? err.message : t('removeBg.downloadErrorFallback')
        );
      }
    } finally {
      downloadAbortRef.current = null;
      setDownloadingModel(false);
    }
  };

  const handleCancelDownload = () => {
    downloadAbortRef.current?.abort();
  };

  const handleDeleteCache = async () => {
    terminateRemoveBgWorker();
    await deleteModelCache();
    setModelReady(false);
    setDownloadProgress(null);
    setDownloadError(null);
    clearResult();
  };

  const handleFilesChange = (nextFiles: File[]) => {
    if (inputUrlRef.current) {
      URL.revokeObjectURL(inputUrlRef.current);
      inputUrlRef.current = null;
    }
    clearResult();

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setInputPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(selected[0]);
    inputUrlRef.current = url;
    setInputPreviewUrl(url);
  };

  const handleRemoveBackground = async () => {
    if (!file || !modelReady || isProcessing) return;
    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('removeBg.statusPreparing'));

    try {
      const output = await removeImageBackground(file, (pct, msg) => {
        setProgress(pct);
        setStatusMessage(msg);
      });
      resultUrlsRef.current = {
        preview: output.previewUrl,
        orig: output.originalPreviewUrl,
      };
      setResult(output);
      setProgress(100);
      setStatusMessage(
        t('removeBg.statusDone').replace(
          '{device}',
          output.deviceUsed === 'webgpu' ? 'WebGPU' : 'WASM'
        )
      );
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleCancelProcessing = () => {
    terminateRemoveBgWorker();
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  };

  const handleReset = () => {
    if (inputUrlRef.current) {
      URL.revokeObjectURL(inputUrlRef.current);
      inputUrlRef.current = null;
    }
    clearResult();
    setFiles([]);
    setInputPreviewUrl(null);
  };

  return (
    <ToolLayout
      title={t('removeBg.title')}
      description={t('removeBg.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={file || result ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          {/* Portrait scope notice */}
          <div
            role="note"
            className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <User
              size={16}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <span>
              <strong style={{ color: 'var(--color-text)' }}>
                {t('removeBg.portraitScopeTitle')}
              </strong>{' '}
              {t('removeBg.portraitScopeBody').replace(
                '{maxPx}',
                String(REMOVE_BG_MAX_DIMENSION)
              )}
            </span>
          </div>

          {/* Model download / cache card */}
          <div
            className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            {checkingCache ? (
              <div
                className="flex items-center gap-2 text-[var(--text-sm)]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <Loader2 size={15} className="animate-spin shrink-0" aria-hidden="true" />
                <span>{t('removeBg.checkingCache')}</span>
              </div>
            ) : modelReady ? (
              <div className="flex flex-wrap items-center justify-between gap-[var(--space-3)]">
                <div className="flex items-center gap-2 text-[var(--text-sm)]">
                  <CheckCircle2
                    size={18}
                    className="shrink-0"
                    style={{ color: 'var(--color-success)' }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-medium" style={{ color: 'var(--color-text)' }}>
                      {t('removeBg.modelReadyTitle').replace(
                        '{size}',
                        formatFileSize(estimatedBytes)
                      )}
                    </p>
                    <p
                      className="text-[var(--text-xs)]"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {t('removeBg.modelReadyDesc')
                        .replace('{cacheName}', MODEL_CACHE_NAME)
                        .replace(
                          '{mode}',
                          preferredDevice === 'webgpu'
                            ? t('removeBg.modeWebGpu')
                            : t('removeBg.modeWasm')
                        )}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDeleteCache()}
                  disabled={isProcessing}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-xs)] font-medium disabled:opacity-45"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  <Trash2 size={13} aria-hidden="true" />
                  <span>{t('removeBg.removeCache')}</span>
                </button>
              </div>
            ) : (
              <div className="space-y-[var(--space-3)]">
                <div className="space-y-1">
                  <p
                    className="text-[var(--text-sm)] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {t('removeBg.downloadTitle').replace(
                      '{size}',
                      formatFileSize(estimatedBytes)
                    )}
                  </p>
                  <p
                    className="text-[var(--text-xs)] leading-relaxed"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {t('removeBg.downloadDescBefore').replace(
                      '{runtimeSize}',
                      preferredDevice === 'webgpu'
                        ? t('removeBg.runtimeWebGpu')
                        : t('removeBg.runtimeWasm')
                    )}{' '}
                    <code className="font-mono">{MODEL_CACHE_NAME}</code>{' '}
                    {t('removeBg.downloadDescAfter')}
                  </p>
                </div>

                {!cacheAvailable && (
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {t('removeBg.cacheUnavailable')}
                  </p>
                )}

                {downloadingModel && downloadProgress && (
                  <div className="space-y-1.5">
                    <div
                      className="flex items-center justify-between text-[var(--text-xs)] tabular-nums"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      <span className="truncate pr-2">
                        {t('removeBg.downloadingFile').replace(
                          '{file}',
                          downloadProgress.currentFile
                        )}
                      </span>
                      <span>
                        {formatFileSize(downloadProgress.loadedBytes)} /{' '}
                        {formatFileSize(downloadProgress.totalBytes)} ({downloadProgress.percent}%)
                      </span>
                    </div>
                    <div
                      className="h-2 w-full overflow-hidden rounded-full"
                      style={{ backgroundColor: 'var(--color-bg)' }}
                    >
                      <div
                        className="h-full transition-all duration-150"
                        style={{
                          width: `${downloadProgress.percent}%`,
                          backgroundColor: 'var(--color-accent)',
                        }}
                      />
                    </div>
                  </div>
                )}

                {downloadError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
                    style={{
                      backgroundColor: 'var(--color-error-soft)',
                      borderColor: 'var(--color-error)',
                      color: 'var(--color-error)',
                    }}
                  >
                    <AlertCircle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{downloadError}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleDownloadModel()}
                    disabled={downloadingModel || !cacheAvailable}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-4)] text-[var(--text-sm)] font-medium text-white disabled:cursor-not-allowed disabled:opacity-45"
                    style={{ backgroundColor: 'var(--color-accent)' }}
                  >
                    {downloadingModel ? (
                      <>
                        <Loader2 size={16} className="animate-spin shrink-0" aria-hidden="true" />
                        <span>{t('removeBg.actionDownloading')}</span>
                      </>
                    ) : (
                      <>
                        <Download size={16} aria-hidden="true" />
                        <span>
                          {t('removeBg.actionDownload').replace(
                            '{size}',
                            formatFileSize(estimatedBytes)
                          )}
                        </span>
                      </>
                    )}
                  </button>
                  {downloadingModel && (
                    <button
                      type="button"
                      onClick={handleCancelDownload}
                      className="inline-flex min-h-[42px] items-center rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] font-medium"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text)',
                      }}
                    >
                      {t('removeBg.cancel')}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp"
            multiple={false}
            disabled={isProcessing}
            label={t('removeBg.dropzone.label')}
            hint={t('removeBg.dropzone.hint')}
            showFileList={true}
          />
        </div>
      }
      settings={
        file && inputPreviewUrl && !result ? (
          <div className="space-y-2">
            <p className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
              {t('removeBg.selectedImage')}
            </p>
            <div
              className="flex justify-center overflow-hidden rounded-[var(--radius-md)] border p-2"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
              }}
            >
              <img
                src={inputPreviewUrl}
                alt={file.name}
                className="max-h-[340px] max-w-full rounded-[var(--radius-sm)] object-contain"
              />
            </div>
          </div>
        ) : null
      }
      actions={
        file ? (
          <div className="flex flex-wrap items-center gap-[var(--space-3)]">
            <button
              type="button"
              onClick={() => void handleRemoveBackground()}
              disabled={!modelReady || isProcessing}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                fontSize: 'var(--text-sm)',
              }}
            >
              {isProcessing ? (
                <>
                  <Loader2 size={18} className="animate-spin shrink-0" aria-hidden="true" />
                  <span>{t('removeBg.actionRemoving')}</span>
                </>
              ) : (
                <span>{t('removeBg.actionRemove')}</span>
              )}
            </button>

            {isProcessing && (
              <button
                type="button"
                onClick={handleCancelProcessing}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              >
                {t('removeBg.cancel')}
              </button>
            )}

            {!modelReady && !isProcessing && (
              <span className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
                {t('removeBg.needDownloadHint')}
              </span>
            )}
          </div>
        ) : null
      }
      result={
        <>
          <ProcessingStatus state={status} progress={progress} message={statusMessage} />
          {result && status === 'success' && (
            <div className="mt-[var(--space-4)] space-y-[var(--space-4)]">
              <div className="grid gap-[var(--space-4)] sm:grid-cols-2">
                <div className="space-y-1.5 min-w-0">
                  <p
                    className="text-[var(--text-xs)] font-medium"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {t('removeBg.originalTitle')
                      .replace('{width}', String(result.originalWidth))
                      .replace('{height}', String(result.originalHeight))}
                  </p>
                  <div
                    className="flex min-h-[200px] items-center justify-center overflow-hidden rounded-[var(--radius-md)] border p-2"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                    }}
                  >
                    <img
                      src={result.originalPreviewUrl}
                      alt={t('removeBg.originalAlt')}
                      className="max-h-[340px] max-w-full object-contain"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 min-w-0">
                  <p
                    className="text-[var(--text-xs)] font-medium"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {t('removeBg.outputTitle')
                      .replace('{width}', String(result.width))
                      .replace('{height}', String(result.height))}
                  </p>
                  <div
                    className="flex min-h-[200px] items-center justify-center overflow-hidden rounded-[var(--radius-md)] border p-2"
                    style={{
                      ...CHECKER_BG_STYLE,
                      borderColor: 'var(--color-border)',
                    }}
                  >
                    <img
                      src={result.previewUrl}
                      alt={t('removeBg.outputAlt')}
                      className="max-h-[340px] max-w-full object-contain"
                    />
                  </div>
                </div>
              </div>

              <div
                className="flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:flex-row sm:items-center sm:justify-between"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div className="min-w-0 text-[var(--text-sm)]">
                  <p className="truncate font-medium" style={{ color: 'var(--color-text)' }}>
                    {result.name}
                  </p>
                  <p
                    className="tabular-nums text-[var(--text-xs)]"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {result.width} × {result.height} px · {formatFileSize(result.blob.size)} ·{' '}
                    {t('removeBg.ranWith').replace(
                      '{device}',
                      result.deviceUsed === 'webgpu' ? 'WebGPU' : 'WASM'
                    )}
                  </p>
                </div>
                <DownloadButton
                  blob={result.blob}
                  filename={result.name}
                  label={t('removeBg.downloadPng')}
                  showSize={true}
                />
              </div>
            </div>
          )}
        </>
      }
    />
  );
}

export default ImageRemoveBgTool;
