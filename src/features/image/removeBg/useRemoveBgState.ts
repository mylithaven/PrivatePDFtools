import { useEffect, useMemo, useRef, useState } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import {
  getEstimatedModelBytes,
  getPreferredLocalDevice,
  isCacheApiAvailable,
  isModelCached,
  deleteModelCache,
  downloadModelToCache,
  type ModelDownloadProgress,
} from '../../../services/backgroundRemovalConfig';
import {
  removeImageBackground,
  type RemoveBackgroundResult,
} from '../../../services/removeBgService';

export function useRemoveBgState() {
  const { t, locale } = useI18n();
  const preferredDevice = useMemo(() => getPreferredLocalDevice(), []);
  const estimatedBytes = useMemo(() => getEstimatedModelBytes(preferredDevice), [preferredDevice]);
  const cacheAvailable = useMemo(() => isCacheApiAvailable(), []);
  const [modelReady, setModelReady] = useState(false);
  const [checkingCache, setCheckingCache] = useState(true);
  const [downloadingModel, setDownloadingModel] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<ModelDownloadProgress | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [inputPreviewUrl, setInputPreviewUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<RemoveBackgroundResult | null>(null);
  const downloadAbortRef = useRef<AbortController | null>(null);
  const inputUrlRef = useRef<string | null>(null);
  const resultUrlsRef = useRef<{ preview?: string; orig?: string }>({});

  const file = files[0] ?? null;
  const isProcessing = status === 'processing';

  useEffect(() => {
    let active = true;
    void isModelCached(preferredDevice).then((cached) => {
      if (!active) return;
      setModelReady(cached);
      setCheckingCache(false);
    });
    return () => {
      active = false;
    };
  }, [preferredDevice]);

  useEffect(() => {
    return () => {
      downloadAbortRef.current?.abort();
      if (inputUrlRef.current) URL.revokeObjectURL(inputUrlRef.current);
      if (resultUrlsRef.current.preview) URL.revokeObjectURL(resultUrlsRef.current.preview);
      if (resultUrlsRef.current.orig) URL.revokeObjectURL(resultUrlsRef.current.orig);
    };
  }, []);

  const revokeResultUrls = () => {
    if (resultUrlsRef.current.preview) URL.revokeObjectURL(resultUrlsRef.current.preview);
    if (resultUrlsRef.current.orig) URL.revokeObjectURL(resultUrlsRef.current.orig);
    resultUrlsRef.current = {};
  };

  const clearResult = () => {
    revokeResultUrls();
    setResult(null);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  };

  const handleFilesChange = (newFiles: File[]) => {
    clearResult();
    if (inputUrlRef.current) URL.revokeObjectURL(inputUrlRef.current);
    if (newFiles.length > 0 && newFiles[0]) {
      const f = newFiles[0];
      setFiles([f]);
      const url = URL.createObjectURL(f);
      inputUrlRef.current = url;
      setInputPreviewUrl(url);
    } else {
      setFiles([]);
      setInputPreviewUrl(null);
    }
  };

  const handleDownloadModel = async () => {
    if (downloadingModel) return;
    setDownloadingModel(true);
    setDownloadError(null);
    setDownloadProgress({ loadedBytes: 0, totalBytes: estimatedBytes, percent: 0, currentFile: '' });
    const controller = new AbortController();
    downloadAbortRef.current = controller;
    try {
      await downloadModelToCache((p) => {
        setDownloadProgress(p);
      }, controller.signal, preferredDevice);
      setModelReady(true);
      setDownloadingModel(false);
      setDownloadProgress(null);
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        setDownloadError(t('removeBg.downloadCancelled'));
      } else {
        setDownloadError(getFriendlyErrorMessage(err, locale));
      }
      setDownloadingModel(false);
      setDownloadProgress(null);
    }
  };

  const handleCancelDownload = () => {
    downloadAbortRef.current?.abort();
    setDownloadingModel(false);
    setDownloadProgress(null);
  };

  const handleResetModel = async () => {
    await deleteModelCache();
    setModelReady(false);
    setDownloadError(null);
  };

  const handleRun = async () => {
    if (!file || isProcessing) return;
    setStatus('processing');
    setProgress(0);
    setStatusMessage(t('removeBg.statusLoadingModel'));
    revokeResultUrls();
    try {
      const res = await removeImageBackground(file, (p, msg) => {
        setProgress(p);
        setStatusMessage(msg);
      });
      const previewUrl = URL.createObjectURL(res.blob);
      const origUrl = URL.createObjectURL(file);
      resultUrlsRef.current = { preview: previewUrl, orig: origUrl };
      setResult({ ...res, previewUrl });
      setStatus('success');
      setProgress(100);
      setStatusMessage(t('removeBg.statusRemovedSuccess'));
    } catch (err: unknown) {
      setStatus('error');
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  return {
    preferredDevice,
    estimatedBytes,
    cacheAvailable,
    modelReady,
    checkingCache,
    downloadingModel,
    downloadProgress,
    downloadError,
    files,
    inputPreviewUrl,
    status,
    progress,
    statusMessage,
    result,
    file,
    isProcessing,
    handleFilesChange,
    handleDownloadModel,
    handleCancelDownload,
    handleResetModel,
    handleRun,
    clearResult,
  };
}
