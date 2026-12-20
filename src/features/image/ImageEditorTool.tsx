import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, FlipHorizontal2, FlipVertical2, RotateCcw, RotateCw } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { checkMegapixelLimit, formatFileSize, getFriendlyErrorMessage } from '../../lib';
import {
  applyImageEdits,
  decodeImageFile,
  type ImageCropRect,
  type ImageTransformResult,
} from '../../services/imageService';

type EditorTab = 'crop' | 'transform' | 'adjust';
type ExportFormat = 'image/jpeg' | 'image/png' | 'image/webp';
type AspectOption = { id: string; label: string; ratio: number | null };

const ASPECT_OPTIONS: AspectOption[] = [
  { id: 'free', label: 'Full', ratio: null },
  { id: '1:1', label: '1:1', ratio: 1 },
  { id: '4:3', label: '4:3', ratio: 4 / 3 },
  { id: '16:9', label: '16:9', ratio: 16 / 9 },
  { id: '3:4', label: '3:4', ratio: 3 / 4 },
];

const FULL_CROP: ImageCropRect = { x: 0, y: 0, width: 1, height: 1 };

export interface ImageEditorToolProps {
  onBack: () => void;
}

function defaultExportFormat(file: File): ExportFormat {
  const mime = file.type.toLowerCase();
  if (mime === 'image/png') return 'image/png';
  if (mime === 'image/webp') return 'image/webp';
  return 'image/jpeg';
}

function computeCenteredAspectCrop(
  orientedWidth: number,
  orientedHeight: number,
  targetRatio: number
): ImageCropRect {
  const currentRatio = orientedWidth / Math.max(1, orientedHeight);
  if (currentRatio > targetRatio) {
    const newWidth = targetRatio / currentRatio;
    return { x: (1 - newWidth) / 2, y: 0, width: newWidth, height: 1 };
  }
  const newHeight = currentRatio / targetRatio;
  return { x: 0, y: (1 - newHeight) / 2, width: 1, height: newHeight };
}

export function ImageEditorTool({ onBack }: ImageEditorToolProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [natWidth, setNatWidth] = useState<number>(0);
  const [natHeight, setNatHeight] = useState<number>(0);

  const [tab, setTab] = useState<EditorTab>('crop');
  const [rotation, setRotation] = useState(0);
  const [flipX, setFlipX] = useState(false);
  const [flipY, setFlipY] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [grayscale, setGrayscale] = useState(false);
  const [crop, setCrop] = useState<ImageCropRect>(FULL_CROP);
  const [aspectId, setAspectId] = useState('free');
  const [format, setFormat] = useState<ExportFormat>('image/jpeg');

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

  const swapSides = rotation % 180 !== 0;
  const orientedW = swapSides ? natHeight : natWidth;
  const orientedH = swapSides ? natWidth : natHeight;

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResult(null);
  };

  const resetEdits = () => {
    setRotation(0);
    setFlipX(false);
    setFlipY(false);
    setBrightness(100);
    setContrast(100);
    setGrayscale(false);
    setCrop(FULL_CROP);
    setAspectId('free');
    clearResult();
  };

  const handleFilesChange = (nextFiles: File[]) => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    resetEdits();
    setNatWidth(0);
    setNatHeight(0);

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setPreviewUrl(null);
      return;
    }

    const current = selected[0];
    setFormat(defaultExportFormat(current));
    const url = URL.createObjectURL(current);
    setPreviewUrl(url);

    void decodeImageFile(current)
      .then(({ img, cleanup }) => {
        setNatWidth(img.naturalWidth);
        setNatHeight(img.naturalHeight);
        cleanup();
      })
      .catch((err) => {
        setStatus('error');
        setStatusMessage(getFriendlyErrorMessage(err));
      });
  };

  const applyRotation = (delta: number) => {
    clearResult();
    const nextRot = ((rotation + delta) % 360 + 360) % 360;
    setRotation(nextRot);
    // Re-apply aspect crop cleanly when orientation swaps
    const nextSwap = nextRot % 180 !== 0;
    const nw = nextSwap ? natHeight : natWidth;
    const nh = nextSwap ? natWidth : natHeight;
    const aspect = ASPECT_OPTIONS.find((a) => a.id === aspectId);
    if (aspect?.ratio && nw > 0 && nh > 0) {
      setCrop(computeCenteredAspectCrop(nw, nh, aspect.ratio));
    } else {
      setCrop(FULL_CROP);
    }
  };

  const selectAspect = (option: AspectOption) => {
    clearResult();
    setAspectId(option.id);
    if (!option.ratio || orientedW === 0 || orientedH === 0) {
      setCrop(FULL_CROP);
      return;
    }
    setCrop(computeCenteredAspectCrop(orientedW, orientedH, option.ratio));
  };

  const updateCropWidth = (widthPct: number) => {
    clearResult();
    const w = Math.max(0.15, Math.min(1, widthPct / 100));
    const x = Math.min(crop.x, 1 - w);
    setCrop({ ...crop, x, width: w });
  };

  const updateCropHeight = (heightPct: number) => {
    clearResult();
    const h = Math.max(0.15, Math.min(1, heightPct / 100));
    const y = Math.min(crop.y, 1 - h);
    setCrop({ ...crop, y, height: h });
  };

  const updateCropX = (xPct: number) => {
    clearResult();
    const maxX = Math.max(0, 1 - crop.width);
    setCrop({ ...crop, x: Math.max(0, Math.min(maxX, xPct / 100)) });
  };

  const updateCropY = (yPct: number) => {
    clearResult();
    const maxY = Math.max(0, 1 - crop.height);
    setCrop({ ...crop, y: Math.max(0, Math.min(maxY, yPct / 100)) });
  };

  const handleSave = async () => {
    if (!file || status === 'processing') return;

    clearResult();
    setStatus('processing');
    setProgress(25);
    setStatusMessage('Applying edits…');

    try {
      const output = await applyImageEdits(file, {
        rotation,
        flipX,
        flipY,
        brightness,
        contrast,
        grayscale,
        crop,
        format,
        quality: 0.92,
      });
      setResult(output);
      setProgress(100);
      setStatus('success');
      setStatusMessage(`Saved ${output.width}×${output.height}`);
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleResetAll = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFiles([]);
    setPreviewUrl(null);
    setNatWidth(0);
    setNatHeight(0);
    resetEdits();
  };

  const isProcessing = status === 'processing';
  const mpWarning = natWidth > 0 && natHeight > 0 ? checkMegapixelLimit(natWidth, natHeight) : null;
  const filterCss = `brightness(${brightness}%) contrast(${contrast}%)${
    grayscale ? ' grayscale(100%)' : ''
  }`;
  const outCropW = Math.max(1, Math.round(crop.width * orientedW));
  const outCropH = Math.max(1, Math.round(crop.height * orientedH));
  const hasAnyCrop = crop.x > 0.001 || crop.y > 0.001 || crop.width < 0.999 || crop.height < 0.999;

  return (
    <ToolLayout
      title="Image Editor"
      description="Crop, rotate, flip, and adjust brightness, contrast, or grayscale with live preview."
      onBack={onBack}
      backLabel="Image Tools"
      onReset={file || result ? handleResetAll : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="image/*"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? 'Replace image' : 'Choose an image'}
            hint="Tap to browse or drag and drop an image"
          />

          {file && previewUrl && orientedW > 0 && orientedH > 0 && (
            <div className="space-y-[var(--space-2)]">
              <div
                className="flex items-center justify-center overflow-hidden rounded-[var(--radius-lg)] border p-[var(--space-3)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div
                  className="relative w-full max-w-md overflow-hidden rounded-[var(--radius-sm)]"
                  style={{
                    aspectRatio: `${orientedW} / ${orientedH}`,
                    backgroundColor: 'var(--color-bg)',
                  }}
                >
                  <img
                    src={previewUrl}
                    alt="Live edited preview"
                    className="absolute left-1/2 top-1/2 max-h-none max-w-none transition-transform duration-150 ease-out"
                    style={{
                      width: swapSides ? `${(orientedH / orientedW) * 100}%` : '100%',
                      height: swapSides ? `${(orientedW / orientedH) * 100}%` : '100%',
                      transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${
                        flipX ? -1 : 1
                      }, ${flipY ? -1 : 1})`,
                      filter: filterCss,
                    }}
                    referrerPolicy="no-referrer"
                  />

                  {hasAnyCrop && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute border-2 border-white"
                      style={{
                        left: `${crop.x * 100}%`,
                        top: `${crop.y * 100}%`,
                        width: `${crop.width * 100}%`,
                        height: `${crop.height * 100}%`,
                        boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.45)',
                      }}
                    />
                  )}
                </div>
              </div>

              <div
                className="flex items-center justify-between px-1 tabular-nums"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
              >
                <span>
                  Output: {outCropW}×{outCropH} px
                  {rotation !== 0 && ` · ${rotation}°`}
                  {grayscale && ' · Grayscale'}
                </span>
                <button
                  type="button"
                  onClick={resetEdits}
                  disabled={isProcessing}
                  className="font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                  style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
                >
                  Reset edits
                </button>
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
        file && orientedW > 0 ? (
          <div className="space-y-[var(--space-4)]">
            <div
              role="tablist"
              aria-label="Editor tools"
              className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
              style={{ backgroundColor: 'var(--color-bg)' }}
            >
              {([
                { id: 'crop', label: 'Crop' },
                { id: 'transform', label: 'Transform' },
                { id: 'adjust', label: 'Adjust' },
              ] as const).map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(item.id)}
                    className="min-h-[40px] rounded-[var(--radius-sm)] px-2 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                      color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                      boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {tab === 'crop' && (
              <div className="space-y-[var(--space-4)]">
                <div className="grid grid-cols-5 gap-1">
                  {ASPECT_OPTIONS.map((option) => {
                    const active = aspectId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={active}
                        disabled={isProcessing}
                        onClick={() => selectAspect(option)}
                        className="min-h-[40px] rounded-[var(--radius-sm)] border px-1 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                        style={{
                          backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                          borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                          color: active ? 'var(--color-accent)' : 'var(--color-text)',
                          outlineColor: 'var(--color-accent)',
                        }}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[var(--text-xs)]">
                      <label htmlFor="crop-w" style={{ color: 'var(--color-text)' }}>
                        Width
                      </label>
                      <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                        {Math.round(crop.width * 100)}%
                      </span>
                    </div>
                    <input
                      id="crop-w"
                      type="range"
                      min={15}
                      max={100}
                      value={Math.round(crop.width * 100)}
                      disabled={isProcessing}
                      onChange={(e) => {
                        setAspectId('free');
                        updateCropWidth(Number(e.target.value));
                      }}
                      className="w-full accent-[var(--color-accent)]"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[var(--text-xs)]">
                      <label htmlFor="crop-h" style={{ color: 'var(--color-text)' }}>
                        Height
                      </label>
                      <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                        {Math.round(crop.height * 100)}%
                      </span>
                    </div>
                    <input
                      id="crop-h"
                      type="range"
                      min={15}
                      max={100}
                      value={Math.round(crop.height * 100)}
                      disabled={isProcessing}
                      onChange={(e) => {
                        setAspectId('free');
                        updateCropHeight(Number(e.target.value));
                      }}
                      className="w-full accent-[var(--color-accent)]"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[var(--text-xs)]">
                      <label htmlFor="crop-x" style={{ color: 'var(--color-text)' }}>
                        Horizontal offset
                      </label>
                      <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                        {Math.round(crop.x * 100)}%
                      </span>
                    </div>
                    <input
                      id="crop-x"
                      type="range"
                      min={0}
                      max={Math.max(0, Math.round((1 - crop.width) * 100))}
                      value={Math.round(crop.x * 100)}
                      disabled={isProcessing || crop.width >= 0.999}
                      onChange={(e) => updateCropX(Number(e.target.value))}
                      className="w-full accent-[var(--color-accent)] disabled:opacity-40"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[var(--text-xs)]">
                      <label htmlFor="crop-y" style={{ color: 'var(--color-text)' }}>
                        Vertical offset
                      </label>
                      <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                        {Math.round(crop.y * 100)}%
                      </span>
                    </div>
                    <input
                      id="crop-y"
                      type="range"
                      min={0}
                      max={Math.max(0, Math.round((1 - crop.height) * 100))}
                      value={Math.round(crop.y * 100)}
                      disabled={isProcessing || crop.height >= 0.999}
                      onChange={(e) => updateCropY(Number(e.target.value))}
                      className="w-full accent-[var(--color-accent)] disabled:opacity-40"
                    />
                  </div>
                </div>
              </div>
            )}

            {tab === 'transform' && (
              <div className="grid grid-cols-2 gap-[var(--space-2)] sm:grid-cols-4">
                <button
                  type="button"
                  onClick={() => applyRotation(-90)}
                  disabled={isProcessing}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Left</span>
                </button>
                <button
                  type="button"
                  onClick={() => applyRotation(90)}
                  disabled={isProcessing}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <RotateCw size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Right</span>
                </button>
                <button
                  type="button"
                  aria-pressed={flipX}
                  onClick={() => {
                    clearResult();
                    setFlipX((v) => !v);
                  }}
                  disabled={isProcessing}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                  style={{
                    backgroundColor: flipX ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                    borderColor: flipX ? 'var(--color-accent)' : 'var(--color-border)',
                    color: flipX ? 'var(--color-accent)' : 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <FlipHorizontal2 size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Flip H</span>
                </button>
                <button
                  type="button"
                  aria-pressed={flipY}
                  onClick={() => {
                    clearResult();
                    setFlipY((v) => !v);
                  }}
                  disabled={isProcessing}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                  style={{
                    backgroundColor: flipY ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                    borderColor: flipY ? 'var(--color-accent)' : 'var(--color-border)',
                    color: flipY ? 'var(--color-accent)' : 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <FlipVertical2 size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Flip V</span>
                </button>
              </div>
            )}

            {tab === 'adjust' && (
              <div className="space-y-[var(--space-4)]">
                <div className="space-y-1">
                  <div className="flex justify-between text-[var(--text-sm)]">
                    <label
                      htmlFor="edit-brightness"
                      className="font-medium"
                      style={{ color: 'var(--color-text)' }}
                    >
                      Brightness
                    </label>
                    <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                      {brightness}%
                    </span>
                  </div>
                  <input
                    id="edit-brightness"
                    type="range"
                    min={50}
                    max={150}
                    value={brightness}
                    disabled={isProcessing}
                    onChange={(e) => {
                      clearResult();
                      setBrightness(Number(e.target.value));
                    }}
                    className="w-full accent-[var(--color-accent)]"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[var(--text-sm)]">
                    <label
                      htmlFor="edit-contrast"
                      className="font-medium"
                      style={{ color: 'var(--color-text)' }}
                    >
                      Contrast
                    </label>
                    <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                      {contrast}%
                    </span>
                  </div>
                  <input
                    id="edit-contrast"
                    type="range"
                    min={50}
                    max={150}
                    value={contrast}
                    disabled={isProcessing}
                    onChange={(e) => {
                      clearResult();
                      setContrast(Number(e.target.value));
                    }}
                    className="w-full accent-[var(--color-accent)]"
                  />
                </div>

                <button
                  type="button"
                  aria-pressed={grayscale}
                  disabled={isProcessing}
                  onClick={() => {
                    clearResult();
                    setGrayscale((v) => !v);
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
                  style={{
                    backgroundColor: grayscale ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                    borderColor: grayscale ? 'var(--color-accent)' : 'var(--color-border)',
                    color: grayscale ? 'var(--color-accent)' : 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {grayscale ? 'Grayscale: On' : 'Grayscale: Off'}
                </button>
              </div>
            )}

            <div
              className="space-y-[var(--space-2)] border-t pt-[var(--space-4)]"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <span
                className="block font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                Export format
              </span>
              <div
                role="group"
                aria-label="Export format"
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
        file && orientedW > 0 ? (
          <button
            type="button"
            onClick={handleSave}
            disabled={isProcessing}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing ? 'Saving…' : 'Save image'}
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
                  {result.name} · {result.width}×{result.height} · {formatFileSize(result.newSize)}
                </p>
                <DownloadButton blob={result.blob} filename={result.name} label="Download image" />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default ImageEditorTool;
