import { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import {
  deleteModelCache,
  downloadModelToCache,
  getEstimatedModelBytes,
  getPreferredLocalDevice,
  isCacheApiAvailable,
  isModelCached,
  type ModelDownloadProgress,
} from '../../../services/backgroundRemovalConfig';
import { terminateRemoveBgWorker } from '../../../services/removeBgService';

export function useRemoveBgModel() {
  const { t, locale } = useI18n();
  const preferredDevice = useMemo(() => getPreferredLocalDevice(), []);
  const estimatedBytes = useMemo(() => getEstimatedModelBytes(preferredDevice), [preferredDevice]);
  const cacheAvailable = useMemo(() => isCacheApiAvailable(), []);

  const [modelReady, setModelReady] = useState(false);
  const [checkingCache, setCheckingCache] = useState(true);
  const [downloadingModel, setDownloadingModel] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<ModelDownloadProgress | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const downloadAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    let active = true;
    void isModelCached(preferredDevice).then((cached) => {
      if (!active) return;
      setModelReady(cached);
      setCheckingCache(false);
    });
    return () => {
      active = false;
      downloadAbortRef.current?.abort();
    };
  }, [preferredDevice]);

  const handleDownloadModel = async () => {
    if (downloadingModel) return;
    setDownloadingModel(true);
    setDownloadError(null);
    setDownloadProgress({ loadedBytes: 0, totalBytes: estimatedBytes, percent: 0, currentFile: '' });
    const controller = new AbortController();
    downloadAbortRef.current = controller;
    try {
      await downloadModelToCache(
        (p) => setDownloadProgress(p),
        controller.signal,
        preferredDevice
      );
      setModelReady(true);
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        setDownloadError(t('removeBg.downloadCancelled'));
      } else {
        setDownloadError(getFriendlyErrorMessage(err, locale));
      }
    } finally {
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
    terminateRemoveBgWorker();
    setModelReady(false);
    setDownloadError(null);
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
    handleDownloadModel,
    handleCancelDownload,
    handleResetModel,
  };
}
