import { useEffect, useRef, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { checkMegapixelLimit, formatFileSize, getFriendlyErrorMessage } from '../../lib';
import {
  convertImage,
  detectImageTransparency,
  formatSupportsTransparency,
  getImageDimensions,
  type ConvertImageFormat,
  type ImageTransformResult,
} from '../../services/imageService';

const FORMAT_OPTIONS: Array<{ id: ConvertImageFormat; label: string }> = [
  { id: 'image/jpeg', label: 'JPG' },
  { id: 'image/png', label: 'PNG' },
  { id: 'image/webp', label: 'WebP' },
  { id: 'image/bmp', label: 'BMP' },
];

export interface ImageConvertToolProps {
  onBack: () => void;
}

export function ImageConvertTool({ onBack }: ImageConvertToolProps) {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [width, setWidth] = useState<number | null>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [hasTransparency, setHasTransparency] = useState(false);

  const [format, setFormat] = useState<ConvertImageFormat>('image/png');
  const [quality, setQuality] = useState<number>(90);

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
    setWidth(null);
    setHeight(null);
    setHasTransparency(false);

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setPreviewUrl(null);
      return;
    }

    const current = selected[0];
    setPreviewUrl(URL.createObjectURL(current));

    void getImageDimensions(current)
      .then((dims) => {
        setWidth(dims.width);
        setHeight(dims.height);
      })
      .catch(() => {
        // Ignore preview dimension errors; convert will report friendly error
      });

    void detectImageTransparency(current).then((transparent) => {
      setHasTransparency(transparent);
    });
  };

  const handleConvert = async () => {
    if (!file || status === 'processing') return;

    clearResult();
    setStatus('processing');
    setProgress(25);
    setStatusMessage(t('imageConvert.statusConverting'));

    try {
      const output = await convertImage(file, {
        format,
        quality: quality / 100,
      });
      setResult(output);
      setProgress(100);
      setStatus('success');
      const targetLabel =
        FORMAT_OPTIONS.find((f) => f.id === format)?.label ??
        t('imageConvert.fallbackTargetLabel');
      setStatusMessage(t('imageConvert.statusConverted').replace('{format}', targetLabel));
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFiles([]);
    setPreviewUrl(null);
    setWidth(null);
    setHeight(null);
    setHasTransparency(false);
    clearResult();
  };

  const isProcessing = status === 'processing';
  const willLoseTransparency = hasTransparency && !formatSupportsTransparency(format);
  const mpWarning = width && height ? checkMegapixelLimit(width, height) : null;
  const selectedFormatLabel = FORMAT_OPTIONS.find((f) => f.id === format)?.label ?? '';
  const showQuality = format === 'image/jpeg' || format === 'image/webp';

  return (
    <ToolLayout
      title={t('imageConvert.title')}
      description={t('imageConvert.description')}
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
            label={file ? t('imageConvert.dropzone.replace') : t('imageConvert.dropzone.choose')}
            hint={t('imageConvert.dropzone.hint')}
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
                  {width && height && ` · ${width}×${height} px`}
                  {hasTransparency && ` · ${t('imageConvert.transparentTag')}`}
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
        file ? (
          <div className="space-y-[var(--space-4)]">
            <div className="space-y-[var(--space-2)]">
              <span
                className="block font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                {t('imageConvert.convertToLabel')}
              </span>
              <div
                role="group"
                aria-label={t('imageConvert.outputFormatAriaLabel')}
                className="grid grid-cols-4 gap-1 rounded-[var(--radius-md)] p-1"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                {FORMAT_OPTIONS.map((option) => {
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

            {willLoseTransparency && (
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
                <p className="leading-snug">
                  {t('imageConvert.transparencyWarning').replace('{format}', selectedFormatLabel)}
                </p>
              </div>
            )}

            {showQuality && (
              <div className="space-y-[var(--space-2)]">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="convert-quality"
                    className="font-medium"
                    style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                  >
                    {t('imageConvert.qualityLabel')}
                  </label>
                  <span
                    className="font-medium tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {quality}%
                  </span>
                </div>
                <input
                  id="convert-quality"
                  type="range"
                  min={20}
                  max={100}
                  step={2}
                  value={quality}
                  disabled={isProcessing}
                  onChange={(e) => {
                    setQuality(Number(e.target.value));
                    clearResult();
                  }}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>
            )}
          </div>
        ) : undefined
      }
      actions={
        file ? (
          <button
            type="button"
            onClick={handleConvert}
            disabled={isProcessing}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing
              ? t('imageConvert.actionConverting')
              : t('imageConvert.actionConvert').replace('{format}', selectedFormatLabel)}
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
                  {result.name} · {formatFileSize(result.originalSize)} →{' '}
                  {formatFileSize(result.newSize)}
                </p>
                <DownloadButton
                  blob={result.blob}
                  filename={result.name}
                  label={t('imageConvert.download').replace('{format}', selectedFormatLabel)}
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default ImageConvertTool;
