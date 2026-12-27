import { useEffect, useMemo, useRef, useState } from 'react';
import { FileArchive, FileText, Scissors, ShieldCheck } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { FileDropzone } from '../../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../../components/ProcessingStatus';
import { ToolLayout } from '../../../components/ToolLayout';
import { useI18n } from '../../../i18n';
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
  const { t, locale } = useI18n();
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
      setStatusMessage(getFriendlyErrorMessage(err, locale));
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
      outputFormat === 'zip'
        ? t('screenshotSplitter.preparingZip')
        : t('screenshotSplitter.preparingPdf')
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
      setStatusMessage(getFriendlyErrorMessage(err, locale));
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

  const axisLabel =
    direction === 'vertical'
      ? t('screenshotSplitter.axisHeight')
      : t('screenshotSplitter.axisWidth');

  const localizedWarning = useMemo(() => {
    if (!splitCalc.warning || !loaded) return null;
    if (splitMode === 'parts') {
      return t('screenshotSplitter.warningMaxParts').replace('{max}', String(MAX_SPLIT_PARTS));
    }
    const primaryDim = direction === 'vertical' ? loaded.height : loaded.width;
    const effectiveSize = Math.max(MIN_TILE_SIZE_PX, Math.ceil(primaryDim / MAX_SPLIT_PARTS));
    return t('screenshotSplitter.warningAdjusted')
      .replace('{axis}', axisLabel)
      .replace('{size}', String(effectiveSize))
      .replace('{max}', String(MAX_SPLIT_PARTS));
  }, [axisLabel, direction, loaded, splitCalc.warning, splitMode, t]);

  return (
    <ToolLayout
      title={t('screenshotSplitter.title')}
      description={t('screenshotSplitter.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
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
              {t('screenshotSplitter.privacyBeforeStrong')}{' '}
              <strong>Canvas</strong>, <strong>JSZip</strong>{' '}
              {t('screenshotSplitter.privacyAnd')} <strong>pdf-lib</strong>.{' '}
              {t('screenshotSplitter.privacyAfterStrong')}
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={(next) => void handleFilesChange(next)}
            accept="image/png,image/jpeg,image/webp,image/*"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={
              loaded
                ? t('screenshotSplitter.dropzone.replace')
                : t('screenshotSplitter.dropzone.choose')
            }
            hint={t('screenshotSplitter.dropzone.hint')}
          />

          {loaded && (
            <ScreenshotSplitterPreview
              imageUrl={loaded.objectUrl}
              imageWidth={loaded.width}
              imageHeight={loaded.height}
              direction={direction}
              tiles={splitCalc.tiles}
              warning={localizedWarning}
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
                  {t('screenshotSplitter.directionLabel')}
                </span>
                <div
                  role="tablist"
                  aria-label={t('screenshotSplitter.directionAria')}
                  className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
                  style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                >
                  {(
                    [
                      { id: 'vertical', label: t('screenshotSplitter.dir.vertical') },
                      { id: 'horizontal', label: t('screenshotSplitter.dir.horizontal') },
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
                  {t('screenshotSplitter.methodLabel')}
                </span>
                <div
                  role="tablist"
                  aria-label={t('screenshotSplitter.methodAria')}
                  className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
                  style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                >
                  {(
                    [
                      { id: 'parts', label: t('screenshotSplitter.method.parts') },
                      {
                        id: 'size',
                        label: t('screenshotSplitter.method.tileSize').replace('{axis}', axisLabel),
                      },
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
                    {t('screenshotSplitter.partsCountLabel')}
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
                  aria-label={t('screenshotSplitter.partsSliderAria')}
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
                    {t('screenshotSplitter.tileSizeLabel').replace('{axis}', axisLabel)}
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
                  aria-label={t('screenshotSplitter.tileSizeSliderAria').replace('{axis}', axisLabel)}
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
                  {t('screenshotSplitter.remainderHint').replace('{axis}', axisLabel)}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
              <div className="space-y-1.5">
                <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                  {t('screenshotSplitter.downloadAsLabel')}
                </span>
                <div
                  role="tablist"
                  aria-label={t('screenshotSplitter.outputFormatAria')}
                  className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
                  style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                >
                  {(
                    [
                      { id: 'zip', label: t('screenshotSplitter.output.zip'), Icon: FileArchive },
                      { id: 'pdf', label: t('screenshotSplitter.output.pdf'), Icon: FileText },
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
                  {t('screenshotSplitter.tileQualityLabel')}
                </span>
                <div
                  role="tablist"
                  aria-label={t('screenshotSplitter.tileFormatAria')}
                  className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
                  style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                >
                  {(
                    [
                      { id: 'png', label: t('screenshotSplitter.tileFormat.png') },
                      { id: 'jpeg', label: t('screenshotSplitter.tileFormat.jpg') },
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
                    {t('screenshotSplitter.pdfOrientationLabel')}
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
                    <option value="auto">{t('screenshotSplitter.orientation.auto')}</option>
                    <option value="portrait">{t('screenshotSplitter.orientation.portrait')}</option>
                    <option value="landscape">{t('screenshotSplitter.orientation.landscape')}</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="splitter-pdf-margin"
                      className="text-[var(--text-sm)] font-medium"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {t('screenshotSplitter.pdfMarginLabel')}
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
              ? t('screenshotSplitter.actionBusy')
              : outputFormat === 'zip'
                ? t('screenshotSplitter.actionZip').replace(
                    '{count}',
                    String(splitCalc.tiles.length || 0)
                  )
                : t('screenshotSplitter.actionPdf').replace(
                    '{count}',
                    String(splitCalc.tiles.length || 0)
                  )}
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
                    {t('screenshotSplitter.exportedSummary').replace(
                      '{count}',
                      String(downloadTileCount)
                    )}
                  </p>
                </div>
                <DownloadButton
                  blob={downloadBlob}
                  filename={downloadName}
                  label={
                    outputFormat === 'zip'
                      ? t('screenshotSplitter.downloadZip')
                      : t('screenshotSplitter.downloadPdf')
                  }
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}
