import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { decodeImageFile } from '../../../services/imageService';
import {
  computeIdCardSheetLayout,
  formatTodayDisplayDate,
  generateIdCardSheet,
  type IdCardMergerOptions,
  type IdCardMergerResult,
  type IdLayoutMode,
  type IdOutputFormat,
  type IdSizingMode,
} from '../../../services/idCardMergerService';

interface LoadedSlot {
  file: File;
  img: HTMLImageElement;
  cleanup: () => void;
}

export function useIdCardMergerState() {
  const { t, locale } = useI18n();
  const [frontFiles, setFrontFiles] = useState<File[]>([]);
  const [backFiles, setBackFiles] = useState<File[]>([]);
  const [frontLoaded, setFrontLoaded] = useState<LoadedSlot | null>(null);
  const [backLoaded, setBackLoaded] = useState<LoadedSlot | null>(null);
  const [loadingSlot, setLoadingSlot] = useState<'front' | 'back' | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [layout, setLayout] = useState<IdLayoutMode>('stacked');
  const [sizing, setSizing] = useState<IdSizingMode>('actual');
  const [marginMm, setMarginMm] = useState<number>(15);
  const [gapMm, setGapMm] = useState<number>(10);
  const [purposeText, setPurposeText] = useState<string>('');
  const [showCardBorders, setShowCardBorders] = useState<boolean>(true);
  const [format, setFormat] = useState<IdOutputFormat>('pdf');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [result, setResult] = useState<IdCardMergerResult | null>(null);

  const frontCleanupRef = useRef<(() => void) | null>(null);
  const backCleanupRef = useRef<(() => void) | null>(null);
  const frontLoadSeq = useRef(0);
  const backLoadSeq = useRef(0);

  useEffect(() => {
    return () => {
      frontCleanupRef.current?.();
      backCleanupRef.current?.();
    };
  }, []);

  const clearResult = useCallback(() => {
    setResult(null);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  }, []);

  const loadSlot = useCallback(
    async (side: 'front' | 'back', files: File[]) => {
      const seqRef = side === 'front' ? frontLoadSeq : backLoadSeq;
      const cleanupRef = side === 'front' ? frontCleanupRef : backCleanupRef;
      const setFiles = side === 'front' ? setFrontFiles : setBackFiles;
      const setLoaded = side === 'front' ? setFrontLoaded : setBackLoaded;

      seqRef.current += 1;
      const currentSeq = seqRef.current;

      setFiles(files);
      setLoadError(null);
      clearResult();

      cleanupRef.current?.();
      cleanupRef.current = null;
      setLoaded(null);

      const file = files[0];
      if (!file) {
        setLoadingSlot((prev) => (prev === side ? null : prev));
        return;
      }

      setLoadingSlot(side);
      try {
        const decoded = await decodeImageFile(file);
        if (seqRef.current !== currentSeq) {
          decoded.cleanup();
          return;
        }
        cleanupRef.current = decoded.cleanup;
        setLoaded({ file, img: decoded.img, cleanup: decoded.cleanup });
      } catch (err) {
        if (seqRef.current !== currentSeq) return;
        setLoadError(getFriendlyErrorMessage(err, locale));
        setFiles([]);
      } finally {
        if (seqRef.current === currentSeq) {
          setLoadingSlot((prev) => (prev === side ? null : prev));
        }
      }
    },
    [clearResult, locale]
  );

  const handleFrontFilesChange = useCallback(
    (files: File[]) => {
      void loadSlot('front', files);
    },
    [loadSlot]
  );

  const handleBackFilesChange = useCallback(
    (files: File[]) => {
      void loadSlot('back', files);
    },
    [loadSlot]
  );

  const handleSwapSides = useCallback(() => {
    setFrontFiles(backFiles);
    setBackFiles(frontFiles);
    setFrontLoaded(backLoaded);
    setBackLoaded(frontLoaded);
    const prevFrontCleanup = frontCleanupRef.current;
    frontCleanupRef.current = backCleanupRef.current;
    backCleanupRef.current = prevFrontCleanup;
    clearResult();
  }, [backFiles, backLoaded, clearResult, frontFiles, frontLoaded]);

  const handleInsertTemplate = useCallback(
    (purpose: string) => {
      const today = formatTodayDisplayDate();
      setPurposeText(
        t('idCardMerger.purposeTemplate')
          .replace('{purpose}', purpose)
          .replace('{date}', today)
      );
      clearResult();
    },
    [clearResult, t]
  );

  const handleReset = useCallback(() => {
    frontLoadSeq.current += 1;
    backLoadSeq.current += 1;
    frontCleanupRef.current?.();
    backCleanupRef.current?.();
    frontCleanupRef.current = null;
    backCleanupRef.current = null;

    setFrontFiles([]);
    setBackFiles([]);
    setFrontLoaded(null);
    setBackLoaded(null);
    setLoadingSlot(null);
    setLoadError(null);
    setLayout('stacked');
    setSizing('actual');
    setMarginMm(15);
    setGapMm(10);
    setPurposeText('');
    setShowCardBorders(true);
    setFormat('pdf');
    clearResult();
  }, [clearResult]);

  const options: IdCardMergerOptions = useMemo(
    () => ({
      layout,
      sizing,
      marginMm,
      gapMm,
      purposeText,
      showCardBorders,
      format,
    }),
    [format, gapMm, layout, marginMm, purposeText, showCardBorders, sizing]
  );

  const layoutPreview = useMemo(
    () =>
      computeIdCardSheetLayout(
        options,
        frontLoaded ? { width: frontLoaded.img.naturalWidth, height: frontLoaded.img.naturalHeight } : null,
        backLoaded ? { width: backLoaded.img.naturalWidth, height: backLoaded.img.naturalHeight } : null
      ),
    [backLoaded, frontLoaded, options]
  );

  const handleGenerate = useCallback(async () => {
    if (!frontLoaded || !backLoaded) return;
    setStatus('processing');
    setProgress(5);
    setStatusMessage(t('idCardMerger.preparingStatus'));
    setResult(null);

    try {
      const output = await generateIdCardSheet(
        frontLoaded.file,
        backLoaded.file,
        frontLoaded.img,
        backLoaded.img,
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
          ? t('idCardMerger.donePdf')
          : t('idCardMerger.donePng')
      );

      // Trigger immediate browser download so the user gets the file in one click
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
  }, [backLoaded, frontLoaded, locale, options, t]);

  const isProcessing = status === 'processing';
  const canGenerate = Boolean(frontLoaded && backLoaded && !isProcessing && loadingSlot === null);

  return {
    frontFiles,
    backFiles,
    frontImg: frontLoaded?.img ?? null,
    backImg: backLoaded?.img ?? null,
    loadingSlot,
    loadError,
    layout,
    sizing,
    marginMm,
    gapMm,
    purposeText,
    showCardBorders,
    format,
    options,
    layoutPreview,
    status,
    progress,
    statusMessage,
    result,
    isProcessing,
    canGenerate,
    handleFrontFilesChange,
    handleBackFilesChange,
    handleSwapSides,
    handleInsertTemplate,
    handleReset,
    setLayout: (v: IdLayoutMode) => {
      setLayout(v);
      clearResult();
    },
    setSizing: (v: IdSizingMode) => {
      setSizing(v);
      clearResult();
    },
    setMarginMm: (v: number) => {
      setMarginMm(v);
      clearResult();
    },
    setGapMm: (v: number) => {
      setGapMm(v);
      clearResult();
    },
    setPurposeText: (v: string) => {
      setPurposeText(v);
      clearResult();
    },
    setShowCardBorders: (v: boolean) => {
      setShowCardBorders(v);
      clearResult();
    },
    setFormat: (v: IdOutputFormat) => {
      setFormat(v);
      clearResult();
    },
    handleGenerate,
  };
}
