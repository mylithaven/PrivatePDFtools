import { useEffect, useRef } from 'react';
import { Download } from 'lucide-react';
import { useI18n } from '../i18n';
import { downloadFilesSequentially, type DownloadableFileItem } from '../lib/download';
import { DownloadButton } from './DownloadButton';

export type BatchDownloadMode = 'zip' | 'separate';

export interface BatchDownloadControlsProps {
  items: readonly DownloadableFileItem[];
  zipBlob?: Blob | null;
  zipFilename?: string;
  downloadMode?: BatchDownloadMode;
  onDownloadModeChange?: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately?: () => void;
  onZipDownloaded?: () => void;
  onSingleDownloaded?: () => void;
  editableName?: boolean;
  disabled?: boolean;
  singleDownloadLabel?: string;
  zipDownloadLabel?: string;
  separateDownloadLabel?: string;
  delayMs?: number;
}

export function BatchDownloadControls({
  items,
  zipBlob = null,
  zipFilename = 'files.zip',
  downloadMode = 'zip',
  onDownloadModeChange,
  onDownloadAllSeparately,
  onZipDownloaded,
  onSingleDownloaded,
  editableName = false,
  disabled = false,
  singleDownloadLabel,
  zipDownloadLabel,
  separateDownloadLabel,
  delayMs = 180,
}: BatchDownloadControlsProps) {
  const { t } = useI18n();
  const cancelRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cancelRef.current?.();
      cancelRef.current = null;
    };
  }, []);

  if (items.length === 0 && !zipBlob) {
    return null;
  }

  if (items.length === 1 && !zipBlob) {
    const single = items[0];
    return (
      <div className="flex flex-col gap-[var(--space-2)] sm:flex-row sm:items-end sm:justify-end">
        <DownloadButton
          blob={single.blob}
          filename={single.name}
          label={singleDownloadLabel}
          showSize
          editableName={editableName}
          disabled={disabled}
          onDownloaded={onSingleDownloaded}
        />
      </div>
    );
  }

  const handleSeparateClick = () => {
    if (disabled || items.length === 0) return;
    if (onDownloadAllSeparately) {
      onDownloadAllSeparately();
      return;
    }
    cancelRef.current?.();
    cancelRef.current = downloadFilesSequentially(items, delayMs);
  };

  const separateIsPrimary = downloadMode === 'separate' || !zipBlob;

  return (
    <div className="space-y-[var(--space-4)]">
      {onDownloadModeChange && zipBlob && items.length > 1 && (
        <div className="space-y-[var(--space-2)]">
          <span
            className="block font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('batch.downloadModeLabel')}
          </span>
          <div
            role="group"
            aria-label={t('batch.downloadModeLabel')}
            className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
            style={{ backgroundColor: 'var(--color-bg)' }}
          >
            {(
              [
                { id: 'zip', label: t('batch.downloadModeZip') },
                { id: 'separate', label: t('batch.downloadModeSeparate') },
              ] as const
            ).map((option) => {
              const active = downloadMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  disabled={disabled}
                  onClick={() => onDownloadModeChange(option.id)}
                  className="min-h-[44px] rounded-[var(--radius-sm)] px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                  style={{
                    backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                    color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                    boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-[var(--space-2)] sm:flex-row sm:flex-wrap sm:items-end sm:justify-end">
        {items.length > 0 && (
          <button
            type="button"
            disabled={disabled}
            onClick={handleSeparateClick}
            className={`inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto ${
              separateIsPrimary ? '' : 'border'
            }`}
            style={{
              backgroundColor: separateIsPrimary ? 'var(--color-accent)' : 'var(--color-surface)',
              borderColor: separateIsPrimary ? undefined : 'var(--color-border)',
              color: separateIsPrimary ? '#ffffff' : 'var(--color-text)',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <Download size={18} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span>{separateDownloadLabel ?? t('batch.downloadAllSeparately')}</span>
          </button>
        )}

        {zipBlob && (
          <DownloadButton
            blob={zipBlob}
            filename={zipFilename}
            label={zipDownloadLabel ?? t('batch.downloadZip')}
            showSize
            editableName={editableName}
            disabled={disabled}
            variant={separateIsPrimary ? 'secondary' : 'primary'}
            onDownloaded={onZipDownloaded}
          />
        )}
      </div>
    </div>
  );
}
