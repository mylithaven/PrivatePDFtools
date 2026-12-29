import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { checkMegapixelLimit, getFriendlyErrorMessage } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import {
  parseTargetSizeBytes,
  type TargetSizeMode,
  type TargetUnit,
} from '../../../lib/targetSize';
import { decodeImageFile } from '../../../services/imageService';
import {
  applyWatermarkBatch,
  renderWatermarkedCanvas,
  type WatermarkBatchResult,
  type WatermarkMode,
  type WatermarkOutputFormat,
  type WatermarkPosition,
  type WatermarkSettings,
} from '../../../services/watermarkImageService';
import { computeWatermarkPreviewDimensions } from './constants';

export interface PreviewImageState {
  img: HTMLImageElement;
  width: number;
  height: number;
  name: string;
}

export function useImageWatermarkState() {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [previewImage, setPreviewImage] = useState<PreviewImageState | null>(null);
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
  const [sizeMode, setSizeMode] = useState<TargetSizeMode>('quality');
  const [quality, setQuality] = useState(90);
  const [targetValue, setTargetValue] = useState('200');
  const [targetUnit, setTargetUnit] = useState<TargetUnit>('kb');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [batchResult, setBatchResult] = useState<WatermarkBatchResult | null>(null);

  const previewCleanupRef = useRef<(() => void) | null>(null);
  const logoCleanupRef = useRef<(() => void) | null>(null);
  const logoUrlRef = useRef<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  const isProcessing = status === 'processing';
  const activePreviewFile = files[previewIndex] ?? files[0] ?? null;
  const isLossyExplicit = outputFormat === 'image/jpeg' || outputFormat === 'image/webp';
  const targetSizeBytes =
    isLossyExplicit && sizeMode === 'target'
      ? parseTargetSizeBytes(targetValue, targetUnit)
      : undefined;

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
      targetSizeBytes,
    }),
    [
      mode,
      text,
      color,
      logoImage,
      position,
      sizePercent,
      opacityPercent,
      marginPercent,
      rotationDeg,
      outputFormat,
      quality,
      targetSizeBytes,
    ]
  );

  const previewDimensions = useMemo(() => {
    if (!previewImage) return null;
    return computeWatermarkPreviewDimensions(previewImage.width, previewImage.height);
  }, [previewImage]);

  const mpWarning = useMemo(() => {
    if (!previewImage) return null;
    return checkMegapixelLimit(previewImage.width, previewImage.height, previewImage.name);
  }, [previewImage]);

  const canApply =
    files.length > 0 &&
    !isProcessing &&
    (mode === 'text' ? text.trim().length > 0 : logoImage !== null) &&
    (!isLossyExplicit || sizeMode !== 'target' || targetSizeBytes !== undefined);

  // Clean up object URLs and active tasks on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      cancelDownloadsRef.current?.();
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
        setPreviewError(getFriendlyErrorMessage(err, locale));
        setPreviewLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activePreviewFile, locale]);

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

  const clearResult = useCallback(() => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setBatchResult(null);
  }, []);

  const handleFilesChange = (nextFiles: File[]) => {
    abortRef.current?.abort();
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
        setLogoError(getFriendlyErrorMessage(err, locale));
      });
  };

  const handleApply = async () => {
    if (!canApply) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResult();
    setStatus('processing');
    setProgress(5);
    setStatusMessage(t('imageWatermark.preparingBatch'));

    try {
      const output = await applyWatermarkBatch(
        files,
        settings,
        (pct, msg) => {
          if (!controller.signal.aborted) {
            setProgress(pct);
            setStatusMessage(msg);
          }
        },
        { signal: controller.signal }
      );
      if (controller.signal.aborted) {
        clearResult();
        return;
      }
      setBatchResult(output);
      setProgress(100);
      setStatusMessage(
        output.items.length === 1
          ? t('imageWatermark.doneSingle').replace('{name}', output.items[0].name)
          : t('imageWatermark.statusZipReady').replace('{count}', String(output.items.length))
      );
      setStatus('success');
    } catch (err) {
      if (controller.signal.aborted || (err instanceof Error && err.name === 'AbortError')) {
        clearResult();
        return;
      }
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  };

  const handleDownloadAllSeparately = () => {
    if (!batchResult || batchResult.items.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(
      batchResult.items.map((item) => ({ blob: item.blob, name: item.name })),
      180
    );
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleReset = () => {
    abortRef.current?.abort();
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

  return {
    files,
    previewIndex,
    previewImage,
    previewLoading,
    previewError,
    mpWarning,
    mode,
    text,
    color,
    logoFiles,
    logoImage,
    logoPreviewUrl,
    logoError,
    position,
    sizePercent,
    opacityPercent,
    marginPercent,
    rotationDeg,
    outputFormat,
    sizeMode,
    quality,
    targetValue,
    targetUnit,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    batchResult,
    isProcessing,
    canApply,
    isTargetMode: isLossyExplicit && sizeMode === 'target',
    canvasRef,
    handleFilesChange,
    handleLogoChange,
    handleModeChange: (v: WatermarkMode) => { setMode(v); clearResult(); },
    updateText: (v: string) => { setText(v); clearResult(); },
    updateColor: (v: string) => { setColor(v); clearResult(); },
    updatePosition: (v: WatermarkPosition) => { setPosition(v); clearResult(); },
    selectTilePosition: () => {
      setPosition('tile');
      if (rotationDeg === 0) setRotationDeg(-25);
      clearResult();
    },
    updateSizePercent: (v: number) => { setSizePercent(v); clearResult(); },
    updateOpacityPercent: (v: number) => { setOpacityPercent(v); clearResult(); },
    updateRotationDeg: (v: number) => { setRotationDeg(v); clearResult(); },
    updateMarginPercent: (v: number) => { setMarginPercent(v); clearResult(); },
    updateOutputFormat: (v: WatermarkOutputFormat) => { setOutputFormat(v); clearResult(); },
    updateSizeMode: (v: TargetSizeMode) => { setSizeMode(v); clearResult(); },
    updateQuality: (v: number) => { setQuality(v); clearResult(); },
    updateTargetValue: (v: string) => { setTargetValue(v); clearResult(); },
    updateTargetUnit: (v: TargetUnit) => { setTargetUnit(v); clearResult(); },
    handlePrevPreview: () => setPreviewIndex((i) => Math.max(0, i - 1)),
    handleNextPreview: () => setPreviewIndex((i) => Math.min(files.length - 1, i + 1)),
    handleApply,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
