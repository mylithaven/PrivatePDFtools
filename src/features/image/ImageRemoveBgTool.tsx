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
      currentFile: 'Starting…',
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
        setDownloadError('Download cancelled.');
      } else {
        setDownloadError(
          err instanceof Error
            ? err.message
            : 'Could not download the local model. Please check your connection and available storage.'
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
    setStatusMessage('Preparing image…');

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
        `Background removed locally (${output.deviceUsed === 'webgpu' ? 'WebGPU' : 'WASM'})`
      );
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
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
      title="Remove Background"
      description="Cut out the background from portraits locally using a cached on-device AI model (MODNet). No uploads or external CDNs."
      onBack={onBack}
      backLabel="Image Tools"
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
                Best for people and portraits.
              </strong>{' '}
              Input images are resized to at most {REMOVE_BG_MAX_DIMENSION} px before processing so
              the tool runs reliably on phones and laptops.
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
                <span>Checking local model cache…</span>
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
                      Local AI model ready ({formatFileSize(estimatedBytes)})
                    </p>
                    <p
                      className="text-[var(--text-xs)]"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      Cached in browser storage ({MODEL_CACHE_NAME}) ·{' '}
                      {preferredDevice === 'webgpu'
                        ? 'WebGPU ready (WASM fallback)'
                        : 'WASM mode'}
                      . Connect to the internet the first time you use this tool. Your files are not
                      uploaded.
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
                  <span>Remove cached model</span>
                </button>
              </div>
            ) : (
              <div className="space-y-[var(--space-3)]">
                <div className="space-y-1">
                  <p
                    className="text-[var(--text-sm)] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    One-time local model download (~{formatFileSize(estimatedBytes)})
                  </p>
                  <p
                    className="text-[var(--text-xs)] leading-relaxed"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Connect to the internet the first time you use this tool. Your files are not
                    uploaded. Downloads Xenova/modnet (quantized, 6.3 MB) and the local ONNX
                    Runtime (
                    {preferredDevice === 'webgpu' ? 'WebGPU + WASM, 16.1 MB' : 'WASM, 13.6 MB'})
                    directly from this site and caches them under{' '}
                    <code className="font-mono">{MODEL_CACHE_NAME}</code>. Zero third-party CDNs.
                  </p>
                </div>

                {!cacheAvailable && (
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    Your browser does not expose the Cache API (it may be blocked in private mode).
                  </p>
                )}

                {downloadingModel && downloadProgress && (
                  <div className="space-y-1.5">
                    <div
                      className="flex items-center justify-between text-[var(--text-xs)] tabular-nums"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      <span className="truncate pr-2">
                        Downloading {downloadProgress.currentFile}…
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
                        <span>Downloading…</span>
                      </>
                    ) : (
                      <>
                        <Download size={16} aria-hidden="true" />
                        <span>Download model ({formatFileSize(estimatedBytes)})</span>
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
                      Cancel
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
            label="Choose a portrait photo"
            hint="JPG, PNG, WebP, or BMP. Processed in a Web Worker on your device."
            showFileList={true}
          />
        </div>
      }
      settings={
        file && inputPreviewUrl && !result ? (
          <div className="space-y-2">
            <p className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
              Selected image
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
                  <span>Removing background…</span>
                </>
              ) : (
                <span>Remove background</span>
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
                Cancel
              </button>
            )}

            {!modelReady && !isProcessing && (
              <span className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
                Click “Download model” above first to enable processing.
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
                    Original ({result.originalWidth} × {result.originalHeight} px)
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
                      alt="Original photo before background removal"
                      className="max-h-[340px] max-w-full object-contain"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 min-w-0">
                  <p
                    className="text-[var(--text-xs)] font-medium"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Transparent PNG ({result.width} × {result.height} px)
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
                      alt="Portrait with transparent background on checkerboard"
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
                    {result.width} × {result.height} px · {formatFileSize(result.blob.size)} · Ran
                    with {result.deviceUsed === 'webgpu' ? 'WebGPU' : 'WASM'}
                  </p>
                </div>
                <DownloadButton
                  blob={result.blob}
                  filename={result.name}
                  label="Download PNG"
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
