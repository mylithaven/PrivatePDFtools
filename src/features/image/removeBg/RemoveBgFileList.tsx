import { AlertCircle, CheckCircle2, ImageIcon, Loader2, X } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { RemoveBgQueueItem } from './removeBgBatchHelpers';

const CHECKER_THUMB_STYLE = {
  backgroundImage:
    'linear-gradient(45deg, rgba(148,163,184,0.28) 25%, transparent 25%), linear-gradient(-45deg, rgba(148,163,184,0.28) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(148,163,184,0.28) 75%), linear-gradient(-45deg, transparent 75%, rgba(148,163,184,0.28) 75%)',
  backgroundSize: '10px 10px',
  backgroundPosition: '0 0, 0 5px, 5px -5px, -5px 0',
};

export interface RemoveBgFileListProps {
  items: readonly RemoveBgQueueItem[];
  disabled: boolean;
  showPerFileDownload: boolean;
  onRemove: (id: string) => void;
}

export function RemoveBgFileList({
  items,
  disabled,
  showPerFileDownload,
  onRemove,
}: RemoveBgFileListProps) {
  const { t } = useI18n();

  if (items.length === 0) return null;

  return (
    <ul
      className="divide-y overflow-hidden rounded-[var(--radius-lg)] border"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      {items.map((item) => {
        const isProcessing = item.status === 'processing';
        const isDone = item.status === 'done' && Boolean(item.outputBlob && item.outputName);
        const isError = item.status === 'error';
        const thumbUrl = item.outputPreviewUrl ?? item.inputPreviewUrl;

        const statusLabel = isProcessing
          ? t('removeBg.statusProcessing')
          : isDone
            ? t('removeBg.statusDoneShort')
            : isError
              ? t('removeBg.statusFailed')
              : t('removeBg.statusPending');

        return (
          <li
            key={item.id}
            className="space-y-[var(--space-2)] p-[var(--space-3)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="flex flex-wrap items-center gap-[var(--space-3)] sm:flex-nowrap">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border"
                style={{
                  ...(isDone ? CHECKER_THUMB_STYLE : { backgroundColor: 'var(--color-bg)' }),
                  borderColor: 'var(--color-border)',
                }}
              >
                {thumbUrl ? (
                  <img
                    src={thumbUrl}
                    alt={t('removeBg.previewAltItem').replace('{name}', item.file.name)}
                    className="h-full w-full object-contain"
                  />
                ) : isProcessing ? (
                  <Loader2
                    size={16}
                    strokeWidth={2}
                    className="animate-spin"
                    style={{ color: 'var(--color-accent)' }}
                    aria-hidden="true"
                  />
                ) : isError ? (
                  <AlertCircle
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-error)' }}
                    aria-hidden="true"
                  />
                ) : isDone ? (
                  <CheckCircle2
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-success)' }}
                    aria-hidden="true"
                  />
                ) : (
                  <ImageIcon
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className="truncate font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {showPerFileDownload && item.outputName ? item.outputName : item.file.name}
                </p>
                <p
                  className="mt-0.5 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {formatFileSize(
                    showPerFileDownload && item.outputBlob ? item.outputBlob.size : item.file.size
                  )}
                  {item.width && item.height && (
                    <>
                      {' · '}
                      {item.width}×{item.height} px
                    </>
                  )}
                  {' · '}
                  <span
                    style={{
                      color: isError
                        ? 'var(--color-error)'
                        : isDone
                          ? 'var(--color-success)'
                          : isProcessing
                            ? 'var(--color-accent)'
                            : undefined,
                    }}
                  >
                    {statusLabel}
                  </span>
                </p>

                {isProcessing && (
                  <div
                    className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full"
                    style={{ backgroundColor: 'var(--color-bg)' }}
                    role="progressbar"
                    aria-valuenow={item.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-150"
                      style={{
                        width: `${Math.max(3, Math.min(100, item.progress))}%`,
                        backgroundColor: 'var(--color-accent)',
                      }}
                    />
                  </div>
                )}

                {item.error && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {item.error}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {showPerFileDownload && item.outputBlob && item.outputName && (
                  <DownloadButton
                    blob={item.outputBlob}
                    filename={item.outputName}
                    label={t('downloadButton.label')}
                    variant="secondary"
                    className="!min-h-[44px] !w-auto !px-3 !py-1.5"
                  />
                )}
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  disabled={disabled}
                  aria-label={t('removeBg.removeAria').replace('{name}', item.file.name)}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                  style={{
                    color: 'var(--color-text-muted)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <X size={17} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
