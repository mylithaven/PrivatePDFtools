import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { checkMegapixelLimit, getFriendlyErrorMessage } from '../../../lib';
import { downloadBlob } from '../../../lib/download';
import {
  exportBlurredImage,
  inferBlurOutputFormat,
  type BlurEffectMode,
  type BlurImageResult,
  type BlurOutputFormat,
  type BlurRegion,
} from '../../../services/blurImageService';
import { decodeImageFile } from '../../../services/imageService';
import { MAX_HISTORY_ENTRIES } from './constants';
import { computePreviewDimensions, moveBlurRegion } from './regionGeometry';
import type { LoadedImageState } from './types';

export function useImageBlurState() {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [loadedImage, setLoadedImage] = useState<LoadedImageState | null>(null);
  const [loadingImage, setLoadingImage] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [mode, setMode] = useState<BlurEffectMode>('blur');
  const [strength, setStrength] = useState(18);
  const [regions, setRegions] = useState<BlurRegion[]>([]);
  const [history, setHistory] = useState<BlurRegion[][]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [outputFormat, setOutputFormat] = useState<BlurOutputFormat>('image/png');
  const [quality, setQuality] = useState(92);
  const [outputFilename, setOutputFilename] = useState('');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<BlurImageResult | null>(null);

  const cleanupImageRef = useRef<(() => void) | null>(null);

  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  const selectedRegion = useMemo(
    () => regions.find((r) => r.id === selectedId) ?? null,
    [regions, selectedId]
  );

  const previewDimensions = useMemo(() => {
    if (!loadedImage) return null;
    return computePreviewDimensions(loadedImage.width, loadedImage.height);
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

  const clearResult = useCallback(() => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResult(null);
  }, []);

  const pushHistory = useCallback((prevRegions: BlurRegion[]) => {
    setHistory((prev) => [...prev.slice(-(MAX_HISTORY_ENTRIES - 1)), prevRegions]);
  }, []);

  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setRegions(previous);
    if (selectedId && !previous.some((r) => r.id === selectedId)) {
      setSelectedId(null);
    }
    clearResult();
  }, [history, selectedId, clearResult]);

  const handleDeleteSelected = useCallback(() => {
    if (!selectedId) return;
    pushHistory(regions);
    setRegions((prev) => prev.filter((r) => r.id !== selectedId));
    setSelectedId(null);
    clearResult();
  }, [selectedId, regions, pushHistory, clearResult]);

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
  }, [loadedImage, history.length, selectedId, handleUndo, handleDeleteSelected]);

  const handleFilesChange = (nextFiles: File[]) => {
    cleanupImageRef.current?.();
    cleanupImageRef.current = null;

    clearResult();
    setLoadedImage(null);
    setLoadError(null);
    setRegions([]);
    setHistory([]);
    setSelectedId(null);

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
        setLoadError(getFriendlyErrorMessage(err, locale));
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

  const handleClearAll = () => {
    if (regions.length === 0) return;
    pushHistory(regions);
    setRegions([]);
    setSelectedId(null);
    clearResult();
  };

  const beginRegionMove = (region: BlurRegion) => {
    setSelectedId(region.id);
    setMode(region.mode);
    setStrength(region.strength);
  };

  const addRegion = (newRegion: BlurRegion) => {
    pushHistory(regions);
    setRegions((prev) => [...prev, newRegion]);
    setSelectedId(newRegion.id);
    clearResult();
  };

  const moveRegionPreview = (
    boxId: string,
    originX: number,
    originY: number,
    dx: number,
    dy: number
  ) => {
    setRegions((prev) =>
      prev.map((r) => (r.id === boxId ? moveBlurRegion(r, originX, originY, dx, dy) : r))
    );
  };

  const commitRegionMove = (snapshot: BlurRegion[]) => {
    pushHistory(snapshot);
    clearResult();
  };

  const updateOutputFormat = (nextFormat: BlurOutputFormat) => {
    setOutputFormat(nextFormat);
    clearResult();
  };

  const updateOutputFilename = (nextName: string) => {
    setOutputFilename(nextName);
    clearResult();
  };

  const updateQuality = (nextQuality: number) => {
    setQuality(nextQuality);
    clearResult();
  };

  const handleExport = async (autoDownload: boolean) => {
    if (!file || !loadedImage || isProcessing) return;
    clearResult();
    setStatus('processing');
    setProgress(30);
    setStatusMessage(t('imageBlur.statusRendering'));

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
          ? t('imageBlur.statusAppliedOne')
          : t('imageBlur.statusAppliedMany').replace('{count}', String(regions.length))
      );
      setStatus('success');
      if (autoDownload) {
        downloadBlob(output.blob, output.name);
      }
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  return {
    files,
    file,
    loadedImage,
    loadingImage,
    loadError,
    mpWarning,
    previewDimensions,
    mode,
    strength,
    regions,
    history,
    selectedId,
    selectedRegion,
    hasWeakEffect,
    outputFormat,
    quality,
    outputFilename,
    status,
    progress,
    statusMessage,
    result,
    isProcessing,
    setSelectedId,
    handleFilesChange,
    handleReset,
    handleModeSelect,
    handleStrengthChange,
    handleUndo,
    handleDeleteSelected,
    handleClearAll,
    beginRegionMove,
    addRegion,
    moveRegionPreview,
    commitRegionMove,
    updateOutputFormat,
    updateOutputFilename,
    updateQuality,
    handleExport,
  };
}
