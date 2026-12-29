import { useEffect, useMemo, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import {
  MAX_SPLIT_PARTS,
  MIN_TILE_SIZE_PX,
  computeSplitTiles,
  detectSplitDirection,
  exportSplitScreenshot,
  loadImageFromFile,
  suggestDefaultParts,
  suggestDefaultTileSizePx,
  type PdfOrientationMode,
  type ScreenshotSplitResult,
  type SplitDirection,
  type SplitMode,
  type SplitOutputFormat,
  type TileImageFormat,
} from '../../../services/screenshotSplitterService';

export interface LoadedImageState {
  file: File;
  image: HTMLImageElement;
  objectUrl: string;
  width: number;
  height: number;
}

export function useScreenshotSplitterState() {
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
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [exportResult, setExportResult] = useState<ScreenshotSplitResult | null>(null);

  const activeUrlRef = useRef<string | null>(null);
  const selectionIdRef = useRef(0);
  const exportAbortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      exportAbortRef.current?.abort();
      cancelDownloadsRef.current?.();
      if (activeUrlRef.current) {
        URL.revokeObjectURL(activeUrlRef.current);
        activeUrlRef.current = null;
      }
    };
  }, []);

  const clearResult = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setExportResult(null);
  };

  const handleFilesChange = async (nextFiles: File[]) => {
    exportAbortRef.current?.abort();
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

  const primaryMaxPx = loaded
    ? Math.max(MIN_TILE_SIZE_PX, direction === 'vertical' ? loaded.height : loaded.width)
    : 5000;
  const isProcessing = status === 'processing';
  const canExport = Boolean(loaded && splitCalc.tiles.length > 0 && !isProcessing);

  const handleExport = async () => {
    if (!loaded || splitCalc.tiles.length === 0 || isProcessing) return;

    exportAbortRef.current?.abort();
    const controller = new AbortController();
    exportAbortRef.current = controller;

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
          if (!controller.signal.aborted) {
            setProgress(pct);
            setStatusMessage(msg);
          }
        },
        controller.signal
      );

      if (controller.signal.aborted) return;
      setExportResult(result);
      setStatus('success');
    } catch (err) {
      if (controller.signal.aborted || (err instanceof Error && err.name === 'AbortError')) {
        clearResult();
        return;
      }
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleCancel = () => {
    exportAbortRef.current?.abort();
    clearResult();
  };

  const handleDownloadAllSeparately = () => {
    const tiles = exportResult?.tiles ?? [];
    if (tiles.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(
      tiles.map((tile) => ({ blob: tile.blob, name: tile.name })),
      180
    );
  };

  const handleReset = () => {
    exportAbortRef.current?.abort();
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

  return {
    files,
    loaded,
    direction,
    splitMode,
    setSplitMode,
    parts,
    setParts,
    tileSizePx,
    setTileSizePx,
    imageFormat,
    setImageFormat,
    outputFormat,
    setOutputFormat,
    pdfOrientation,
    setPdfOrientation,
    pdfMarginMm,
    setPdfMarginMm,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    exportResult,
    splitCalc,
    primaryMaxPx,
    isProcessing,
    canExport,
    axisLabel,
    localizedWarning,
    clearResult,
    handleFilesChange,
    handleDirectionChange,
    handleExport,
    handleCancel,
    handleDownloadAllSeparately,
    handleReset,
  };
}
