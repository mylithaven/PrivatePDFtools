import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Droplet,
  Grid,
  Loader2,
  Square,
  Trash2,
  Undo2,
} from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { checkMegapixelLimit, formatFileSize, getFriendlyErrorMessage } from '../../lib';
import {
  exportBlurredImage,
  inferBlurOutputFormat,
  renderBlurredCanvas,
  type BlurEffectMode,
  type BlurImageResult,
  type BlurOutputFormat,
  type BlurRegion,
} from '../../services/blurImageService';
import { decodeImageFile } from '../../services/imageService';

export interface ImageBlurToolProps {
  onBack: () => void;
}

const MODE_OPTIONS: Array<{
  id: BlurEffectMode;
  label: string;
  description: string;
  icon: typeof Droplet;
}> = [
  {
    id: 'blur',
    label: 'Blur',
    description: 'Soft Gaussian blur',
    icon: Droplet,
  },
  {
    id: 'pixelate',
    label: 'Pixelate',
    description: 'Mosaic blocks',
    icon: Grid,
  },
  {
    id: 'black',
    label: 'Solid black',
    description: 'Best for sensitive info',
    icon: Square,
  },
];

const FORMAT_OPTIONS: Array<{ id: BlurOutputFormat; label: string }> = [
  { id: 'image/png', label: 'PNG' },
  { id: 'image/jpeg', label: 'JPG' },
  { id: 'image/webp', label: 'WebP' },
];

const MIN_BOX_FRAC = 0.01;
const MAX_PREVIEW_DIM = 1100;

interface DraftBox {
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
}

interface MoveState {
  boxId: string;
  startClientX: number;
  startClientY: number;
  originX: number;
  originY: number;
  snapshot: BlurRegion[];
  moved: boolean;
}

function createRegionId(): string {
  return `blur-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  try {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
  } finally {
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

export function ImageBlurTool({ onBack }: ImageBlurToolProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [loadedImage, setLoadedImage] = useState<{
    img: HTMLImageElement;
    width: number;
    height: number;
  } | null>(null);
  const [loadingImage, setLoadingImage] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [mode, setMode] = useState<BlurEffectMode>('blur');
  const [strength, setStrength] = useState(18);
  const [regions, setRegions] = useState<BlurRegion[]>([]);
  const [history, setHistory] = useState<BlurRegion[][]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftBox, setDraftBox] = useState<DraftBox | null>(null);

  const [outputFormat, setOutputFormat] = useState<BlurOutputFormat>('image/png');
  const [quality, setQuality] = useState(92);
  const [outputFilename, setOutputFilename] = useState('');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<BlurImageResult | null>(null);

  const cleanupImageRef = useRef<(() => void) | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const drawPointerIdRef = useRef<number | null>(null);
  const moveRef = useRef<MoveState | null>(null);

  const file = files[0] ?? null;
  const isProcessing = status === 'processing';
  const selectedRegion = useMemo(
    () => regions.find((r) => r.id === selectedId) ?? null,
    [regions, selectedId]
  );

  const previewDimensions = useMemo(() => {
    if (!loadedImage) return null;
    const { width, height } = loadedImage;
    const maxSide = Math.max(width, height);
    if (maxSide <= MAX_PREVIEW_DIM) return { width, height };
    const scale = MAX_PREVIEW_DIM / maxSide;
    return {
      width: Math.max(1, Math.round(width * scale)),
      height: Math.max(1, Math.round(height * scale)),
    };
  }, [loadedImage]);

  const mpWarning = useMemo(() => {
    if (!loadedImage) return null;
    return checkMegapixelLimit(loadedImage.width, loadedImage.height);
  }, [loadedImage]);

  const hasWeakEffect = useMemo(
    () => regions.some((r) => r.mode === 'blur' || r.mode === 'pixelate'),
    [regions]
  );

  // Clean up object URL on unmount
  useEffect(() => {
    return () => {
      cleanupImageRef.current?.();
      cleanupImageRef.current = null;
    };
  }, []);

  // Redraw live preview canvas whenever image or regions change
  useEffect(() => {
    if (!loadedImage || !previewDimensions || !canvasRef.current) return;
    let cancelled = false;
    const rafId = window.requestAnimationFrame(() => {
      if (cancelled || !canvasRef.current) return;
      try {
        renderBlurredCanvas(
          canvasRef.current,
          loadedImage.img,
          regions,
          previewDimensions.width,
          previewDimensions.height,
          { flattenWhite: outputFormat === 'image/jpeg' }
        );
      } catch {
        // Keep previous canvas frame if browser throws on oversized canvas
      }
    });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [loadedImage, previewDimensions, regions, outputFormat]);

  // Allow deleting selected box with Backspace/Delete and Undo with Ctrl/Cmd+Z
  useEffect(() => {
    if (!loadedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        if (history.length > 0) {
          e.preventDefault();
          handleUndo();
        }
        return;
      }

      if (selectedId && (e.key === 'Delete' || e.key === 'Backspace')) {
        e.preventDefault();
        handleDeleteSelected();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResult(null);
  };

  const pushHistory = (prevRegions: BlurRegion[]) => {
    setHistory((prev) => [...prev.slice(-29), prevRegions]);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    cleanupImageRef.current?.();
    cleanupImageRef.current = null;

    clearResult();
    setLoadedImage(null);
    setLoadError(null);
    setRegions([]);
    setHistory([]);
    setSelectedId(null);
    setDraftBox(null);

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setOutputFilename('');
      setLoadingImage(false);
      return;
    }

    const target = selected[0];
    setOutputFormat(inferBlurOutputFormat(target));
    const base = target.name.replace(/\.[^.]+$/, '').trim() || 'image';
    setOutputFilename(`${base}-blurred`);
    setLoadingImage(true);

    void decodeImageFile(target)
      .then(({ img, cleanup }) => {
        cleanupImageRef.current = cleanup;
        setLoadedImage({
          img,
          width: img.naturalWidth,
          height: img.naturalHeight,
        });
        setLoadingImage(false);
      })
      .catch((err) => {
        setLoadError(getFriendlyErrorMessage(err));
        setLoadingImage(false);
      });
  };

  const handleReset = () => {
    cleanupImageRef.current?.();
    cleanupImageRef.current = null;
    setFiles([]);
    setLoadedImage(null);
    setLoadingImage(false);
    setLoadError(null);
    setRegions([]);
    setHistory([]);
    setSelectedId(null);
    setDraftBox(null);
    setOutputFilename('');
    clearResult();
  };

  const handleModeSelect = (nextMode: BlurEffectMode) => {
    setMode(nextMode);
    if (selectedId) {
      pushHistory(regions);
      setRegions((prev) =>
        prev.map((r) => (r.id === selectedId ? { ...r, mode: nextMode } : r))
      );
      clearResult();
    }
  };

  const handleStrengthChange = (nextStrength: number) => {
    setStrength(nextStrength);
    if (selectedId && selectedRegion && selectedRegion.mode !== 'black') {
      setRegions((prev) =>
        prev.map((r) => (r.id === selectedId ? { ...r, strength: nextStrength } : r))
      );
      clearResult();
    }
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setRegions(previous);
    if (selectedId && !previous.some((r) => r.id === selectedId)) {
      setSelectedId(null);
    }
    clearResult();
  };

  const handleDeleteSelected = () => {
    if (!selectedId) return;
    pushHistory(regions);
    setRegions((prev) => prev.filter((r) => r.id !== selectedId));
    setSelectedId(null);
    clearResult();
  };

  const handleClearAll = () => {
    if (regions.length === 0) return;
    pushHistory(regions);
    setRegions([]);
    setSelectedId(null);
    clearResult();
  };

  const getStageFrac = (e: ReactPointerEvent<HTMLElement>): { x: number; y: number } => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return { x: 0, y: 0 };
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
    };
  };

  const handleStagePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (isProcessing || !loadedImage) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    const { x, y } = getStageFrac(e);
    setSelectedId(null);
    drawPointerIdRef.current = e.pointerId;
    setDraftBox({ startX: x, startY: y, currentX: x, currentY: y });
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleStagePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (moveRef.current) {
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;
      const dx = (e.clientX - moveRef.current.startClientX) / rect.width;
      const dy = (e.clientY - moveRef.current.startClientY) / rect.height;
      const targetId = moveRef.current.boxId;
      if (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002) {
        moveRef.current.moved = true;
      }
      setRegions((prev) =>
        prev.map((r) => {
          if (r.id !== targetId) return r;
          const nextX = Math.max(0, Math.min(1 - r.width, moveRef.current!.originX + dx));
          const nextY = Math.max(0, Math.min(1 - r.height, moveRef.current!.originY + dy));
          return { ...r, x: nextX, y: nextY };
        })
      );
      return;
    }

    if (drawPointerIdRef.current !== e.pointerId || !draftBox) return;
    const { x, y } = getStageFrac(e);
    setDraftBox((prev) => (prev ? { ...prev, currentX: x, currentY: y } : null));
  };

  const handleStagePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (moveRef.current) {
      if (moveRef.current.moved) {
        pushHistory(moveRef.current.snapshot);
        clearResult();
      }
      moveRef.current = null;
      return;
    }

    if (drawPointerIdRef.current !== e.pointerId) return;
    drawPointerIdRef.current = null;

    if (!draftBox) return;
    const x = Math.min(draftBox.startX, draftBox.currentX);
    const y = Math.min(draftBox.startY, draftBox.currentY);
    const width = Math.abs(draftBox.currentX - draftBox.startX);
    const height = Math.abs(draftBox.currentY - draftBox.startY);
    setDraftBox(null);

    if (width < MIN_BOX_FRAC || height < MIN_BOX_FRAC) return;

    const newRegion: BlurRegion = {
      id: createRegionId(),
      x,
      y,
      width,
      height,
      mode,
      strength,
    };
    pushHistory(regions);
    setRegions((prev) => [...prev, newRegion]);
    setSelectedId(newRegion.id);
    clearResult();
  };

  const handleBoxPointerDown = (
    e: ReactPointerEvent<HTMLDivElement>,
    region: BlurRegion
  ) => {
    if (isProcessing) return;
    e.stopPropagation();
    e.preventDefault();
    setSelectedId(region.id);
    setMode(region.mode);
    setStrength(region.strength);
    moveRef.current = {
      boxId: region.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: region.x,
      originY: region.y,
      snapshot: regions,
      moved: false,
    };
    stageRef.current?.setPointerCapture?.(e.pointerId);
  };

  const handleExport = async (autoDownload: boolean) => {
    if (!file || !loadedImage || isProcessing) return;
    clearResult();
    setStatus('processing');
    setProgress(30);
    setStatusMessage('Rendering full-resolution image locally…');

    try {
      const output = await exportBlurredImage(file, loadedImage.img, regions, {
        format: outputFormat,
        quality: quality / 100,
        outputFilename,
      });
      setResult(output);
      setProgress(100);
      setStatusMessage(
        regions.length === 1
          ? 'Applied 1 region and prepared image for download'
          : `Applied ${regions.length} regions and prepared image for download`
      );
      setStatus('success');
      if (autoDownload) {
        triggerBlobDownload(output.blob, output.name);
      }
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const draftRectStyle = draftBox
    ? {
        left: `${Math.min(draftBox.startX, draftBox.currentX) * 100}%`,
        top: `${Math.min(draftBox.startY, draftBox.currentY) * 100}%`,
        width: `${Math.abs(draftBox.currentX - draftBox.startX) * 100}%`,
        height: `${Math.abs(draftBox.currentY - draftBox.startY) * 100}%`,
      }
    : null;

  const activeStrengthMode = selectedRegion ? selectedRegion.mode : mode;
  const showStrengthSlider = activeStrengthMode !== 'black';

  return (
    <ToolLayout
      title="Blur & Redact Image"
      description="Draw rectangles on a photo or screenshot to blur, pixelate, or cover areas with solid black directly in your browser."
      onBack={onBack}
      backLabel="Image Tools"
      onReset={file || result ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp"
            multiple={false}
            disabled={isProcessing}
            label="Choose an image"
            hint="Supports JPG, PNG, WebP, and BMP. Stays completely on your device."
            showFileList={true}
          />

          {loadingImage && (
            <div
              className="flex items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <Loader2 size={16} className="animate-spin shrink-0" aria-hidden="true" />
              <span>Loading image preview…</span>
            </div>
          )}

          {loadError && (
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
              <span>{loadError}</span>
            </div>
          )}

          {mpWarning && (
            <div
              role="status"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-text)',
              }}
            >
              <AlertTriangle
                size={16}
                className="mt-0.5 shrink-0"
                style={{ color: 'var(--color-warning)' }}
                aria-hidden="true"
              />
              <span>{mpWarning.message}</span>
            </div>
          )}
        </div>
      }
      settings={
        loadedImage ? (
          <div className="space-y-[var(--space-5)]">
            {/* Security warning */}
            <div
              role="note"
              className="flex items-start gap-[var(--space-3)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)] leading-relaxed"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-text)',
              }}
            >
              <AlertTriangle
                size={18}
                className="mt-0.5 shrink-0"
                style={{ color: 'var(--color-warning)' }}
                aria-hidden="true"
              />
              <p>
                <strong>Security note:</strong> Blur and pixelation are weaker than a solid black
                block for sensitive information—text or faces may sometimes be guessed or
                partially recovered. Use <strong>Solid black</strong> for passwords, IDs, account
                numbers, or confidential details.
              </p>
            </div>

            {/* Mode + strength controls */}
            <div
              className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-[var(--space-3)]">
                <div className="flex flex-wrap items-center gap-[var(--space-2)]">
                  {MODE_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = (selectedRegion ? selectedRegion.mode : mode) === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleModeSelect(opt.id)}
                        disabled={isProcessing}
                        className="inline-flex min-h-[42px] items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-sm)] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                        style={{
                          backgroundColor: active ? 'var(--color-accent)' : 'var(--color-bg)',
                          borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                          color: active ? '#ffffff' : 'var(--color-text)',
                          outlineColor: 'var(--color-accent)',
                        }}
                        aria-pressed={active}
                        title={opt.description}
                      >
                        <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-[var(--space-2)]">
                  <button
                    type="button"
                    onClick={handleUndo}
                    disabled={isProcessing || history.length === 0}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                  >
                    <Undo2 size={15} aria-hidden="true" />
                    <span>Undo</span>
                  </button>

                  {selectedId && (
                    <button
                      type="button"
                      onClick={handleDeleteSelected}
                      disabled={isProcessing}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-opacity disabled:opacity-40"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-error)',
                        color: 'var(--color-error)',
                      }}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                      <span>Remove box</span>
                    </button>
                  )}

                  {regions.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClearAll}
                      disabled={isProcessing}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-opacity disabled:opacity-40"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      <span>Clear all</span>
                    </button>
                  )}
                </div>
              </div>

              {showStrengthSlider && (
                <div className="flex flex-col gap-1.5 pt-1 sm:flex-row sm:items-center sm:gap-[var(--space-4)]">
                  <label
                    htmlFor="blur-strength"
                    className="shrink-0 text-[var(--text-sm)] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {activeStrengthMode === 'pixelate' ? 'Block size' : 'Blur strength'}:{' '}
                    <span className="tabular-nums">
                      {selectedRegion ? selectedRegion.strength : strength}
                    </span>
                  </label>
                  <input
                    id="blur-strength"
                    type="range"
                    min={4}
                    max={40}
                    step={1}
                    value={selectedRegion ? selectedRegion.strength : strength}
                    onChange={(e) => handleStrengthChange(Number(e.target.value))}
                    disabled={isProcessing}
                    className="h-2 w-full max-w-xs cursor-pointer accent-[var(--color-accent)]"
                  />
                </div>
              )}

              <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                Drag on the image to draw a rectangle. Tap or drag any existing box to select or
                reposition it.
                {regions.length > 0 && (
                  <>
                    {' '}
                    <strong style={{ color: 'var(--color-text)' }}>
                      {regions.length} {regions.length === 1 ? 'area' : 'areas'} marked
                    </strong>
                    {hasWeakEffect && ' (consider Solid black for sensitive text).'}
                  </>
                )}
              </p>
            </div>

            {/* Interactive canvas stage */}
            <div
              className="overflow-hidden rounded-[var(--radius-lg)] border p-[var(--space-2)] sm:p-[var(--space-3)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex justify-center">
                <div
                  ref={stageRef}
                  onPointerDown={handleStagePointerDown}
                  onPointerMove={handleStagePointerMove}
                  onPointerUp={handleStagePointerUp}
                  onPointerCancel={handleStagePointerUp}
                  className="relative inline-block max-w-full cursor-crosshair select-none overflow-hidden rounded-[var(--radius-md)]"
                  style={{
                    touchAction: 'none',
                    maxHeight: '70vh',
                  }}
                >
                  <canvas
                    ref={canvasRef}
                    className="block max-h-[70vh] max-w-full h-auto w-auto"
                    aria-label="Image canvas. Drag to draw blur, pixelate, or solid black rectangles."
                  />

                  {/* Selection / move overlay (visual guides only — never exported) */}
                  {regions.map((region) => {
                    const isSelected = region.id === selectedId;
                    return (
                      <div
                        key={region.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${
                          region.mode === 'black'
                            ? 'Solid black'
                            : region.mode === 'pixelate'
                              ? 'Pixelated'
                              : 'Blurred'
                        } region. Drag to move.`}
                        onPointerDown={(e) => handleBoxPointerDown(e, region)}
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedId(region.id);
                          }
                        }}
                        className="absolute cursor-move"
                        style={{
                          left: `${region.x * 100}%`,
                          top: `${region.y * 100}%`,
                          width: `${region.width * 100}%`,
                          height: `${region.height * 100}%`,
                          boxShadow: isSelected
                            ? '0 0 0 2px var(--color-accent), inset 0 0 0 1px rgba(255,255,255,0.85)'
                            : 'inset 0 0 0 1px rgba(255,255,255,0.35)',
                        }}
                      />
                    );
                  })}

                  {draftRectStyle && (
                    <div
                      className="pointer-events-none absolute border-2 border-dashed"
                      style={{
                        ...draftRectStyle,
                        borderColor: mode === 'black' ? '#ffffff' : 'var(--color-accent)',
                        backgroundColor:
                          mode === 'black'
                            ? 'rgba(0, 0, 0, 0.55)'
                            : 'rgba(37, 99, 235, 0.16)',
                      }}
                    />
                  )}
                </div>
              </div>

              <div
                className="mt-[var(--space-2)] flex flex-wrap items-center justify-between gap-2 text-[var(--text-xs)]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <span className="tabular-nums">
                  Original size: {loadedImage.width} × {loadedImage.height} px
                </span>
                <span>Export runs at full original resolution and strips EXIF metadata.</span>
              </div>
            </div>

            {/* Output settings */}
            <div
              className="grid gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:grid-cols-2"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="space-y-1.5">
                <span
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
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
                        className="inline-flex min-h-[38px] items-center rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--color-accent)' : 'var(--color-bg)',
                          borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                          color: active ? '#ffffff' : 'var(--color-text)',
                        }}
                        aria-pressed={active}
                      >
                        {fmt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="blur-output-filename"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  Output filename
                </label>
                <input
                  id="blur-output-filename"
                  type="text"
                  value={outputFilename}
                  onChange={(e) => {
                    setOutputFilename(e.target.value);
                    clearResult();
                  }}
                  disabled={isProcessing}
                  placeholder="image-blurred"
                  className="min-h-[40px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                />
              </div>

              {outputFormat !== 'image/png' && (
                <div className="space-y-1.5 sm:col-span-2">
                  <label
                    htmlFor="blur-quality"
                    className="block text-[var(--text-sm)] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    Quality: <span className="tabular-nums">{quality}%</span>
                  </label>
                  <input
                    id="blur-quality"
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
        loadedImage ? (
          <div className="flex flex-wrap items-center gap-[var(--space-3)]">
            <button
              type="button"
              onClick={() => void handleExport(true)}
              disabled={isProcessing || regions.length === 0}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium text-white transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {isProcessing ? (
                <>
                  <Loader2 size={18} className="animate-spin shrink-0" aria-hidden="true" />
                  <span>Processing…</span>
                </>
              ) : (
                <span>Apply &amp; download</span>
              )}
            </button>

            {regions.length === 0 && (
              <span className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
                Draw at least one rectangle on the image to enable download.
              </span>
            )}
          </div>
        ) : null
      }
      result={
        <>
          <ProcessingStatus state={status} progress={progress} message={statusMessage} />
          {result && status === 'success' && (
            <div
              className="mt-[var(--space-4)] flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:flex-row sm:items-center sm:justify-between"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="space-y-0.5 text-[var(--text-sm)]">
                <p className="font-medium" style={{ color: 'var(--color-text)' }}>
                  {result.name}
                </p>
                <p className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {result.width} × {result.height} px · {formatFileSize(result.blob.size)} ·{' '}
                  {result.regionCount} {result.regionCount === 1 ? 'region' : 'regions'} applied
                </p>
              </div>
              <DownloadButton
                blob={result.blob}
                filename={result.name}
                label="Download again"
                showSize={true}
              />
            </div>
          )}
        </>
      }
    />
  );
}

export default ImageBlurTool;
