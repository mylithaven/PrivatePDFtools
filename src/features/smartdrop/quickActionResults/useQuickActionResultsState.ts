import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { downloadBlob } from '../../../lib/download';
import { normalizeError } from '../../../lib/errors';
import { setIncoming } from '../../../services/handoffStore';
import { createZipBlob } from '../../../services/zipService';
import {
  buildFilesFromQuickActionResults,
  buildQuickActionZipName,
  resolveQuickActionOutputNames,
  type QuickActionId,
} from '../quickActionNaming';
import type { QuickActionRunResult } from '../quickActionRunner';
import { calculateSavedPercent, hasAnyUnmetTarget } from './quickActionResultsStats';

export type QuickActionOutputChoice = 'zip' | 'separate';

export interface UseQuickActionResultsStateParams {
  actionId: QuickActionId;
  result: QuickActionRunResult;
  suffix: string;
  onUseInAnotherTool?: () => void;
  onExtractZip?: (zipFile: File) => void;
}

export function useQuickActionResultsState({
  actionId,
  result,
  suffix,
  onUseInAnotherTool,
  onExtractZip,
}: UseQuickActionResultsStateParams) {
  const [outputChoice, setOutputChoice] = useState<QuickActionOutputChoice>('zip');
  const [downloadingAll, setDownloadingAll] = useState(false);
  const [preparingExtract, setPreparingExtract] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [zipStatus, setZipStatus] = useState<'idle' | 'creating' | 'ready' | 'error'>('idle');
  const zipFileRef = useRef<File | null>(null);
  const zipPromiseRef = useRef<Promise<File> | null>(null);

  const outputNames = useMemo(
    () => resolveQuickActionOutputNames(result.items, suffix),
    [result.items, suffix]
  );

  const zipFilename = useMemo(
    () => buildQuickActionZipName(actionId, suffix),
    [actionId, suffix]
  );

  useEffect(() => {
    zipFileRef.current = null;
    zipPromiseRef.current = null;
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
      .then((zipBlob) => {
        const file = new File([zipBlob], zipFilename, { type: 'application/zip' });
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
    if (outputChoice !== 'zip' || result.items.length === 0 || zipFileRef.current) {
      if (outputChoice === 'zip' && zipFileRef.current) {
        setZipStatus('ready');
      }
      return;
    }

    let cancelled = false;
    setZipStatus('creating');
    setDownloadError(null);

    getOrCreateZipFile()
      .then(() => {
        if (!cancelled) setZipStatus('ready');
      })
      .catch((err) => {
        if (!cancelled) {
          setZipStatus('error');
          setDownloadError(normalizeError(err).message);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [getOrCreateZipFile, outputChoice, result.items.length]);

  const savedPercent = calculateSavedPercent(result.totalOriginalSize, result.totalNewSize);
  const unmetTarget = hasAnyUnmetTarget(result.items);
  const busy = downloadingAll || preparingExtract;

  const handleDownloadAll = async () => {
    if (result.items.length === 0 || busy) return;
    setDownloadError(null);

    if (outputChoice === 'zip') {
      setDownloadingAll(true);
      try {
        const zipFile = await getOrCreateZipFile();
        downloadBlob(zipFile, zipFilename);
      } catch (err) {
        setDownloadError(normalizeError(err).message);
      } finally {
        setDownloadingAll(false);
      }
      return;
    }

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
    const resultFiles = buildFilesFromQuickActionResults(result.items, suffix);
    if (resultFiles.length === 0) return;
    setIncoming(resultFiles);
    onUseInAnotherTool?.();
  };

  return {
    outputChoice,
    setOutputChoice,
    downloadingAll,
    preparingExtract,
    downloadError,
    zipStatus,
    outputNames,
    savedPercent,
    unmetTarget,
    busy,
    handleDownloadAll,
    handleExtractHere,
    handleUseInAnotherTool,
  };
}
