import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { decodeImageFile } from '../../../services/imageService';
import {
  clampCustomPhotoDimensionMm,
  computePassportSheetLayout,
  generatePassportPhotoSheet,
  resolvePassportPhotoSizeMm,
  type PassportCopyCount,
  type PassportCropState,
  type PassportOutputFormat,
  type PassportSheetId,
  type PassportSheetOptions,
  type PassportSheetResult,
  type PassportSizePresetId,
} from '../../../services/passportPhotoSheetService';

const DEFAULT_CROP: PassportCropState = {
  zoom: 1,
  offsetX: 0,
  offsetY: 0.25, // Slightly biased toward the top so heads/eyes start framed nicely
};

export function usePassportSheetState() {
  const { t, locale } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [loadedFile, setLoadedFile] = useState<File | null>(null);
  const [sourceImg, setSourceImg] = useState<HTMLImageElement | null>(null);
  const [loadingImage, setLoadingImage] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [presetId, setPresetId] = useState<PassportSizePresetId>('35x45mm');
  const [customWidthMm, setCustomWidthMm] = useState<number>(35);
  const [customHeightMm, setCustomHeightMm] = useState<number>(45);
  const [sheetId, setSheetId] = useState<PassportSheetId>('4x6in');
  const [copies, setCopies] = useState<PassportCopyCount>(8);
  const [cutGuides, setCutGuides] = useState<boolean>(true);
  const [format, setFormat] = useState<PassportOutputFormat>('pdf');
  const [crop, setCrop] = useState<PassportCropState>(DEFAULT_CROP);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [result, setResult] = useState<PassportSheetResult | null>(null);

  const cleanupRef = useRef<(() => void) | null>(null);
  const loadSeqRef = useRef(0);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
    };
  }, []);

  const clearResult = useCallback(() => {
    setResult(null);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  }, []);

  const handleFilesChange = useCallback(
    async (incoming: File[]) => {
      loadSeqRef.current += 1;
      const currentSeq = loadSeqRef.current;

      setFiles(incoming);
      setLoadError(null);
      clearResult();

      cleanupRef.current?.();
      cleanupRef.current = null;
      setLoadedFile(null);
      setSourceImg(null);

      const file = incoming[0];
      if (!file) {
        setLoadingImage(false);
        return;
      }

      setLoadingImage(true);
      try {
        const decoded = await decodeImageFile(file);
        if (loadSeqRef.current !== currentSeq) {
          decoded.cleanup();
          return;
        }
        cleanupRef.current = decoded.cleanup;
        setLoadedFile(file);
        setSourceImg(decoded.img);
        setCrop(DEFAULT_CROP);
      } catch (err) {
        if (loadSeqRef.current !== currentSeq) return;
        setLoadError(getFriendlyErrorMessage(err, locale));
        setFiles([]);
      } finally {
        if (loadSeqRef.current === currentSeq) {
          setLoadingImage(false);
        }
      }
    },
    [clearResult, locale]
  );

  const photoSizeMm = useMemo(
    () => resolvePassportPhotoSizeMm(presetId, customWidthMm, customHeightMm),
    [customHeightMm, customWidthMm, presetId]
  );

  const layoutPreview = useMemo(
    () => computePassportSheetLayout(sheetId, photoSizeMm.widthMm, photoSizeMm.heightMm, copies),
    [copies, photoSizeMm.heightMm, photoSizeMm.widthMm, sheetId]
  );

  const options: PassportSheetOptions = useMemo(
    () => ({
      photoWidthMm: photoSizeMm.widthMm,
      photoHeightMm: photoSizeMm.heightMm,
      sheetId,
      copies,
      cutGuides,
      format,
      crop,
    }),
    [copies, crop, cutGuides, format, photoSizeMm.heightMm, photoSizeMm.widthMm, sheetId]
  );

  const handleReset = useCallback(() => {
    loadSeqRef.current += 1;
    cleanupRef.current?.();
    cleanupRef.current = null;

    setFiles([]);
    setLoadedFile(null);
    setSourceImg(null);
    setLoadingImage(false);
    setLoadError(null);
    setPresetId('35x45mm');
    setCustomWidthMm(35);
    setCustomHeightMm(45);
    setSheetId('4x6in');
    setCopies(8);
    setCutGuides(true);
    setFormat('pdf');
    setCrop(DEFAULT_CROP);
    clearResult();
  }, [clearResult]);

  const handleGenerate = useCallback(async () => {
    if (!loadedFile || !sourceImg) return;
    setStatus('processing');
    setProgress(5);
    setStatusMessage(t('passportSheet.preparingStatus'));
    setResult(null);

    try {
      const output = await generatePassportPhotoSheet(
        loadedFile,
        sourceImg,
        options,
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );
      setResult(output);
      setStatus('success');
      setProgress(100);
      setStatusMessage(
        output.format === 'pdf'
          ? t('passportSheet.donePdf')
          : t('passportSheet.donePng')
      );

      const url = URL.createObjectURL(output.blob);
      try {
        const a = document.createElement('a');
        a.href = url;
        a.download = output.name;
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        a.remove();
      } finally {
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  }, [loadedFile, locale, options, sourceImg, t]);

  const isProcessing = status === 'processing';
  const canGenerate = Boolean(loadedFile && sourceImg && !isProcessing && !loadingImage);

  return {
    files,
    sourceImg,
    loadingImage,
    loadError,
    presetId,
    customWidthMm,
    customHeightMm,
    photoSizeMm,
    sheetId,
    copies,
    cutGuides,
    format,
    crop,
    options,
    layoutPreview,
    status,
    progress,
    statusMessage,
    result,
    isProcessing,
    canGenerate,
    handleFilesChange,
    handleReset,
    handleGenerate,
    setPresetId: (id: PassportSizePresetId) => {
      setPresetId(id);
      if (id !== 'custom') {
        const resolved = resolvePassportPhotoSizeMm(id, customWidthMm, customHeightMm);
        setCustomWidthMm(resolved.widthMm);
        setCustomHeightMm(resolved.heightMm);
      }
      clearResult();
    },
    setCustomWidthMm: (value: number) => {
      setCustomWidthMm(clampCustomPhotoDimensionMm(value, 35));
      clearResult();
    },
    setCustomHeightMm: (value: number) => {
      setCustomHeightMm(clampCustomPhotoDimensionMm(value, 45));
      clearResult();
    },
    setSheetId: (id: PassportSheetId) => {
      setSheetId(id);
      clearResult();
    },
    setCopies: (count: PassportCopyCount) => {
      setCopies(count);
      clearResult();
    },
    setCutGuides: (val: boolean) => {
      setCutGuides(val);
      clearResult();
    },
    setFormat: (val: PassportOutputFormat) => {
      setFormat(val);
      clearResult();
    },
    setCrop: (updater: PassportCropState | ((prev: PassportCropState) => PassportCropState)) => {
      setCrop(updater);
      clearResult();
    },
    resetCrop: () => {
      setCrop(DEFAULT_CROP);
      clearResult();
    },
  };
}
