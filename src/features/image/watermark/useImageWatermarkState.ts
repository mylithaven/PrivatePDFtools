import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { checkMegapixelLimit, getFriendlyErrorMessage } from '../../../lib';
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
    (mode === 'text' ? text.trim().length > 0 : logoImage !== null);

  const showQuality = outputFormat === 'image/jpeg' || outputFormat === 'image/webp';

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
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setBatchResult(null);
  }, []);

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
        setLogoError(getFriendlyErrorMessage(err, locale));
      });
  };

  const handleModeChange = (nextMode: WatermarkMode) => {
    setMode(nextMode);
    clearResult();
  };

  const updateText = (value: string) => {
    setText(value);
    clearResult();
  };

  const updateColor = (value: string) => {
    setColor(value);
    clearResult();
  };

  const updatePosition = (nextPosition: WatermarkPosition) => {
    setPosition(nextPosition);
    clearResult();
  };

  const selectTilePosition = () => {
    setPosition('tile');
    if (rotationDeg === 0) setRotationDeg(-25);
    clearResult();
  };

  const updateSizePercent = (value: number) => {
    setSizePercent(value);
    clearResult();
  };

  const updateOpacityPercent = (value: number) => {
    setOpacityPercent(value);
    clearResult();
  };

  const updateRotationDeg = (value: number) => {
    setRotationDeg(value);
    clearResult();
  };

  const updateMarginPercent = (value: number) => {
    setMarginPercent(value);
    clearResult();
  };

  const updateOutputFormat = (nextFormat: WatermarkOutputFormat) => {
    setOutputFormat(nextFormat);
    clearResult();
  };

  const updateQuality = (value: number) => {
    setQuality(value);
    clearResult();
  };

  const handlePrevPreview = () => {
    setPreviewIndex((i) => Math.max(0, i - 1));
  };

  const handleNextPreview = () => {
    setPreviewIndex((i) => Math.min(files.length - 1, i + 1));
  };

  const handleApply = async () => {
    if (!canApply) return;
    clearResult();
    setStatus('processing');
    setProgress(5);
    setStatusMessage(t('imageWatermark.preparingBatch'));

    try {
      const output = await applyWatermarkBatch(files, settings, (pct, msg) => {
        setProgress(pct);
        setStatusMessage(msg);
      });
      setBatchResult(output);
      setProgress(100);
      setStatusMessage(
        output.items.length === 1
          ? t('imageWatermark.doneSingle').replace('{name}', output.items[0].name)
          : t('imageWatermark.doneMultiple').replace('{count}', String(output.items.length))
      );
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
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
    quality,
    showQuality,
    status,
    progress,
    statusMessage,
    batchResult,
    isProcessing,
    canApply,
    canvasRef,
    handleFilesChange,
    handleLogoChange,
    handleModeChange,
    updateText,
    updateColor,
    updatePosition,
    selectTilePosition,
    updateSizePercent,
    updateOpacityPercent,
    updateRotationDeg,
    updateMarginPercent,
    updateOutputFormat,
    updateQuality,
    handlePrevPreview,
    handleNextPreview,
    handleApply,
    handleReset,
  };
}
