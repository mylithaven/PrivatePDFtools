import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Lock, Unlock } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n, type TranslationKey } from '../../i18n';
import { checkMegapixelLimit, formatFileSize, getFriendlyErrorMessage } from '../../lib';
import {
  getImageDimensions,
  resizeImage,
  type ImageTransformResult,
} from '../../services/imageService';

type ResizeMode = 'dimensions' | 'percent' | 'presets';
type ResizeFormat = 'image/jpeg' | 'image/png' | 'image/webp';

interface ResizePreset {
  id: string;
  labelKey: TranslationKey;
  category: string;
  width: number;
  height: number;
}

const RESIZE_PRESETS: ResizePreset[] = [
  { id: 'profile', labelKey: 'imageResize.preset.profile', category: 'Square', width: 400, height: 400 },
  { id: 'social-square', labelKey: 'imageResize.preset.socialSquare', category: 'Square', width: 1080, height: 1080 },
  { id: 'social-link', labelKey: 'imageResize.preset.socialLink', category: 'Landscape', width: 1200, height: 630 },
  { id: 'social-story', labelKey: 'imageResize.preset.socialStory', category: 'Portrait', width: 1080, height: 1920 },
  { id: 'thumb-hd', labelKey: 'imageResize.preset.thumbHd', category: '16:9', width: 320, height: 180 },
  { id: 'thumb-yt', labelKey: 'imageResize.preset.thumbYt', category: '16:9', width: 1280, height: 720 },
];

export interface ImageResizeToolProps {
  onBack: () => void;
}

function defaultFormatForFile(file: File): ResizeFormat {
  const mime = file.type.toLowerCase();
  if (mime === 'image/png') return 'image/png';
  if (mime === 'image/webp') return 'image/webp';
  return 'image/jpeg';
}

export function ImageResizeTool({ onBack }: ImageResizeToolProps) {
  const { t } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [origWidth, setOrigWidth] = useState<number | null>(null);
  const [origHeight, setOrigHeight] = useState<number | null>(null);

  const [mode, setMode] = useState<ResizeMode>('dimensions');
  const [keepAspect, setKeepAspect] = useState(true);
  const [targetWidth, setTargetWidth] = useState<string>('');
  const [targetHeight, setTargetHeight] = useState<string>('');
  const [percentage, setPercentage] = useState<number>(50);
  const [selectedPresetId, setSelectedPresetId] = useState<string>('social-square');
  const [format, setFormat] = useState<ResizeFormat>('image/jpeg');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<ImageTransformResult | null>(null);

  const previewRef = useRef<string | null>(null);
  previewRef.current = previewUrl;

  useEffect(() => {
    return () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    };
  }, []);

  const file = files[0] ?? null;

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResult(null);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    clearResult();
    setOrigWidth(null);
    setOrigHeight(null);
    setTargetWidth('');
    setTargetHeight('');

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(selected[0]);
    setPreviewUrl(url);
    setFormat(defaultFormatForFile(selected[0]));

    void getImageDimensions(selected[0])
      .then(({ width, height }) => {
        setOrigWidth(width);
        setOrigHeight(height);
        setTargetWidth(String(width));
        setTargetHeight(String(height));
      })
      .catch((err) => {
        setStatus('error');
        setStatusMessage(getFriendlyErrorMessage(err));
      });
  };

  const handleWidthChange = (raw: string) => {
    clearResult();
    setTargetWidth(raw);
    const num = Number(raw);
    if (keepAspect && origWidth && origHeight && num > 0 && Number.isFinite(num)) {
      setTargetHeight(String(Math.max(1, Math.round((num / origWidth) * origHeight))));
    }
  };

  const handleHeightChange = (raw: string) => {
    clearResult();
    setTargetHeight(raw);
    const num = Number(raw);
    if (keepAspect && origWidth && origHeight && num > 0 && Number.isFinite(num)) {
      setTargetWidth(String(Math.max(1, Math.round((num / origHeight) * origWidth))));
    }
  };

  const computeOutputDimensions = (): { width: number; height: number } | null => {
    if (!origWidth || !origHeight) return null;
    if (mode === 'percent') {
      const factor = percentage / 100;
      return {
        width: Math.max(1, Math.round(origWidth * factor)),
        height: Math.max(1, Math.round(origHeight * factor)),
      };
    }
    if (mode === 'presets') {
      const preset = RESIZE_PRESETS.find((p) => p.id === selectedPresetId);
      return preset ? { width: preset.width, height: preset.height } : null;
    }
    const w = Math.round(Number(targetWidth));
    const h = Math.round(Number(targetHeight));
    if (!Number.isFinite(w) || !Number.isFinite(h) || w < 1 || h < 1) return null;
    return { width: w, height: h };
  };

  const computedDims = computeOutputDimensions();

  const handleResize = async () => {
    if (!file || !computedDims || status === 'processing') return;

    clearResult();
    setStatus('processing');
    setProgress(25);
    setStatusMessage(t('imageResize.statusResizing'));

    try {
      const output = await resizeImage(file, {
        width: computedDims.width,
        height: computedDims.height,
        format,
        quality: 0.9,
      });
      setResult(output);
      setProgress(100);
      setStatus('success');
      setStatusMessage(`${t('imageResize.statusResizedPrefix')} ${output.width}×${output.height}`);
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFiles([]);
    setPreviewUrl(null);
    setOrigWidth(null);
    setOrigHeight(null);
    setTargetWidth('');
    setTargetHeight('');
    clearResult();
  };

  const isProcessing = status === 'processing';
  const mpWarning =
    (origWidth && origHeight ? checkMegapixelLimit(origWidth, origHeight) : null) ??
    (computedDims ? checkMegapixelLimit(computedDims.width, computedDims.height) : null);

  return (
    <ToolLayout
      title={t('imageResize.title')}
      description={t('imageResize.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={file || result ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="image/*"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? t('imageResize.dropzone.replace') : t('imageResize.dropzone.choose')}
            hint={t('imageResize.dropzone.hint')}
          />

          {file && previewUrl && (
            <div
              className="flex items-center gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div
                className="h-16 w-16 shrink-0 overflow-hidden rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <img
                  src={previewUrl}
                  alt={file.name}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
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
                  {origWidth && origHeight && (
                    <>
                      {' · '}
                      {origWidth}×{origHeight} px
                    </>
                  )}
                </p>
              </div>
            </div>
          )}

          {mpWarning && (
            <div
              role="alert"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-3)] py-[var(--space-2)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                color: 'var(--color-warning)',
                fontSize: 'var(--text-xs)',
              }}
            >
              <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">{mpWarning.message}</p>
            </div>
          )}
        </div>
      }
      settings={
        file && origWidth && origHeight ? (
          <div className="space-y-[var(--space-4)]">
            <div
              role="group"
              aria-label={t('imageResize.modeAriaLabel')}
              className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
              style={{ backgroundColor: 'var(--color-bg)' }}
            >
              {([
                { id: 'dimensions', label: t('imageResize.modePixels') },
                { id: 'percent', label: t('imageResize.modePercent') },
                { id: 'presets', label: t('imageResize.modePresets') },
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
                    className="min-h-[40px] rounded-[var(--radius-sm)] px-2 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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

            {mode === 'dimensions' && (
              <div className="space-y-[var(--space-3)]">
                <div className="grid grid-cols-2 gap-[var(--space-3)]">
                  <div className="space-y-1">
                    <label
                      htmlFor="resize-width"
                      className="block font-medium"
                      style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
                    >
                      {t('imageResize.widthLabel')}
                    </label>
                    <input
                      id="resize-width"
                      type="number"
                      min={1}
                      max={16000}
                      inputMode="numeric"
                      value={targetWidth}
                      disabled={isProcessing}
                      onChange={(e) => handleWidthChange(e.target.value)}
                      className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text)',
                        outlineColor: 'var(--color-accent)',
                      }}
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="resize-height"
                      className="block font-medium"
                      style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
                    >
                      {t('imageResize.heightLabel')}
                    </label>
                    <input
                      id="resize-height"
                      type="number"
                      min={1}
                      max={16000}
                      inputMode="numeric"
                      value={targetHeight}
                      disabled={isProcessing}
                      onChange={(e) => handleHeightChange(e.target.value)}
                      className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text)',
                        outlineColor: 'var(--color-accent)',
                      }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  aria-pressed={keepAspect}
                  disabled={isProcessing}
                  onClick={() => {
                    const next = !keepAspect;
                    setKeepAspect(next);
                    if (next && origWidth && origHeight) {
                      const w = Number(targetWidth);
                      if (w > 0) {
                        setTargetHeight(String(Math.max(1, Math.round((w / origWidth) * origHeight))));
                      }
                    }
                    clearResult();
                  }}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-sm)] px-1 text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    color: keepAspect ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {keepAspect ? (
                    <Lock size={15} strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Unlock size={15} strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span>{t('imageResize.keepAspect')}</span>
                </button>
              </div>
            )}

            {mode === 'percent' && (
              <div className="space-y-[var(--space-2)]">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="resize-percent"
                    className="font-medium"
                    style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                  >
                    {t('imageResize.scaleLabel')}
                  </label>
                  <span
                    className="tabular-nums font-medium"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {percentage}%
                    {computedDims && ` · ${computedDims.width}×${computedDims.height} px`}
                  </span>
                </div>
                <input
                  id="resize-percent"
                  type="range"
                  min={10}
                  max={200}
                  step={5}
                  value={percentage}
                  disabled={isProcessing}
                  onChange={(e) => {
                    setPercentage(Number(e.target.value));
                    clearResult();
                  }}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>
            )}

            {mode === 'presets' && (
              <div className="grid grid-cols-2 gap-[var(--space-2)] sm:grid-cols-3">
                {RESIZE_PRESETS.map((preset) => {
                  const active = selectedPresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={active}
                      disabled={isProcessing}
                      onClick={() => {
                        setSelectedPresetId(preset.id);
                        clearResult();
                      }}
                      className="flex min-h-[60px] flex-col items-start justify-center rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                      style={{
                        backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                        borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                        outlineColor: 'var(--color-accent)',
                      }}
                    >
                      <span
                        className="font-semibold"
                        style={{
                          color: active ? 'var(--color-accent)' : 'var(--color-text)',
                          fontSize: 'var(--text-sm)',
                        }}
                      >
                        {t(preset.labelKey)}
                      </span>
                      <span
                        className="tabular-nums"
                        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                      >
                        {preset.width}×{preset.height}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="space-y-[var(--space-2)] border-t pt-[var(--space-4)]" style={{ borderColor: 'var(--color-border)' }}>
              <span
                className="block font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                {t('imageResize.outputFormatLabel')}
              </span>
              <div
                role="group"
                aria-label={t('imageResize.outputFormatLabel')}
                className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                {([
                  { id: 'image/jpeg', label: 'JPG' },
                  { id: 'image/png', label: 'PNG' },
                  { id: 'image/webp', label: 'WebP' },
                ] as const).map((option) => {
                  const active = format === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      disabled={isProcessing}
                      onClick={() => {
                        setFormat(option.id);
                        clearResult();
                      }}
                      className="min-h-[40px] rounded-[var(--radius-sm)] px-2 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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
            </div>
          </div>
        ) : undefined
      }
      actions={
        file && origWidth && origHeight ? (
          <button
            type="button"
            onClick={handleResize}
            disabled={!computedDims || isProcessing}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing ? t('imageResize.actionResizing') : t('imageResize.actionResize')}
          </button>
        ) : undefined
      }
      result={
        status !== 'idle' || result ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {result && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {result.originalWidth}×{result.originalHeight} → {result.width}×{result.height}
                  {' · '}
                  {formatFileSize(result.newSize)}
                </p>
                <DownloadButton blob={result.blob} filename={result.name} label={t('imageResize.downloadImage')} />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default ImageResizeTool;
