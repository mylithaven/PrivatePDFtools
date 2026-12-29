import { useEffect, useRef, useState } from 'react';
import { type ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { checkMegapixelLimit, getFriendlyErrorMessage } from '../../../lib';
import {
  ASPECT_OPTIONS,
  type AspectOption,
  buildImageFilterCss,
  clampCropHeight,
  clampCropWidth,
  clampCropX,
  clampCropY,
  computeCenteredAspectCrop,
  defaultExportFormat,
  type EditorTab,
  type ExportFormat,
  FULL_CROP,
  getOrientedDimensions,
  getOutputCropDimensions,
  hasCustomCrop,
  isLossyExportFormat,
  normalizeRotation,
  resolveEditorTargetSizeBytes,
} from '../../../lib/imageEditor';
import type { TargetSizeMode, TargetUnit } from '../../../lib/targetSize';
import {
  applyImageEdits,
  decodeImageFile,
  type ImageCropRect,
  type ImageTransformResult,
} from '../../../services/imageService';

export function useImageEditorState() {
  const { t, locale } = useI18n();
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
  const [sizeMode, setSizeMode] = useState<TargetSizeMode>('quality');
  const [quality, setQuality] = useState<number>(92);
  const [targetValue, setTargetValue] = useState<string>('200');
  const [targetUnit, setTargetUnit] = useState<TargetUnit>('kb');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<ImageTransformResult | null>(null);

  const previewRef = useRef<string | null>(null);
  previewRef.current = previewUrl;
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    };
  }, []);

  const file = files[0] ?? null;
  const { swapSides, orientedW, orientedH } = getOrientedDimensions(natWidth, natHeight, rotation);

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
    abortRef.current?.abort();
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
        setStatusMessage(getFriendlyErrorMessage(err, locale));
      });
  };

  const applyRotation = (delta: number) => {
    clearResult();
    const nextRot = normalizeRotation(rotation, delta);
    setRotation(nextRot);
    // Re-apply aspect crop cleanly when orientation swaps
    const { orientedW: nw, orientedH: nh } = getOrientedDimensions(natWidth, natHeight, nextRot);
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
    setAspectId('free');
    setCrop((prev) => clampCropWidth(prev, widthPct));
  };

  const updateCropHeight = (heightPct: number) => {
    clearResult();
    setAspectId('free');
    setCrop((prev) => clampCropHeight(prev, heightPct));
  };

  const updateCropX = (xPct: number) => {
    clearResult();
    setCrop((prev) => clampCropX(prev, xPct));
  };

  const updateCropY = (yPct: number) => {
    clearResult();
    setCrop((prev) => clampCropY(prev, yPct));
  };

  const toggleFlipX = () => {
    clearResult();
    setFlipX((v) => !v);
  };

  const toggleFlipY = () => {
    clearResult();
    setFlipY((v) => !v);
  };

  const updateBrightness = (value: number) => {
    clearResult();
    setBrightness(value);
  };

  const updateContrast = (value: number) => {
    clearResult();
    setContrast(value);
  };

  const toggleGrayscale = () => {
    clearResult();
    setGrayscale((v) => !v);
  };

  const updateFormat = (nextFormat: ExportFormat) => {
    setFormat(nextFormat);
    clearResult();
  };

  const updateSizeMode = (nextMode: TargetSizeMode) => {
    setSizeMode(nextMode);
    clearResult();
  };

  const updateQuality = (nextQuality: number) => {
    setQuality(nextQuality);
    clearResult();
  };

  const updateTargetValue = (nextValue: string) => {
    setTargetValue(nextValue);
    clearResult();
  };

  const updateTargetUnit = (nextUnit: TargetUnit) => {
    setTargetUnit(nextUnit);
    clearResult();
  };

  const isLossyFormat = isLossyExportFormat(format);
  const targetSizeBytes = resolveEditorTargetSizeBytes(
    format,
    sizeMode,
    targetValue,
    targetUnit
  );
  const isProcessing = status === 'processing';
  const canSave =
    Boolean(file) &&
    orientedW > 0 &&
    !isProcessing &&
    (!isLossyFormat || sizeMode !== 'target' || targetSizeBytes !== undefined);

  const handleSave = async () => {
    if (!file || !canSave) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResult();
    setStatus('processing');
    setProgress(25);
    setStatusMessage(t('imageEditor.statusApplying'));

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
        quality: quality / 100,
        targetSizeBytes,
        signal: controller.signal,
      });
      if (controller.signal.aborted) {
        clearResult();
        return;
      }
      setResult(output);
      setProgress(100);
      setStatus('success');
      setStatusMessage(
        t('imageEditor.statusSaved')
          .replace('{width}', String(output.width))
          .replace('{height}', String(output.height))
      );
    } catch (err) {
      if (controller.signal.aborted) {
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

  const handleResetAll = () => {
    abortRef.current?.abort();
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFiles([]);
    setPreviewUrl(null);
    setNatWidth(0);
    setNatHeight(0);
    resetEdits();
  };

  const mpWarning = natWidth > 0 && natHeight > 0 ? checkMegapixelLimit(natWidth, natHeight) : null;
  const filterCss = buildImageFilterCss(brightness, contrast, grayscale);
  const { width: outCropW, height: outCropH } = getOutputCropDimensions(crop, orientedW, orientedH);
  const hasAnyCrop = hasCustomCrop(crop);

  return {
    files,
    file,
    previewUrl,
    orientedW,
    orientedH,
    swapSides,
    tab,
    setTab,
    rotation,
    flipX,
    flipY,
    brightness,
    contrast,
    grayscale,
    crop,
    aspectId,
    format,
    sizeMode,
    quality,
    targetValue,
    targetUnit,
    isLossyFormat,
    canSave,
    status,
    progress,
    statusMessage,
    result,
    isProcessing,
    mpWarning,
    filterCss,
    outCropW,
    outCropH,
    hasAnyCrop,
    handleFilesChange,
    resetEdits,
    applyRotation,
    selectAspect,
    updateCropWidth,
    updateCropHeight,
    updateCropX,
    updateCropY,
    toggleFlipX,
    toggleFlipY,
    updateBrightness,
    updateContrast,
    toggleGrayscale,
    updateFormat,
    updateSizeMode,
    updateQuality,
    updateTargetValue,
    updateTargetUnit,
    handleSave,
    handleResetAll,
  };
}
