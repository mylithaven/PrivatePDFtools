import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  AlertTriangle,
  Archive,
  ArrowRight,
  Check,
  CheckCircle2,
  Download,
  Files,
  FolderOpen,
  RotateCcw,
} from 'lucide-react';
import { useI18n } from '../../i18n';
import { downloadBlob } from '../../lib/download';
import { normalizeError } from '../../lib/errors';
import { formatFileSize } from '../../lib/format';
import { setIncoming } from '../../services/handoffStore';
import { createZipBlob } from '../../services/zipService';
import { QuickActionZipReadyBanner } from './QuickActionZipReadyBanner';
import {
  buildFilesFromQuickActionResults,
  buildQuickActionZipName,
  resolveQuickActionOutputNames,
  type QuickActionId,
} from './quickActionNaming';
import type { QuickActionRunResult } from './quickActionRunner';

export type QuickActionOutputChoice = 'zip' | 'separate';

export interface QuickActionResultsPanelProps {
  actionId: QuickActionId;
  result: QuickActionRunResult;
  suffix: string;
  onRunAgain: () => void;
  onUseInAnotherTool?: () => void;
  onExtractZip?: (zipFile: File) => void;
}

export function QuickActionResultsPanel({
  actionId,
  result,
  suffix,
  onRunAgain,
  onUseInAnotherTool,
  onExtractZip,
}: QuickActionResultsPanelProps) {
  const { t } = useI18n();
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

  const savedPercent =
    result.totalOriginalSize > 0
      ? Math.round(
          ((result.totalOriginalSize - result.totalNewSize) / result.totalOriginalSize) * 100
        )
      : 0;

  const hasAnyUnmetTarget = result.items.some((item) => item.targetMet === false);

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

  return (
    <div className="space-y-[var(--space-4)]">
      <div
        className="flex items-start gap-[var(--space-3)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-3)]"
        style={{
          backgroundColor: 'var(--color-accent-soft)',
          borderColor: 'var(--color-accent)',
        }}
      >
        <CheckCircle2
          size={18}
          strokeWidth={1.75}
          className="mt-0.5 shrink-0"
          style={{ color: 'var(--color-accent)' }}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1 space-y-0.5">
          <p
            className="font-semibold tabular-nums"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('quickActions.summaryTotal')
              .replace('{before}', formatFileSize(result.totalOriginalSize))
              .replace('{after}', formatFileSize(result.totalNewSize))}{' '}
            {savedPercent > 0 && (
              <span style={{ color: 'var(--color-accent)' }}>
                {t('quickActions.summarySaved').replace('{percent}', String(savedPercent))}
              </span>
            )}
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}>
            {t('quickActions.summaryPages').replace('{count}', String(result.items.length))}
          </p>
          {hasAnyUnmetTarget && (
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}>
              {t('quickActions.targetNotMetNote')}
            </p>
          )}
        </div>
      </div>

      <fieldset className="space-y-[var(--space-2)]">
        <legend
          className="font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
        >
          {t('quickActions.outputChoiceLabel')}
        </legend>
        <div className="grid grid-cols-1 gap-[var(--space-2)] sm:grid-cols-2">
          <button
            type="button"
            aria-pressed={outputChoice === 'zip'}
            onClick={() => setOutputChoice('zip')}
            className="flex min-h-[44px] items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] text-left text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor:
                outputChoice === 'zip' ? 'var(--color-accent-soft)' : 'var(--color-bg)',
              borderColor:
                outputChoice === 'zip' ? 'var(--color-accent)' : 'var(--color-border)',
              color: outputChoice === 'zip' ? 'var(--color-accent)' : 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <Archive size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('quickActions.outputZip')}</span>
          </button>

          <button
            type="button"
            aria-pressed={outputChoice === 'separate'}
            onClick={() => setOutputChoice('separate')}
            className="flex min-h-[44px] items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] text-left text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor:
                outputChoice === 'separate' ? 'var(--color-accent-soft)' : 'var(--color-bg)',
              borderColor:
                outputChoice === 'separate' ? 'var(--color-accent)' : 'var(--color-border)',
              color: outputChoice === 'separate' ? 'var(--color-accent)' : 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <Files size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('quickActions.outputSeparate')}</span>
          </button>
        </div>
      </fieldset>

      {outputChoice === 'zip' && result.items.length > 0 && zipStatus !== 'error' && (
        <QuickActionZipReadyBanner
          fileCount={result.items.length}
          status={zipStatus === 'ready' ? 'ready' : 'creating'}
        />
      )}

      {outputChoice === 'separate' && (
        <div
          role="status"
          className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)] leading-relaxed"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
          }}
        >
          <AlertTriangle
            size={16}
            strokeWidth={1.75}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p>{t('quickActions.mobileSeparateWarning')}</p>
        </div>
      )}

      {downloadError && (
        <div
          role="alert"
          className="rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
          }}
        >
          {downloadError}
        </div>
      )}

      <div
        key={outputChoice === 'zip' ? `zip-${zipStatus}` : 'separate'}
        className="flex flex-wrap items-center gap-[var(--space-2)]"
      >
        <button
          type="button"
          onClick={handleDownloadAll}
          disabled={busy || (outputChoice === 'zip' && zipStatus === 'creating')}
          className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-4)] font-semibold transition-opacity duration-150 hover:opacity-90 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2${
            outputChoice === 'zip' && zipStatus === 'ready' ? ' sd-zip-pop' : ''
          }`}
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
            ...(outputChoice === 'zip' && zipStatus === 'ready'
              ? ({ '--d': '640ms' } as CSSProperties)
              : {}),
          }}
        >
          <Download size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>
            {downloadingAll || (outputChoice === 'zip' && zipStatus === 'creating')
              ? t('quickActions.zipCreating')
              : outputChoice === 'zip'
                ? t('quickActions.downloadZip')
                : t('quickActions.downloadAll')}
          </span>
        </button>

        {outputChoice === 'zip' && onExtractZip && (
          <button
            type="button"
            onClick={handleExtractHere}
            disabled={busy || zipStatus === 'creating'}
            className={`inline-flex min-h-[44px] items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] font-semibold transition-opacity duration-150 hover:opacity-90 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2${
              zipStatus === 'ready' ? ' sd-zip-pop' : ''
            }`}
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-accent)',
              color: 'var(--color-accent)',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
              ...(zipStatus === 'ready' ? ({ '--d': '690ms' } as CSSProperties) : {}),
            }}
          >
            <FolderOpen size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>
              {preparingExtract ? t('quickActions.zipCreating') : t('quickActions.extractHere')}
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={onRunAgain}
          disabled={busy}
          className="inline-flex min-h-[44px] items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] font-medium transition-colors duration-150 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <RotateCcw size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('quickActions.runAgain')}</span>
        </button>

        {onUseInAnotherTool && (
          <button
            type="button"
            onClick={handleUseInAnotherTool}
            className={`inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] font-medium transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2${
              outputChoice === 'zip' && zipStatus === 'ready' ? ' sd-zip-pop' : ''
            }`}
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-accent)',
              color: 'var(--color-accent)',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
              ...(outputChoice === 'zip' && zipStatus === 'ready'
                ? ({ '--d': '740ms' } as CSSProperties)
                : {}),
            }}
          >
            <span>{t('quickActions.useInAnotherTool')}</span>
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>
        )}
      </div>

      <ul className="max-h-60 divide-y overflow-y-auto rounded-[var(--radius-md)] border" style={{ borderColor: 'var(--color-border)' }}>
        {result.items.map((item, idx) => {
          const finalName = outputNames[idx];
          const delta =
            item.originalSize > 0
              ? Math.round(((item.originalSize - item.newSize) / item.originalSize) * 100)
              : 0;
          return (
            <li
              key={item.id}
              className="flex items-center justify-between gap-[var(--space-2)] px-[var(--space-3)] py-[var(--space-2)]"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <div className="flex min-w-0 flex-1 items-center gap-2">
                {outputChoice === 'separate' && (
                  <span
                    className="sd-tick inline-flex shrink-0"
                    style={{ '--d': `${Math.min(idx, 5) * 40}ms` } as CSSProperties}
                    aria-hidden="true"
                  >
                    <Check size={15} strokeWidth={2.25} />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p
                    className="truncate font-medium"
                    style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
                  >
                    {finalName}
                  </p>
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: '11px' }}
                  >
                    {formatFileSize(item.originalSize)} → {formatFileSize(item.newSize)}
                    {delta > 0 ? ` (-${delta}%)` : ''}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => downloadBlob(item.blob, finalName)}
                aria-label={t('quickActions.downloadOne').replace('{name}', finalName)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <Download size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
