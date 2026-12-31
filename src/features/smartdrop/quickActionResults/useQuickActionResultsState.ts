import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { DownloadableFileItem } from '../../../lib/download';
import { downloadBlob } from '../../../lib/download';
import { normalizeError } from '../../../lib/errors';
import { setIncoming } from '../../../services/handoffStore';
import { createZipBlob } from '../../../services/zipService';
import {
  buildFilesFromQuickActionResults,
  buildQuickActionZipName,
  getDefaultSuffixForAction,
  mimeForOutputExtension,
  resolveQuickActionOutputNames,
  type QuickActionId,
} from '../quickActionNaming';
import type { QuickActionRunResult } from '../quickActionRunner';
import { calculateSavedPercent, hasAnyUnmetTarget } from './quickActionResultsStats';

export type QuickActionOutputChoice = 'zip' | 'separate';

export interface UseQuickActionResultsStateParams {
  actionId: QuickActionId;
  result: QuickActionRunResult;
  onUseInAnotherTool?: () => void;
  onExtractZip?: (zipFile: File) => void;
}

export function useQuickActionResultsState({
  actionId,
  result,
  onUseInAnotherTool,
  onExtractZip,
}: UseQuickActionResultsStateParams) {
  const isSingleOutput = result.items.length === 1;
  const defaultSuffix = getDefaultSuffixForAction(actionId);

  const [outputChoice, setOutputChoice] = useState<QuickActionOutputChoice>(() =>
    result.items.length === 1 ? 'separate' : 'zip'
  );
  const [singleEditedName, setSingleEditedName] = useState<string | null>(null);
  const [downloadingAll, setDownloadingAll] = useState(false);
  const [preparingExtract, setPreparingExtract] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [zipStatus, setZipStatus] = useState<'idle' | 'creating' | 'ready' | 'error'>('idle');
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const zipFileRef = useRef<File | null>(null);
  const zipPromiseRef = useRef<Promise<File> | null>(null);

  const outputNames = useMemo(
    () => resolveQuickActionOutputNames(result.items, defaultSuffix),
    [result.items, defaultSuffix]
  );

  const zipFilename = useMemo(
    () => buildQuickActionZipName(actionId, defaultSuffix),
    [actionId, defaultSuffix]
  );

  const downloadItems = useMemo<DownloadableFileItem[]>(
    () =>
      result.items.map((item, idx) => ({
        blob: item.blob,
        name: outputNames[idx],
      })),
    [result.items, outputNames]
  );

  useEffect(() => {
    setOutputChoice(result.items.length === 1 ? 'separate' : 'zip');
    setSingleEditedName(null);
  }, [result]);

  useEffect(() => {
    zipFileRef.current = null;
    zipPromiseRef.current = null;
    setZipBlob(null);
    setZipStatus('idle');
    return () => {
      zipFileRef.current = null;
      zipPromiseRef.current = null;
    };
  }, [result, outputNames, zipFilename]);

  const getOrCreateZipFile = useCallback(async (): Promise<File> => {
    if (zipFileRef.current) {
      return zipFileRef.current;
    }
    if (zipPromiseRef.current) {
      return zipPromiseRef.current;
    }
    const promise = createZipBlob(
      result.items.map((item, idx) => ({
        name: outputNames[idx],
        blob: item.blob,
      }))
    )
      .then((createdBlob) => {
        const file = new File([createdBlob], zipFilename, { type: 'application/zip' });
        zipFileRef.current = file;
        return file;
      })
      .finally(() => {
        zipPromiseRef.current = null;
      });
    zipPromiseRef.current = promise;
    return promise;
  }, [outputNames, result.items, zipFilename]);

  useEffect(() => {
    if (isSingleOutput || outputChoice !== 'zip' || result.items.length === 0) {
      return;
    }
    if (zipFileRef.current) {
      setZipBlob(zipFileRef.current);
      setZipStatus('ready');
      return;
    }

    let cancelled = false;
    setZipStatus('creating');
    setDownloadError(null);

    getOrCreateZipFile()
      .then((file) => {
        if (!cancelled) {
          setZipBlob(file);
          setZipStatus('ready');
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setZipBlob(null);
          setZipStatus('error');
          setDownloadError(normalizeError(err).message);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [getOrCreateZipFile, isSingleOutput, outputChoice, result.items.length]);

  const savedPercent = calculateSavedPercent(result.totalOriginalSize, result.totalNewSize);
  const unmetTarget = hasAnyUnmetTarget(result.items);
  const busy = downloadingAll || preparingExtract;

  const handleDownloadAllSeparately = async () => {
    if (result.items.length === 0 || busy) return;
    setDownloadError(null);
    setDownloadingAll(true);
    try {
      for (let i = 0; i < result.items.length; i += 1) {
        downloadBlob(result.items[i].blob, outputNames[i]);
        if (i < result.items.length - 1) {
          await new Promise<void>((resolve) => window.setTimeout(resolve, 160));
        }
      }
    } finally {
      setDownloadingAll(false);
    }
  };

  const handleExtractHere = async () => {
    if (result.items.length === 0 || busy || !onExtractZip) return;
    setDownloadError(null);
    setPreparingExtract(true);
    try {
      const zipFile = await getOrCreateZipFile();
      onExtractZip(zipFile);
    } catch (err) {
      setDownloadError(normalizeError(err).message);
    } finally {
      setPreparingExtract(false);
    }
  };

  const handleUseInAnotherTool = () => {
    if (isSingleOutput && singleEditedName) {
      const item = result.items[0];
      const type = item.blob.type || mimeForOutputExtension(item.ext);
      setIncoming([new File([item.blob], singleEditedName, { type, lastModified: Date.now() })]);
      onUseInAnotherTool?.();
      return;
    }
    const resultFiles = buildFilesFromQuickActionResults(result.items, defaultSuffix);
    if (resultFiles.length === 0) return;
    setIncoming(resultFiles);
    onUseInAnotherTool?.();
  };

  return {
    isSingleOutput,
    outputChoice,
    setOutputChoice,
    setSingleEditedName,
    downloadingAll,
    preparingExtract,
    downloadError,
    zipStatus,
    zipBlob,
    zipFilename,
    downloadItems,
    outputNames,
    savedPercent,
    unmetTarget,
    busy,
    handleDownloadAllSeparately,
    handleExtractHere,
    handleUseInAnotherTool,
  };
}
