import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Grid,
  Image as ImageIcon,
  Loader2,
  Type,
} from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { checkMegapixelLimit, formatFileSize, getFriendlyErrorMessage } from '../../lib';
import { decodeImageFile } from '../../services/imageService';
import {
  applyWatermarkBatch,
  renderWatermarkedCanvas,
  type WatermarkBatchResult,
  type WatermarkMode,
  type WatermarkOutputFormat,
  type WatermarkPosition,
  type WatermarkSettings,
} from '../../services/watermarkImageService';

export interface ImageWatermarkToolProps {
  onBack: () => void;
}

const GRID_POSITIONS: Array<{ id: Exclude<WatermarkPosition, 'tile'>; label: string }> = [
  { id: 'top-left', label: 'Top left' },
  { id: 'top-center', label: 'Top center' },
  { id: 'top-right', label: 'Top right' },
  { id: 'center-left', label: 'Middle left' },
  { id: 'center', label: 'Center' },
  { id: 'center-right', label: 'Middle right' },
  { id: 'bottom-left', label: 'Bottom left' },
  { id: 'bottom-center', label: 'Bottom center' },
  { id: 'bottom-right', label: 'Bottom right' },
];

const TEXT_COLOR_SWATCHES = ['#ffffff', '#000000', '#facc15', '#ef4444', '#2563eb'];

const FORMAT_OPTIONS: Array<{ id: WatermarkOutputFormat; label: string }> = [
  { id: 'original', label: 'Keep original' },
  { id: 'image/png', label: 'PNG' },
  { id: 'image/jpeg', label: 'JPG' },
  { id: 'image/webp', label: 'WebP' },
];

const MAX_PREVIEW_DIM = 960;

export function ImageWatermarkTool({ onBack }: ImageWatermarkToolProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [previewImage, setPreviewImage] = useState<{
    img: HTMLImageElement;
    width: number;
    height: number;
    name: string;
  } | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState<string | null>(null);

  const [mode, setMode] = useState<WatermarkMode>('text');
  const [text, setText] = useState('© Private Toolkit');
  const [color, setColor] = useState('#ffffff');

  const [logoFiles, setLogoFiles] = useState<File[]>([]);
  const [logoImage, setLogoImage] = useState<HTMLImageElement | null>(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);
  const [logoError, setLogoError] = useState<string | null>(null);

  const [position, setPosition] = useState<WatermarkPosition>('bottom-right');
  const [sizePercent, setSizePercent] = useState(22);
  const [opacityPercent, setOpacityPercent] = useState(65);
  const [marginPercent, setMarginPercent] = useState(4);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [outputFormat, setOutputFormat] = useState<WatermarkOutputFormat>('original');
  const [quality, setQuality] = useState(90);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [batchResult, setBatchResult] = useState<WatermarkBatchResult | null>(null);

  const previewCleanupRef = useRef<(() => void) | null>(null);
  const logoCleanupRef = useRef<(() => void) | null>(null);
  const logoUrlRef = useRef<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const isProcessing = status === 'processing';
  const activePreviewFile = files[previewIndex] ?? files[0] ?? null;

  const settings = useMemo<WatermarkSettings>(
    () => ({
      mode,
      text,
      color,
      logoImage,
      position,
      sizePercent,
      opacity: opacityPercent / 100,
      marginPercent,
      rotationDeg,
      format: outputFormat,
      quality: quality / 100,
    }),
    [mode, text, color, logoImage, position, sizePercent, opacityPercent, marginPercent, rotationDeg, outputFormat, quality]
  );

  const previewDimensions = useMemo(() => {
    if (!previewImage) return null;
    const { width, height } = previewImage;
    const maxSide = Math.max(width, height);
    if (maxSide <= MAX_PREVIEW_DIM) return { width, height };
    const scale = MAX_PREVIEW_DIM / maxSide;
    return {
      width: Math.max(1, Math.round(width * scale)),
      height: Math.max(1, Math.round(height * scale)),
    };
  }, [previewImage]);

  const mpWarning = useMemo(() => {
    if (!previewImage) return null;
    return checkMegapixelLimit(previewImage.width, previewImage.height, previewImage.name);
  }, [previewImage]);

  const canApply =
    files.length > 0 &&
    !isProcessing &&
    (mode === 'text' ? text.trim().length > 0 : logoImage !== null);

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      previewCleanupRef.current?.();
      logoCleanupRef.current?.();
      if (logoUrlRef.current) URL.revokeObjectURL(logoUrlRef.current);
    };
  }, []);

  // Load selected preview image
  useEffect(() => {
    previewCleanupRef.current?.();
    previewCleanupRef.current = null;
    setPreviewError(null);

    if (!activePreviewFile) {
      setPreviewImage(null);
      setPreviewLoading(false);
      return;
    }

    let cancelled = false;
    setPreviewLoading(true);
    void decodeImageFile(activePreviewFile)
      .then(({ img, cleanup }) => {
        if (cancelled) {
          cleanup();
          return;
        }
        previewCleanupRef.current = cleanup;
        setPreviewImage({
          img,
          width: img.naturalWidth,
          height: img.naturalHeight,
          name: activePreviewFile.name,
        });
        setPreviewLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setPreviewImage(null);
        setPreviewError(getFriendlyErrorMessage(err));
        setPreviewLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activePreviewFile]);

  // Redraw live preview canvas
  useEffect(() => {
    if (!previewImage || !previewDimensions || !canvasRef.current) return;
    const rafId = window.requestAnimationFrame(() => {
      if (!canvasRef.current) return;
      try {
        renderWatermarkedCanvas(
          canvasRef.current,
          previewImage.img,
          settings,
          previewDimensions.width,
          previewDimensions.height,
          { flattenWhite: outputFormat === 'image/jpeg' }
        );
      } catch {
        // Leave last valid preview visible
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [previewImage, previewDimensions, settings, outputFormat]);

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setBatchResult(null);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    clearResult();
    setFiles(nextFiles);
    setPreviewIndex(0);
  };

  const handleLogoChange = (nextFiles: File[]) => {
    logoCleanupRef.current?.();
    logoCleanupRef.current = null;
    if (logoUrlRef.current) {
      URL.revokeObjectURL(logoUrlRef.current);
      logoUrlRef.current = null;
    }
    setLogoError(null);
    clearResult();

    const selected = nextFiles.slice(0, 1);
    setLogoFiles(selected);

    if (selected.length === 0) {
      setLogoImage(null);
      setLogoPreviewUrl(null);
      return;
    }

    const logoFile = selected[0];
    const url = URL.createObjectURL(logoFile);
    logoUrlRef.current = url;
    setLogoPreviewUrl(url);

    void decodeImageFile(logoFile)
      .then(({ img, cleanup }) => {
        logoCleanupRef.current = cleanup;
        setLogoImage(img);
      })
      .catch((err) => {
        setLogoImage(null);
        setLogoError(getFriendlyErrorMessage(err));
      });
  };

  const handleModeChange = (nextMode: WatermarkMode) => {
    setMode(nextMode);
    clearResult();
  };

  const handleApply = async () => {
    if (!canApply) return;
    clearResult();
    setStatus('processing');
    setProgress(5);
    setStatusMessage('Preparing watermark batch…');

    try {
      const output = await applyWatermarkBatch(files, settings, (pct, msg) => {
        setProgress(pct);
        setStatusMessage(msg);
      });
      setBatchResult(output);
      setProgress(100);
      setStatusMessage(
        output.items.length === 1
          ? `Ready: ${output.items[0].name}`
          : `Watermarked ${output.items.length} images — ready as ZIP or individual files`
      );
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleReset = () => {
    previewCleanupRef.current?.();
    previewCleanupRef.current = null;
    logoCleanupRef.current?.();
    logoCleanupRef.current = null;
    if (logoUrlRef.current) {
      URL.revokeObjectURL(logoUrlRef.current);
      logoUrlRef.current = null;
    }
    setFiles([]);
    setPreviewIndex(0);
    setPreviewImage(null);
    setPreviewError(null);
    setLogoFiles([]);
    setLogoImage(null);
    setLogoPreviewUrl(null);
    setLogoError(null);
    clearResult();
  };

  const showQuality = outputFormat === 'image/jpeg' || outputFormat === 'image/webp';

  return (
    <ToolLayout
      title="Watermark Image"
      description="Add a text or logo watermark with custom position, size, opacity, and rotation. Batch process multiple images and download as a ZIP."
      onBack={onBack}
      backLabel="Image Tools"
      onReset={files.length > 0 || batchResult ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp"
            multiple={true}
            disabled={isProcessing}
            label="Choose images to watermark"
            hint="Select one or multiple JPG, PNG, WebP, or BMP files. Batch exports bundle into a ZIP."
            showFileList={true}
          />

          {previewLoading && (
            <div
              className="flex items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <Loader2 size={16} className="animate-spin shrink-0" aria-hidden="true" />
              <span>Loading preview…</span>
            </div>
          )}

          {previewError && (
            <div
              role="alert"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                borderColor: 'var(--color-error)',
                color: 'var(--color-error)',
              }}
            >
              <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{previewError}</span>
            </div>
          )}

          {mpWarning && (
            <div
              role="status"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-warning)',
              }}
            >
              <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{mpWarning.message}</span>
            </div>
          )}
        </div>
      }
      settings={
        files.length > 0 ? (
          <div className="space-y-[var(--space-5)]">
            {/* Watermark type + content */}
            <div
              className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex flex-wrap gap-[var(--space-2)]">
                <button
                  type="button"
                  onClick={() => handleModeChange('text')}
                  disabled={isProcessing}
                  className="inline-flex min-h-[42px] items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors"
                  style={{
                    backgroundColor: mode === 'text' ? 'var(--color-accent)' : 'var(--color-bg)',
                    borderColor: mode === 'text' ? 'var(--color-accent)' : 'var(--color-border)',
                    color: mode === 'text' ? '#ffffff' : 'var(--color-text)',
                  }}
                  aria-pressed={mode === 'text'}
                >
                  <Type size={16} aria-hidden="true" />
                  <span>Text watermark</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleModeChange('logo')}
                  disabled={isProcessing}
                  className="inline-flex min-h-[42px] items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors"
                  style={{
                    backgroundColor: mode === 'logo' ? 'var(--color-accent)' : 'var(--color-bg)',
                    borderColor: mode === 'logo' ? 'var(--color-accent)' : 'var(--color-border)',
                    color: mode === 'logo' ? '#ffffff' : 'var(--color-text)',
                  }}
                  aria-pressed={mode === 'logo'}
                >
                  <ImageIcon size={16} aria-hidden="true" />
                  <span>Logo image</span>
                </button>
              </div>

              {mode === 'text' ? (
                <div className="space-y-[var(--space-3)]">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="wm-text"
                      className="block text-[var(--text-sm)] font-medium"
                      style={{ color: 'var(--color-text)' }}
                    >
                      Watermark text
                    </label>
                    <input
                      id="wm-text"
                      type="text"
                      value={text}
                      onChange={(e) => {
                        setText(e.target.value);
                        clearResult();
                      }}
                      disabled={isProcessing}
                      placeholder="© Your Name"
                      className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text)',
                        outlineColor: 'var(--color-accent)',
                      }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-[var(--space-2)]">
                    <span className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                      Color
                    </span>
                    <input
                      type="color"
                      aria-label="Watermark text color"
                      value={color}
                      onChange={(e) => {
                        setColor(e.target.value);
                        clearResult();
                      }}
                      disabled={isProcessing}
                      className="h-9 w-11 cursor-pointer rounded-[var(--radius-sm)] border p-0.5"
                      style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-bg)' }}
                    />
                    {TEXT_COLOR_SWATCHES.map((swatch) => (
                      <button
                        key={swatch}
                        type="button"
                        aria-label={`Use color ${swatch}`}
                        onClick={() => {
                          setColor(swatch);
                          clearResult();
                        }}
                        disabled={isProcessing}
                        className="h-7 w-7 rounded-full border transition-transform hover:scale-105"
                        style={{
                          backgroundColor: swatch,
                          borderColor: color.toLowerCase() === swatch ? 'var(--color-accent)' : 'var(--color-border)',
                          boxShadow: color.toLowerCase() === swatch ? '0 0 0 2px var(--color-accent)' : undefined,
                        }}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-[var(--space-3)]">
                  <FileDropzone
                    files={logoFiles}
                    onFilesChange={handleLogoChange}
                    accept="image/png,image/webp,image/jpeg,image/svg+xml,.png,.webp,.jpg,.jpeg,.svg"
                    multiple={false}
                    disabled={isProcessing}
                    label={logoFiles.length > 0 ? 'Replace logo image' : 'Choose a logo image'}
                    hint="Transparent PNG or WebP works best."
                    showFileList={false}
                  />
                  {logoPreviewUrl && logoFiles[0] && (
                    <div
                      className="flex items-center gap-[var(--space-3)] rounded-[var(--radius-md)] border p-[var(--space-2)]"
                      style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                    >
                      <img
                        src={logoPreviewUrl}
                        alt="Watermark logo preview"
                        className="h-12 w-12 rounded-[var(--radius-sm)] object-contain"
                      />
                      <span className="truncate text-[var(--text-sm)]" style={{ color: 'var(--color-text)' }}>
                        {logoFiles[0].name}
                      </span>
                    </div>
                  )}
                  {logoError && (
                    <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                      {logoError}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Position + appearance sliders */}
            <div
              className="grid gap-[var(--space-5)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:grid-cols-2"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="space-y-[var(--space-2)]">
                <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                  Position
                </span>
                <div className="grid max-w-[200px] grid-cols-3 gap-1.5">
                  {GRID_POSITIONS.map((pos) => {
                    const active = position === pos.id;
                    return (
                      <button
                        key={pos.id}
                        type="button"
                        onClick={() => {
                          setPosition(pos.id);
                          clearResult();
                        }}
                        disabled={isProcessing}
                        title={pos.label}
                        aria-label={pos.label}
                        aria-pressed={active}
                        className="flex h-10 items-center justify-center rounded-[var(--radius-sm)] border transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--color-accent)' : 'var(--color-bg)',
                          borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                        }}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: active ? '#ffffff' : 'var(--color-text-muted)' }}
                        />
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPosition('tile');
                    if (rotationDeg === 0) setRotationDeg(-25);
                    clearResult();
                  }}
                  disabled={isProcessing}
                  aria-pressed={position === 'tile'}
                  className="mt-1 inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium"
                  style={{
                    backgroundColor: position === 'tile' ? 'var(--color-accent)' : 'var(--color-bg)',
                    borderColor: position === 'tile' ? 'var(--color-accent)' : 'var(--color-border)',
                    color: position === 'tile' ? '#ffffff' : 'var(--color-text)',
                  }}
                >
                  <Grid size={15} aria-hidden="true" />
                  <span>Repeat / tile across image</span>
                </button>
              </div>

              <div className="space-y-[var(--space-3)]">
                <div className="space-y-1">
                  <label htmlFor="wm-size" className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                    Size: <span className="tabular-nums">{sizePercent}%</span>
                  </label>
                  <input
                    id="wm-size"
                    type="range"
                    min={6}
                    max={60}
                    step={1}
                    value={sizePercent}
                    onChange={(e) => {
                      setSizePercent(Number(e.target.value));
                      clearResult();
                    }}
                    disabled={isProcessing}
                    className="h-2 w-full cursor-pointer accent-[var(--color-accent)]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="wm-opacity" className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                    Opacity: <span className="tabular-nums">{opacityPercent}%</span>
                  </label>
                  <input
                    id="wm-opacity"
                    type="range"
                    min={10}
                    max={100}
                    step={1}
                    value={opacityPercent}
                    onChange={(e) => {
                      setOpacityPercent(Number(e.target.value));
                      clearResult();
                    }}
                    disabled={isProcessing}
                    className="h-2 w-full cursor-pointer accent-[var(--color-accent)]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="wm-rotation" className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                    Rotation: <span className="tabular-nums">{rotationDeg}°</span>
                  </label>
                  <input
                    id="wm-rotation"
                    type="range"
                    min={-45}
                    max={45}
                    step={1}
                    value={rotationDeg}
                    onChange={(e) => {
                      setRotationDeg(Number(e.target.value));
                      clearResult();
                    }}
                    disabled={isProcessing}
                    className="h-2 w-full cursor-pointer accent-[var(--color-accent)]"
                  />
                </div>

                {position !== 'tile' && (
                  <div className="space-y-1">
                    <label htmlFor="wm-margin" className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                      Edge margin: <span className="tabular-nums">{marginPercent}%</span>
                    </label>
                    <input
                      id="wm-margin"
                      type="range"
                      min={1}
                      max={15}
                      step={1}
                      value={marginPercent}
                      onChange={(e) => {
                        setMarginPercent(Number(e.target.value));
                        clearResult();
                      }}
                      disabled={isProcessing}
                      className="h-2 w-full cursor-pointer accent-[var(--color-accent)]"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Live preview */}
            {previewImage && (
              <div
                className="space-y-[var(--space-2)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  <span className="truncate font-medium" style={{ color: 'var(--color-text)' }}>
                    Preview: {previewImage.name} ({previewImage.width} × {previewImage.height} px)
                  </span>
                  {files.length > 1 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Previous preview image"
                        onClick={() => setPreviewIndex((i) => Math.max(0, i - 1))}
                        disabled={previewIndex === 0}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-40"
                        style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                      >
                        <ChevronLeft size={14} aria-hidden="true" />
                      </button>
                      <span className="tabular-nums">
                        {previewIndex + 1} / {files.length}
                      </span>
                      <button
                        type="button"
                        aria-label="Next preview image"
                        onClick={() => setPreviewIndex((i) => Math.min(files.length - 1, i + 1))}
                        disabled={previewIndex >= files.length - 1}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-40"
                        style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                      >
                        <ChevronRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
                <div className="flex justify-center overflow-hidden rounded-[var(--radius-md)]" style={{ backgroundColor: 'var(--color-bg)' }}>
                  <canvas
                    ref={canvasRef}
                    className="block max-h-[60vh] max-w-full h-auto w-auto"
                    aria-label="Live watermark preview"
                  />
                </div>
              </div>
            )}

            {/* Output format */}
            <div
              className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                Output format
              </span>
              <div className="flex flex-wrap gap-[var(--space-2)]">
                {FORMAT_OPTIONS.map((fmt) => {
                  const active = outputFormat === fmt.id;
                  return (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => {
                        setOutputFormat(fmt.id);
                        clearResult();
                      }}
                      disabled={isProcessing}
                      aria-pressed={active}
                      className="inline-flex min-h-[38px] items-center rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium"
                      style={{
                        backgroundColor: active ? 'var(--color-accent)' : 'var(--color-bg)',
                        borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                        color: active ? '#ffffff' : 'var(--color-text)',
                      }}
                    >
                      {fmt.label}
                    </button>
                  );
                })}
              </div>
              {showQuality && (
                <div className="space-y-1">
                  <label htmlFor="wm-quality" className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                    Quality: <span className="tabular-nums">{quality}%</span>
                  </label>
                  <input
                    id="wm-quality"
                    type="range"
                    min={50}
                    max={100}
                    step={1}
                    value={quality}
                    onChange={(e) => {
                      setQuality(Number(e.target.value));
                      clearResult();
                    }}
                    disabled={isProcessing}
                    className="h-2 w-full max-w-xs cursor-pointer accent-[var(--color-accent)]"
                  />
                </div>
              )}
            </div>
          </div>
        ) : null
      }
      actions={
        files.length > 0 ? (
          <div className="flex flex-wrap items-center gap-[var(--space-3)]">
            <button
              type="button"
              onClick={() => void handleApply()}
              disabled={!canApply}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                fontSize: 'var(--text-sm)',
              }}
            >
              {isProcessing ? (
                <>
                  <Loader2 size={18} className="animate-spin shrink-0" aria-hidden="true" />
                  <span>Watermarking…</span>
                </>
              ) : (
                <span>
                  {files.length === 1
                    ? 'Apply watermark'
                    : `Apply watermark to ${files.length} images`}
                </span>
              )}
            </button>
            {mode === 'logo' && !logoImage && (
              <span className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
                Upload a logo image to continue.
              </span>
            )}
          </div>
        ) : null
      }
      result={
        <>
          <ProcessingStatus state={status} progress={progress} message={statusMessage} />
          {batchResult && status === 'success' && (
            <div className="mt-[var(--space-4)] space-y-[var(--space-3)]">
              {batchResult.zipBlob && (
                <div
                  className="flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:flex-row sm:items-center sm:justify-between"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <div className="text-[var(--text-sm)]">
                    <p className="font-medium" style={{ color: 'var(--color-text)' }}>
                      {batchResult.zipName}
                    </p>
                    <p className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                      {batchResult.items.length} watermarked images ·{' '}
                      {formatFileSize(batchResult.zipBlob.size)}
                    </p>
                  </div>
                  <DownloadButton
                    blob={batchResult.zipBlob}
                    filename={batchResult.zipName}
                    label="Download ZIP"
                    showSize={true}
                  />
                </div>
              )}

              <ul className="space-y-[var(--space-2)]">
                {batchResult.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-col gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                    }}
                  >
                    <div className="min-w-0 text-[var(--text-sm)]">
                      <p className="truncate font-medium" style={{ color: 'var(--color-text)' }}>
                        {item.name}
                      </p>
                      <p className="tabular-nums text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                        {item.width} × {item.height} px · {formatFileSize(item.blob.size)}
                      </p>
                    </div>
                    <DownloadButton
                      blob={item.blob}
                      filename={item.name}
                      label="Download"
                      variant={batchResult.zipBlob ? 'secondary' : 'primary'}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      }
    />
  );
}

export default ImageWatermarkTool;
