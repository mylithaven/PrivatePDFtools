import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  ArrowRight,
  CheckCircle2,
  Download,
  Files,
  RotateCcw,
} from 'lucide-react';
import { useI18n } from '../../i18n';
import { downloadBlob } from '../../lib/download';
import { normalizeError } from '../../lib/errors';
import { formatFileSize } from '../../lib/format';
import { setIncoming } from '../../services/handoffStore';
import { createZipBlob } from '../../services/zipService';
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
}

export function QuickActionResultsPanel({
  actionId,
  result,
  suffix,
  onRunAgain,
  onUseInAnotherTool,
}: QuickActionResultsPanelProps) {
  const { t } = useI18n();
  const [outputChoice, setOutputChoice] = useState<QuickActionOutputChoice>('zip');
  const [downloadingAll, setDownloadingAll] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const outputNames = useMemo(
    () => resolveQuickActionOutputNames(result.items, suffix),
    [result.items, suffix]
  );

  const zipFilename = useMemo(
    () => buildQuickActionZipName(actionId, suffix),
    [actionId, suffix]
  );

  const savedPercent =
    result.totalOriginalSize > 0
      ? Math.round(
          ((result.totalOriginalSize - result.totalNewSize) / result.totalOriginalSize) * 100
        )
      : 0;

  const hasAnyUnmetTarget = result.items.some((item) => item.targetMet === false);

  const handleDownloadAll = async () => {
    if (result.items.length === 0 || downloadingAll) return;
    setDownloadError(null);

    if (outputChoice === 'zip') {
      setDownloadingAll(true);
      try {
        const zipBlob = await createZipBlob(
          result.items.map((item, idx) => ({
            name: outputNames[idx],
            blob: item.blob,
          }))
        );
        downloadBlob(zipBlob, zipFilename);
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

      <div className="flex flex-wrap items-center gap-[var(--space-2)]">
        <button
          type="button"
          onClick={handleDownloadAll}
          disabled={downloadingAll}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-4)] font-semibold transition-opacity duration-150 hover:opacity-90 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <Download size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>{downloadingAll ? t('quickActions.zipCreating') : t('quickActions.downloadAll')}</span>
        </button>

        <button
          type="button"
          onClick={onRunAgain}
          className="inline-flex min-h-[44px] items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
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
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] font-medium transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-accent)',
              color: 'var(--color-accent)',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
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
