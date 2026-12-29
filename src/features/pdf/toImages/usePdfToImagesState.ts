import { useEffect, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import { getBaseName } from '../../../lib/fileNames';
import {
  parseTargetSizeBytes,
  type TargetSizeMode,
  type TargetUnit,
} from '../../../lib/targetSize';
import {
  pdfToImagesBatch,
  renderPdfFirstPageThumbnail,
  type PdfImageFormat,
  type PdfToImageResult,
} from '../../../services/pdfService';
import { createZipBlob } from '../../../services/zipService';
import type { PdfToImagesItem } from './PdfToImagesFileList';

export function usePdfToImagesState() {
  const { t } = useI18n();
  const [items, setItems] = useState<PdfToImagesItem[]>([]);
  const [format, setFormat] = useState<PdfImageFormat>('image/jpeg');
  const [dpi, setDpi] = useState<number>(150);
  const [sizeMode, setSizeMode] = useState<TargetSizeMode>('quality');
  const [quality, setQuality] = useState<number>(88);
  const [targetValue, setTargetValue] = useState<string>('200');
  const [targetUnit, setTargetUnit] = useState<TargetUnit>('kb');
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [outputs, setOutputs] = useState<PdfToImageResult[]>([]);
  const [targetUnmetCount, setTargetUnmetCount] = useState(0);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [zipFilename, setZipFilename] = useState('');

  const idCounter = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      cancelDownloadsRef.current?.();
      cancelDownloadsRef.current = null;
    };
  }, []);

  const clearResult = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setOutputs([]);
    setTargetUnmetCount(0);
    setZipBlob(null);
    setZipFilename('');
  };

  const loadItemMeta = (id: string, target: File, password?: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, metaLoading: true, metaError: null, passwordError: null }
          : item
      )
    );

    void renderPdfFirstPageThumbnail(target, 120, password)
      .then((res) => {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  thumbnailUrl: res.thumbnailUrl,
                  pageCount: res.pageCount,
                  metaLoading: false,
                  metaError: null,
                  needsPassword: false,
                  passwordError: null,
                  password,
                }
              : item
          )
        );
      })
      .catch((err) => {
        const message = getFriendlyErrorMessage(err);
        const locked = isPasswordRequiredError(err);
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  metaLoading: false,
                  metaError: locked ? null : message,
                  needsPassword: locked,
                  passwordError: locked && password ? message : null,
                  password: locked ? undefined : item.password,
                }
              : item
          )
        );
      });
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const existing = new Set(items.map((item) => item.file));
    const added = nextFiles.filter((file) => !existing.has(file));
    if (added.length === 0) return;

    abortRef.current?.abort();
    clearResult();

    const newItems: PdfToImagesItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `pdf-img-${idCounter.current}`,
        file,
        pageCount: null,
        thumbnailUrl: null,
        metaLoading: true,
        metaError: null,
        needsPassword: false,
        passwordError: null,
      };
    });

    setItems((prev) => [...prev, ...newItems]);
    for (const item of newItems) {
      loadItemMeta(item.id, item.file);
    }
  };

  const handleRemoveItem = (id: string) => {
    if (status === 'processing') return;
    clearResult();
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const isTargetSupported = format !== 'image/png';
  const targetSizeBytes =
    isTargetSupported && sizeMode === 'target'
      ? parseTargetSizeBytes(targetValue, targetUnit)
      : undefined;
  const hasInvalidTarget =
    isTargetSupported && sizeMode === 'target' && targetSizeBytes === undefined;

  const allItemsReady =
    items.length > 0 &&
    items.every(
      (item) =>
        item.pageCount !== null && !item.metaLoading && !item.metaError && !item.needsPassword
    );
  const isProcessing = status === 'processing';
  const canConvert = allItemsReady && !isProcessing && !hasInvalidTarget;

  const handleConvert = async () => {
    if (!canConvert) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearResult();
    setStatus('processing');
    setProgress(2);
    setStatusMessage(t('pdfToImages.statusPreparing'));

    try {
      const batch = await pdfToImagesBatch(
        items.map((item) => ({ file: item.file, password: item.password })),
        {
          format,
          dpi,
          quality: quality / 100,
          targetSizeBytes,
          signal: controller.signal,
        },
        (pct, msg) => {
          setProgress(Math.round(pct * 0.9));
          setStatusMessage(msg);
        }
      );

      if (controller.signal.aborted) {
        clearResult();
        return;
      }

      setOutputs(batch.images);
      setTargetUnmetCount(batch.targetUnmetCount);

      if (batch.images.length === 1) {
        setProgress(100);
        setStatusMessage(t('pdfToImages.statusReady'));
      } else {
        const archive = await createZipBlob(
          batch.images.map((item) => ({ name: item.name, blob: item.blob })),
          (pct, msg) => {
            setProgress(pct);
            setStatusMessage(msg);
          }
        );
        if (controller.signal.aborted) {
          clearResult();
          return;
        }
        const extLabel =
          format === 'image/png' ? 'png' : format === 'image/webp' ? 'webp' : 'jpg';
        const zipBase =
          items.length === 1
            ? getBaseName(items[0].file.name, { extension: '.pdf', fallback: 'document' })
            : 'pdf-images';
        setZipBlob(archive);
        setZipFilename(`${zipBase}-${extLabel}-${dpi}dpi.zip`);
        setProgress(100);
        setStatusMessage(
          t('pdfToImages.statusZip')
            .replace('{count}', String(batch.images.length))
            .replace('{format}', extLabel.toUpperCase())
        );
      }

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

  const handleDownloadAllSeparately = () => {
    if (outputs.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(
      outputs.map((item) => ({ name: item.name, blob: item.blob })),
      180
    );
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setItems([]);
    setFormat('image/jpeg');
    setDpi(150);
    setSizeMode('quality');
    setQuality(88);
    setTargetValue('200');
    setTargetUnit('kb');
    setDownloadMode('zip');
    clearResult();
  };

  return {
    items,
    format,
    setFormat,
    dpi,
    setDpi,
    sizeMode,
    setSizeMode,
    quality,
    setQuality,
    targetValue,
    setTargetValue,
    targetUnit,
    setTargetUnit,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    outputs,
    targetUnmetCount,
    zipBlob,
    zipFilename,
    isProcessing,
    canConvert,
    clearResult,
    loadItemMeta,
    handleFilesChange,
    handleRemoveItem,
    handleConvert,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  };
}
