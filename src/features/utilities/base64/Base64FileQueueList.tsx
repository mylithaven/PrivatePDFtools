import { Check, Copy, X } from 'lucide-react';
import {
  BatchDownloadControls,
  type BatchDownloadMode,
} from '../../../components/BatchDownloadControls';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';
import { BASE64_ZIP_NAME, type Base64QueueItem } from './base64BatchHelpers';

interface Base64FileQueueListProps {
  items: Base64QueueItem[];
  doneItems: Array<{ name: string; blob: Blob }>;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  isEncoding: boolean;
  cancelled: boolean;
  progressDone: number;
  progressTotal: number;
  zipBlob: Blob | null;
  copiedId: string | null;
  onCancel: () => void;
  onCopyItem: (item: Base64QueueItem) => void;
  onRemoveAt: (index: number) => void;
}

export function Base64FileQueueList({
  items,
  doneItems,
  downloadMode,
  onDownloadModeChange,
  isEncoding,
  cancelled,
  progressDone,
  progressTotal,
  zipBlob,
  copiedId,
  onCancel,
  onCopyItem,
  onRemoveAt,
}: Base64FileQueueListProps) {
  const { t } = useI18n();
  const progressPct =
    progressTotal > 0 ? Math.round((progressDone / progressTotal) * 100) : 0;

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          {isEncoding
            ? t('base64.batch.encodingProgress')
                .replace('{done}', String(Math.min(progressDone + 1, progressTotal)))
                .replace('{total}', String(progressTotal))
            : t('base64.batch.summary')
                .replace('{done}', String(doneItems.length))
                .replace('{total}', String(items.length))}
        </p>

        {isEncoding && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border px-4 text-[var(--text-sm)] font-medium"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            {t('base64.batch.cancel')}
          </button>
        )}
      </div>

      {isEncoding && (
        <div
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          <div
            className="h-full transition-[width] duration-150"
            style={{
              width: `${progressPct}%`,
              backgroundColor: 'var(--color-accent)',
            }}
          />
        </div>
      )}

      {cancelled && !isEncoding && (
        <p
          role="status"
          className="rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)] font-medium"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
          }}
        >
          {t('base64.batch.cancelledNote')}
        </p>
      )}

      <ul className="space-y-2.5">
        {items.map((item, idx) => {
          const isCopied = copiedId === item.id;
          return (
            <li
              key={item.id}
              className="flex flex-col gap-3 rounded-[var(--radius-lg)] border p-3 sm:flex-row sm:items-center sm:justify-between"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor:
                  item.status === 'error' ? 'var(--color-error)' : 'var(--color-border)',
              }}
            >
              <div className="min-w-0 flex-1 space-y-0.5">
                <p
                  className="truncate text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  {item.file.name}
                </p>
                <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  {formatFileSize(item.file.size)} ·{' '}
                  {item.status === 'pending' && t('base64.batch.statusPending')}
                  {item.status === 'encoding' && t('base64.batch.statusEncoding')}
                  {item.status === 'done' &&
                    t('base64.batch.statusDone').replace(
                      '{count}',
                      item.output.length.toLocaleString()
                    )}
                </p>
                {item.status === 'error' && item.error && (
                  <p
                    role="alert"
                    className="text-[var(--text-xs)] font-medium"
                    style={{ color: 'var(--color-error)' }}
                  >
                    {item.error}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {item.status === 'done' && item.blob && (
                  <>
                    <button
                      type="button"
                      onClick={() => onCopyItem(item)}
                      aria-label={t('base64.batch.copyAria').replace('{name}', item.file.name)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-xs)] font-medium"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text)',
                      }}
                    >
                      {isCopied ? (
                        <Check size={14} aria-hidden="true" />
                      ) : (
                        <Copy size={14} aria-hidden="true" />
                      )}
                      <span>{isCopied ? t('base64.file.copied') : t('base64.file.copy')}</span>
                    </button>
                    <DownloadButton
                      blob={item.blob}
                      filename={item.outputName}
                      label={t('base64.file.downloadTxt')}
                      variant="secondary"
                      showSize
                    />
                  </>
                )}

                <button
                  type="button"
                  onClick={() => onRemoveAt(idx)}
                  aria-label={t('base64.batch.removeAria').replace('{name}', item.file.name)}
                  className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] border transition-colors"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {!isEncoding && doneItems.length > 0 && (
        <BatchDownloadControls
          items={doneItems}
          zipBlob={doneItems.length > 1 ? zipBlob : null}
          zipFilename={BASE64_ZIP_NAME}
          downloadMode={downloadMode}
          onDownloadModeChange={onDownloadModeChange}
          editableName
          singleDownloadLabel={t('base64.file.downloadTxt')}
        />
      )}
    </div>
  );
}
