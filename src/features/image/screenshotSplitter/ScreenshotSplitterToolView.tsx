import { useEffect, useMemo, useRef, useState } from 'react';
import { FileArchive, FileText, Scissors, ShieldCheck } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { FileDropzone } from '../../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../../components/ProcessingStatus';
import { ToolLayout } from '../../../components/ToolLayout';
import { formatFileSize, getFriendlyErrorMessage } from '../../../lib';
import {
  MAX_SPLIT_PARTS,
  MIN_SPLIT_PARTS,
  MIN_TILE_SIZE_PX,
  computeSplitTiles,
  detectSplitDirection,
  exportSplitScreenshot,
  loadImageFromFile,
  suggestDefaultParts,
  suggestDefaultTileSizePx,
  type PdfOrientationMode,
  type SplitDirection,
  type SplitMode,
  type SplitOutputFormat,
  type TileImageFormat,
} from '../../../services/screenshotSplitterService';
import { ScreenshotSplitterPreview } from './ScreenshotSplitterPreview';

export interface ScreenshotSplitterToolViewProps {
  onBack: () => void;
}

interface LoadedImageState {
  file: File;
  image: HTMLImageElement;
  objectUrl: string;
  width: number;
  height: number;
}

export function ScreenshotSplitterToolView({ onBack }: ScreenshotSplitterToolViewProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [loaded, setLoaded] = useState<LoadedImageState | null>(null);
  const [direction, setDirection] = useState<SplitDirection>('vertical');
  const [splitMode, setSplitMode] = useState<SplitMode>('parts');
  const [parts, setParts] = useState(3);
  const [tileSizePx, setTileSizePx] = useState(1200);
  const [imageFormat, setImageFormat] = useState<TileImageFormat>('png');
  const [outputFormat, setOutputFormat] = useState<SplitOutputFormat>('zip');
  const [pdfOrientation, setPdfOrientation] = useState<PdfOrientationMode>('auto');
  const [pdfMarginMm, setPdfMarginMm] = useState(8);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');
  const [downloadTileCount, setDownloadTileCount] = useState(0);

  const activeUrlRef = useRef<string | null>(null);
  const selectionIdRef = useRef(0);

  useEffect(() => {
    return () => {
      if (activeUrlRef.current) {
        URL.revokeObjectURL(activeUrlRef.current);
        activeUrlRef.current = null;
      }
    };
  }, []);

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
    setDownloadTileCount(0);
  };

  const handleFilesChange = async (nextFiles: File[]) => {
    selectionIdRef.current += 1;
    const currentId = selectionIdRef.current;

    clearResult();
    const picked = nextFiles.slice(0, 1);
    setFiles(picked);

    if (activeUrlRef.current) {
      URL.revokeObjectURL(activeUrlRef.current);
      activeUrlRef.current = null;
    }

    if (picked.length === 0) {
      setLoaded(null);
      return;
    }

    try {
      const info = await loadImageFromFile(picked[0]);
      if (selectionIdRef.current !== currentId) {
        URL.revokeObjectURL(info.objectUrl);
        return;
      }
      activeUrlRef.current = info.objectUrl;
      const nextDirection = detectSplitDirection(info.width, info.height);
      setLoaded({
        file: picked[0],
        image: info.image,
        objectUrl: info.objectUrl,
        width: info.width,
        height: info.height,
      });
      setDirection(nextDirection);
      setParts(suggestDefaultParts(info.width, info.height, nextDirection));
      setTileSizePx(suggestDefaultTileSizePx(info.width, info.height, nextDirection));
    } catch (err) {
      if (selectionIdRef.current !== currentId) return;
      setLoaded(null);
      setStatus('error');
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleDirectionChange = (nextDir: SplitDirection) => {
    setDirection(nextDir);
    clearResult();
    if (loaded) {
      setParts(suggestDefaultParts(loaded.width, loaded.height, nextDir));
      setTileSizePx(suggestDefaultTileSizePx(loaded.width, loaded.height, nextDir));
    }
  };

  const splitCalc = useMemo(() => {
    if (!loaded) return { tiles: [], warning: null };
    return computeSplitTiles(loaded.width, loaded.height, {
      direction,
      mode: splitMode,
      parts,
      tileSizePx,
    });
  }, [loaded, direction, splitMode, parts, tileSizePx]);

  const primaryMaxPx = loaded ? Math.max(MIN_TILE_SIZE_PX, direction === 'vertical' ? loaded.height : loaded.width) : 5000;
  const isProcessing = status === 'processing';
  const canExport = Boolean(loaded && splitCalc.tiles.length > 0 && !isProcessing);

  const handleExport = async () => {
    if (!loaded || splitCalc.tiles.length === 0 || isProcessing) return;
    clearResult();
    setStatus('processing');
    setProgress(5);
    setStatusMessage(
      outputFormat === 'zip' ? 'Preparing tile images…' : 'Preparing multi-page A4 PDF…'
    );

    try {
      const result = await exportSplitScreenshot(
        loaded.image,
        loaded.file.name,
        splitCalc.tiles,
        {
          direction,
          mode: splitMode,
          parts,
          tileSizePx,
          imageFormat,
          outputFormat,
          pdfOrientation,
          pdfMarginMm,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );

      setDownloadBlob(result.blob);
      setDownloadName(result.name);
      setDownloadTileCount(result.tileCount);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    }
  };

  const handleReset = () => {
    selectionIdRef.current += 1;
    if (activeUrlRef.current) {
      URL.revokeObjectURL(activeUrlRef.current);
      activeUrlRef.current = null;
    }
    setFiles([]);
    setLoaded(null);
    clearResult();
  };

  const axisLabel = direction === 'vertical' ? 'height' : 'width';

  return (
    <ToolLayout
      title="Screenshot Splitter"
      description="Split a tall screenshot or wide image into equal tiles by number of parts or pixel height/width. Download as a ZIP of images or a multi-page A4 PDF."
      onBack={onBack}
      backLabel="Image Tools"
      onReset={loaded || downloadBlob ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <ShieldCheck
              size={16}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              Slicing, ZIP packaging, and A4 PDF assembly run strictly inside your browser using{' '}
              <strong>Canvas</strong>, <strong>JSZip</strong>, and <strong>pdf-lib</strong>. No
              screenshots leave your device.
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={(next) => void handleFilesChange(next)}
            accept="image/png,image/jpeg,image/webp,image/*"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={loaded ? 'Replace screenshot or image' : 'Choose a tall screenshot or wide image'}
            hint="PNG, JPG, or WebP · Sliced locally with Canvas and pdf-lib"
          />

          {loaded && (
            <ScreenshotSplitterPreview
              imageUrl={loaded.objectUrl}
              imageWidth={loaded.width}
              imageHeight={loaded.height}
              direction={direction}
              tiles={splitCalc.tiles}
              warning={splitCalc.warning}
            />
          )}
        </div>
      }
      settings={
        loaded ? (
          <div className="space-y-[var(--space-4)]">
            <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
              <div className="space-y-1.5">
                <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                  Split direction
                </span>
                <div
                  role="tablist"
                  aria-label="Split direction"
                  className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
                  style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                >
                  {(
                    [
                      { id: 'vertical', label: 'Vertical' },
                      { id: 'horizontal', label: 'Horizontal' },
                    ] as const
                  ).map((opt) => {
                    const active = direction === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        disabled={isProcessing}
                        onClick={() => handleDirectionChange(opt.id)}
                        className="min-h-[38px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium transition-colors sm:text-[var(--text-sm)]"
                        style={{
                          backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                          color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                          boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                        }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                  Split by
                </span>
                <div
                  role="tablist"
                  aria-label="Split method"
                  className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
                  style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                >
                  {(
                    [
                      { id: 'parts', label: 'Equal parts' },
                      { id: 'size', label: `Tile ${axisLabel}` },
                    ] as const
                  ).map((opt) => {
                    const active = splitMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        disabled={isProcessing}
                        onClick={() => {
                          setSplitMode(opt.id);
                          clearResult();
                        }}
                        className="min-h-[38px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium transition-colors sm:text-[var(--text-sm)]"
                        style={{
                          backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                          color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                          boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                        }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {splitMode === 'parts' ? (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="splitter-parts-input"
                    className="text-[var(--text-sm)] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    Number of parts
                  </label>
                  <input
                    id="splitter-parts-input"
                    type="number"
                    min={MIN_SPLIT_PARTS}
                    max={MAX_SPLIT_PARTS}
                    value={parts}
                    disabled={isProcessing}
                    onChange={(e) => {
                      const val = Number.parseInt(e.target.value, 10);
                      if (Number.isFinite(val)) {
                        setParts(Math.max(MIN_SPLIT_PARTS, Math.min(MAX_SPLIT_PARTS, val)));
                        clearResult();
                      }
                    }}
                    className="min-h-[36px] w-20 rounded-[var(--radius-sm)] border px-2 text-right text-[var(--text-sm)] tabular-nums"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                  />
                </div>
                <input
                  type="range"
                  aria-label="Number of parts slider"
                  min={MIN_SPLIT_PARTS}
                  max={20}
                  value={Math.min(20, parts)}
                  disabled={isProcessing}
                  onChange={(e) => {
                    setParts(Number(e.target.value));
                    clearResult();
                  }}
                  className="w-full accent-[var(--color-accent)]"
                />
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="splitter-size-input"
                    className="text-[var(--text-sm)] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    Tile {axisLabel} (pixels)
                  </label>
                  <input
                    id="splitter-size-input"
                    type="number"
                    min={MIN_TILE_SIZE_PX}
                    max={primaryMaxPx}
                    step={10}
                    value={tileSizePx}
                    disabled={isProcessing}
                    onChange={(e) => {
                      const val = Number.parseInt(e.target.value, 10);
                      if (Number.isFinite(val)) {
                        setTileSizePx(Math.max(MIN_TILE_SIZE_PX, Math.min(primaryMaxPx, val)));
                        clearResult();
                      }
                    }}
                    className="min-h-[36px] w-24 rounded-[var(--radius-sm)] border px-2 text-right text-[var(--text-sm)] tabular-nums"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                  />
                </div>
                <input
                  type="range"
                  aria-label={`Tile ${axisLabel} slider`}
                  min={Math.max(MIN_TILE_SIZE_PX, Math.ceil(primaryMaxPx / MAX_SPLIT_PARTS))}
                  max={primaryMaxPx}
                  step={10}
                  value={Math.min(primaryMaxPx, Math.max(MIN_TILE_SIZE_PX, tileSizePx))}
                  disabled={isProcessing}
                  onChange={(e) => {
                    setTileSizePx(Number(e.target.value));
                    clearResult();
                  }}
                  className="w-full accent-[var(--color-accent)]"
                />
                <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  Last tile holds any remaining pixels if the image {axisLabel} does not divide evenly.
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
              <div className="space-y-1.5">
                <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                  Download as
                </span>
                <div
                  role="tablist"
                  aria-label="Output format"
                  className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
                  style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                >
                  {(
                    [
                      { id: 'zip', label: 'ZIP images', Icon: FileArchive },
                      { id: 'pdf', label: 'A4 PDF', Icon: FileText },
                    ] as const
                  ).map(({ id, label, Icon }) => {
                    const active = outputFormat === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        disabled={isProcessing}
                        onClick={() => {
                          setOutputFormat(id);
                          clearResult();
                        }}
                        className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium transition-colors sm:text-[var(--text-sm)]"
                        style={{
                          backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                          color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                          boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                        }}
                      >
                        <Icon size={14} aria-hidden="true" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                  Tile image quality
                </span>
                <div
                  role="tablist"
                  aria-label="Tile image format"
                  className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
                  style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                >
                  {(
                    [
                      { id: 'png', label: 'PNG (crisp)' },
                      { id: 'jpeg', label: 'JPG (smaller)' },
                    ] as const
                  ).map((opt) => {
                    const active = imageFormat === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        disabled={isProcessing}
                        onClick={() => {
                          setImageFormat(opt.id);
                          clearResult();
                        }}
                        className="min-h-[38px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium transition-colors sm:text-[var(--text-sm)]"
                        style={{
                          backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                          color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                          boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                        }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {outputFormat === 'pdf' && (
              <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="splitter-pdf-orientation"
                    className="block text-[var(--text-sm)] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    A4 page orientation
                  </label>
                  <select
                    id="splitter-pdf-orientation"
                    value={pdfOrientation}
                    disabled={isProcessing}
                    onChange={(e) => {
                      setPdfOrientation(e.target.value as PdfOrientationMode);
                      clearResult();
                    }}
                    className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)]"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                  >
                    <option value="auto">Auto (match tile shape)</option>
                    <option value="portrait">Portrait (210 × 297 mm)</option>
                    <option value="landscape">Landscape (297 × 210 mm)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="splitter-pdf-margin"
                      className="text-[var(--text-sm)] font-medium"
                      style={{ color: 'var(--color-text)' }}
                    >
                      Page margin
                    </label>
                    <span className="text-[var(--text-xs)] tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                      {pdfMarginMm} mm
                    </span>
                  </div>
                  <input
                    id="splitter-pdf-margin"
                    type="range"
                    min={0}
                    max={25}
                    value={pdfMarginMm}
                    disabled={isProcessing}
                    onChange={(e) => {
                      setPdfMarginMm(Number(e.target.value));
                      clearResult();
                    }}
                    className="w-full accent-[var(--color-accent)]"
                  />
                </div>
              </div>
            )}
          </div>
        ) : undefined
      }
      actions={
        <button
          type="button"
          onClick={() => void handleExport()}
          disabled={!canExport}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <Scissors size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>
            {isProcessing
              ? 'Splitting…'
              : outputFormat === 'zip'
                ? `Split into ${splitCalc.tiles.length || 0} images (ZIP)`
                : `Split into ${splitCalc.tiles.length || 0}-page A4 PDF`}
          </span>
        </button>
      }
      result={
        status !== 'idle' || downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {downloadBlob && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-0.5">
                  <p className="tabular-nums" style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                    {downloadName} · {formatFileSize(downloadBlob.size)}
                  </p>
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {downloadTileCount} tiles exported locally in your browser.
                  </p>
                </div>
                <DownloadButton
                  blob={downloadBlob}
                  filename={downloadName}
                  label={outputFormat === 'zip' ? 'Download ZIP of images' : 'Download A4 PDF'}
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}
