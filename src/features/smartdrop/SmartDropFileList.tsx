import type { CSSProperties } from 'react';
import { AlertTriangle, ShieldCheck, X } from 'lucide-react';
import { useI18n } from '../../i18n';
import type { DetectedFileEntry, GroupedFileKinds } from '../../lib/fileKinds';
import { formatFileSize } from '../../lib/format';
import { SmartDropHintsRow } from './SmartDropHintsRow';
import type { SmartDropHint } from './smartDropHints';
import {
  formatKindSummary,
  formatSmartDropSizeWarning,
  getFileKindLabel,
} from './smartDropUtils';

export interface SmartDropFileListProps {
  files: File[];
  entries: Array<DetectedFileEntry<File>>;
  grouped: GroupedFileKinds<File> | null;
  detecting: boolean;
  hints?: SmartDropHint[];
  detectingHints?: boolean;
  skippedCount: number;
  onRemoveFile: (index: number) => void;
  onClear: () => void;
  onOpenToolPicker?: () => void;
  onHintClick?: (hint: SmartDropHint, targetPathOverride?: string) => void;
}

export function SmartDropFileList({
  files,
  entries,
  grouped,
  detecting,
  hints = [],
  detectingHints = false,
  skippedCount,
  onRemoveFile,
  onClear,
  onOpenToolPicker,
  onHintClick,
}: SmartDropFileListProps) {
  const { t } = useI18n();
  const summaryText = detecting
    ? t('smartDrop.detecting')
    : grouped
      ? formatKindSummary(grouped, t)
      : '';
  const sizeWarning = formatSmartDropSizeWarning(files, t);
  const capWarning =
    skippedCount === 1
      ? t('smartDrop.warning.maxFilesOne')
      : skippedCount > 1
        ? t('smartDrop.warning.maxFilesMany').replace('{count}', String(skippedCount))
        : null;

  const kindByFile = new Map(entries.map((entry) => [entry.file, entry.result.kind]));
  const maxAnimatedChips = 8;
  const chipStaggerMs = 50;
  const animatedCount = Math.min(files.length, maxAnimatedChips);
  const stayInTabDelayMs = animatedCount > 0 ? (animatedCount - 1) * chipStaggerMs + 280 : 0;

  return (
    <div className="mt-[var(--space-3)] space-y-[var(--space-2)]">
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <p
          className="min-w-0 font-semibold"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {summaryText}
        </p>

        <div className="flex flex-wrap items-center gap-[var(--space-2)]">
          {onOpenToolPicker && grouped && !detecting && (
            <button
              type="button"
              onClick={onOpenToolPicker}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] px-[var(--space-3)] font-medium transition-opacity duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-xs)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('smartDrop.chooseTool')}
            </button>
          )}
          <button
            type="button"
            onClick={onClear}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-3)] font-medium transition-colors duration-150 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              fontSize: 'var(--text-xs)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {t('smartDrop.clear')}
          </button>
        </div>
      </div>

      {(capWarning || sizeWarning) && (
        <div
          role="alert"
          className="space-y-1 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
          }}
        >
          {capWarning && (
            <div className="flex items-start gap-[var(--space-2)]">
              <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">{capWarning}</p>
            </div>
          )}
          {sizeWarning && (
            <div className="flex items-start gap-[var(--space-2)]">
              <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">{sizeWarning.message}</p>
            </div>
          )}
        </div>
      )}

      <SmartDropHintsRow
        hints={hints}
        detectingHints={detectingHints}
        totalFilesCount={files.length}
        onHintClick={onHintClick}
      />

      <ul className="flex max-h-[210px] flex-wrap gap-[var(--space-2)] overflow-y-auto pr-0.5">
        {files.map((file, index) => {
          const kind = kindByFile.get(file);
          const kindLabel = kind ? getFileKindLabel(kind, t) : '…';

          const shouldAnimate = index < maxAnimatedChips;
          const chipStyle = {
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            ...(shouldAnimate ? { '--d': `${index * chipStaggerMs}ms` } : {}),
          } as CSSProperties;

          return (
            <li
              key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
              className={`flex min-w-0 max-w-full items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border pl-[var(--space-2)] pr-0.5${
                shouldAnimate ? ' sd-pop' : ''
              }`}
              style={chipStyle}
            >
              <span
                className="shrink-0 rounded-[var(--radius-sm)] px-1.5 py-0.5 text-[11px] font-semibold"
                style={{
                  backgroundColor: 'var(--color-accent-soft)',
                  color: 'var(--color-accent)',
                }}
              >
                {kindLabel}
              </span>

              <span
                className="max-w-[140px] truncate font-medium sm:max-w-[180px]"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
                title={file.name}
              >
                {file.name}
              </span>

              <span
                className="shrink-0 tabular-nums"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
              >
                {formatFileSize(file.size)}
              </span>

              <button
                type="button"
                onClick={() => onRemoveFile(index)}
                aria-label={`${t('smartDrop.removeFilePrefix')}${file.name}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  color: 'var(--color-text-muted)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <X size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      <p
        className="sd-pop flex items-center gap-1.5 text-[var(--text-xs)]"
        style={
          {
            color: 'var(--color-text-muted)',
            '--d': `${stayInTabDelayMs}ms`,
          } as CSSProperties
        }
      >
        <ShieldCheck
          size={14}
          strokeWidth={1.75}
          className="shrink-0"
          style={{ color: 'var(--color-success)' }}
          aria-hidden="true"
        />
        <span>{t('smartDrop.stayInTab')}</span>
      </p>
    </div>
  );
}
