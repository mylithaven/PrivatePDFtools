import { useEffect, useMemo, useRef, useState } from 'react';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import { downloadFilesSequentially } from '../../../lib/download';
import {
  FAVICON_HTML_SNIPPET,
  generateFaviconPack,
  type FaviconFitMode,
  type FaviconOptions,
  type FaviconPackResult,
} from '../../../services/faviconService';
import { decodeImageFile } from '../../../services/imageService';

export interface LoadedFaviconImage {
  img: HTMLImageElement;
  width: number;
  height: number;
  name: string;
}

export function useFaviconToolState() {
  const { locale, t } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [loadedImage, setLoadedImage] = useState<LoadedFaviconImage | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [fit, setFit] = useState<FaviconFitMode>('contain');
  const [background, setBackground] = useState<string>('transparent');
  const [customColor, setCustomColor] = useState<string>('#ffffff');
  const [paddingPercent, setPaddingPercent] = useState(8);
  const [borderRadiusPercent, setBorderRadiusPercent] = useState(0);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [packResult, setPackResult] = useState<FaviconPackResult | null>(null);
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');
  const [copied, setCopied] = useState(false);

  const cleanupImageRef = useRef<(() => void) | null>(null);
  const resultUrlsRef = useRef<string[]>([]);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  const isProcessing = status === 'processing';

  const options = useMemo<FaviconOptions>(
    () => ({
      fit,
      background,
      paddingPercent: fit === 'contain' ? paddingPercent : 0,
      borderRadiusPercent,
    }),
    [fit, background, paddingPercent, borderRadiusPercent]
  );

  const revokeResultUrls = () => {
    for (const url of resultUrlsRef.current) {
      URL.revokeObjectURL(url);
    }
    resultUrlsRef.current = [];
  };

  useEffect(() => {
    return () => {
      cancelDownloadsRef.current?.();
      cleanupImageRef.current?.();
      revokeResultUrls();
    };
  }, []);

  const clearResult = () => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    revokeResultUrls();
    setPackResult(null);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  };

  const handleFilesChange = (nextFiles: File[]) => {
    cleanupImageRef.current?.();
    cleanupImageRef.current = null;
    clearResult();
    setLoadedImage(null);
    setLoadError(null);

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setLoading(false);
      return;
    }

    const target = selected[0];
    setLoading(true);
    void decodeImageFile(target)
      .then(({ img, cleanup }) => {
        cleanupImageRef.current = cleanup;
        setLoadedImage({
          img,
          width: img.naturalWidth,
          height: img.naturalHeight,
          name: target.name,
        });
        setLoading(false);
      })
      .catch((err) => {
        setLoadError(getFriendlyErrorMessage(err, locale));
        setLoading(false);
      });
  };

  const handleGenerate = async () => {
    if (!loadedImage || isProcessing) return;
    clearResult();
    setStatus('processing');
    setProgress(10);
    setStatusMessage(t('favicon.statusGenerating'));

    try {
      const output = await generateFaviconPack(loadedImage.img, options, (pct, msg) => {
        setProgress(pct);
        setStatusMessage(msg);
      });
      resultUrlsRef.current = output.icons.map((i) => i.previewUrl);
      setPackResult(output);
      setProgress(100);
      setStatusMessage(t('favicon.statusDone'));
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleCopySnippet = async () => {
    const snippet = packResult?.htmlSnippet ?? FAVICON_HTML_SNIPPET;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback copy for restricted contexts
      const textarea = document.createElement('textarea');
      textarea.value = snippet;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadAllSeparately = () => {
    if (!packResult || packResult.icons.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(
      packResult.icons.map((icon) => ({ blob: icon.blob, name: icon.filename })),
      180
    );
  };

  const handleReset = () => {
    cleanupImageRef.current?.();
    cleanupImageRef.current = null;
    clearResult();
    setFiles([]);
    setLoadedImage(null);
    setLoading(false);
    setLoadError(null);
    setCopied(false);
  };

  return {
    files,
    loadedImage,
    loading,
    loadError,
    fit,
    setFit,
    background,
    setBackground,
    customColor,
    setCustomColor,
    paddingPercent,
    setPaddingPercent,
    borderRadiusPercent,
    setBorderRadiusPercent,
    options,
    status,
    progress,
    statusMessage,
    packResult,
    downloadMode,
    setDownloadMode,
    copied,
    isProcessing,
    clearResult,
    handleFilesChange,
    handleGenerate,
    handleDownloadAllSeparately,
    handleCopySnippet,
    handleReset,
  };
}
