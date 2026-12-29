import { useEffect, useRef, useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import {
  parseTargetSizeBytes,
  type TargetSizeMode,
  type TargetUnit,
} from '../../../lib/targetSize';
import {
  imagesToPdf,
  type ImageToPdfPageSize,
  type ImagesToPdfResult,
} from '../../../services/pdfService';

export interface ImagesToPdfItem {
  id: string;
  file: File;
  previewUrl: string;
}

export function useImagesToPdfState() {
  const { t } = useI18n();
  const [items, setItems] = useState<ImagesToPdfItem[]>([]);
  const [pageSize, setPageSize] = useState<ImageToPdfPageSize>('a4');
  const [marginPt, setMarginPt] = useState<number>(24);
  const [outputName, setOutputName] = useState('images');
  const [sizeMode, setSizeMode] = useState<TargetSizeMode>('quality');
  const [targetValue, setTargetValue] = useState('500');
  const [targetUnit, setTargetUnit] = useState<TargetUnit>('kb');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<ImagesToPdfResult | null>(null);

  const idCounter = useRef(0);
  const itemsRef = useRef<ImagesToPdfItem[]>([]);
  itemsRef.current = items;
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      for (const item of itemsRef.current) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, []);

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResult(null);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const existing = new Set(items.map((i) => i.file));
    const added = nextFiles.filter((f) => !existing.has(f));
    if (added.length === 0) return;

    abortRef.current?.abort();
    clearResult();
    const newItems: ImagesToPdfItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `img-${idCounter.current}`,
        file,
        previewUrl: URL.createObjectURL(file),
      };
    });
    setItems((prev) => [...prev, ...newItems]);
  };

  const removeItem = (id: string) => {
    if (status === 'processing') return;
    clearResult();
    setItems((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  };

  const moveItem = (fromIndex: number, toIndex: number) => {
    if (status === 'processing') return;
    if (toIndex < 0 || toIndex >= items.length || fromIndex === toIndex) return;
    clearResult();
    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const targetSizeBytes =
    sizeMode === 'target' ? parseTargetSizeBytes(targetValue, targetUnit) : undefined;
  const hasInvalidTarget = sizeMode === 'target' && targetSizeBytes === undefined;
  const isProcessing = status === 'processing';
  const canCreate = items.length > 0 && !isProcessing && !hasInvalidTarget;

  const handleConvert = async () => {
    if (!canCreate) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('imagesToPdf.statusPreparing'));

    try {
      const output = await imagesToPdf(
        items.map((i) => i.file),
        {
          pageSize,
          marginPt,
          outputFilename: outputName,
          targetSizeBytes,
          signal: controller.signal,
        },
        (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        }
      );

      if (controller.signal.aborted) {
        clearResult();
        return;
      }

      setResult(output);
      setStatus('success');
    } catch (err) {
      if (controller.signal.aborted) {
        clearResult();
        return;
      }
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err));
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleReset = () => {
    abortRef.current?.abort();
    for (const item of items) {
      URL.revokeObjectURL(item.previewUrl);
    }
    setItems([]);
    setPageSize('a4');
    setMarginPt(24);
    setOutputName('images');
    setSizeMode('quality');
    setTargetValue('500');
    setTargetUnit('kb');
    clearResult();
  };

  return {
    items,
    pageSize,
    setPageSize,
    marginPt,
    setMarginPt,
    outputName,
    setOutputName,
    sizeMode,
    setSizeMode,
    targetValue,
    setTargetValue,
    targetUnit,
    setTargetUnit,
    status,
    progress,
    statusMessage,
    result,
    isProcessing,
    canCreate,
    clearResult,
    handleFilesChange,
    removeItem,
    moveItem,
    handleConvert,
    handleCancel,
    handleReset,
  };
}
