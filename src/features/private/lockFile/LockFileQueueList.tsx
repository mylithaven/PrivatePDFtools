import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  File as FileIcon,
  Loader2,
  Lock,
  Unlock,
  X,
} from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { LockFileMode } from '../LockFileFields';
import { LARGE_LOCK_FILE_BYTES, type LockFileQueueItem } from './lockFileBatchHelpers';

export interface LockFileQueueListProps {
  items: readonly LockFileQueueItem[];
  mode: LockFileMode;
  disabled: boolean;
  showPerFileDownload: boolean;
  onContinueLargeFile: (id: string) => void;
  onRemove: (id: string) => void;
}

export function LockFileQueueList({
  items,
  mode,
  disabled,
  showPerFileDownload,
  onContinueLargeFile,
  onRemove,
}: LockFileQueueListProps) {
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
        const isLarge = item.file.size > LARGE_LOCK_FILE_BYTES;
        const awaitingConfirm = isLarge && !item.confirmedLarge;
        const isProcessing = item.status === 'processing';
        const isDone = item.status === 'done' && Boolean(item.outputBlob && item.outputName);
        const isError = item.status === 'error';

        const statusLabel = awaitingConfirm
          ? t('lockFile.largeFileConfirmPending')
          : isProcessing
            ? t('lockFile.statusProcessing')
            : isDone
              ? t('lockFile.statusDone')
              : isError
                ? t('lockFile.statusFailed')
                : t('lockFile.statusPending');

        return (
          <li
            key={item.id}
            className="space-y-[var(--space-2)] p-[var(--space-3)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="flex flex-wrap items-center gap-[var(--space-3)] sm:flex-nowrap">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {isProcessing ? (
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
                ) : item.detectedLocked ? (
                  <Lock
                    size={17}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-accent)' }}
                    aria-hidden="true"
                  />
                ) : mode === 'unlock' && item.detectedLocked === false ? (
                  <Unlock
                    size={17}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-warning)' }}
                    aria-hidden="true"
                  />
                ) : (
                  <FileIcon
                    size={17}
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
                  {item.detectedLocked === true && ` · ${t('lockFile.detectedLocked')}`}
                  {item.detectedLocked === false && ` · ${t('lockFile.detectedPlain')}`}
                  {' · '}
                  <span
                    style={{
                      color: isError
                        ? 'var(--color-error)'
                        : isDone
                          ? 'var(--color-success)'
                          : awaitingConfirm
                            ? 'var(--color-warning)'
                            : isProcessing
                              ? 'var(--color-accent)'
                              : undefined,
                    }}
                  >
                    {statusLabel}
                  </span>
                </p>

                {isDone && mode === 'unlock' && item.outputName && (
                  <p className="mt-0.5 text-[var(--text-xs)]" style={{ color: 'var(--color-success)' }}>
                    {t('lockFile.restoredAsLabel').replace('{name}', item.outputName)}
                  </p>
                )}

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
                  aria-label={t('lockFile.removeAria').replace('{name}', item.file.name)}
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

            {awaitingConfirm && (
              <div
                role="alert"
                className="space-y-2 rounded-[var(--radius-md)] border p-[var(--space-3)]"
                style={{
                  backgroundColor: 'var(--color-warning-soft)',
                  borderColor: 'var(--color-warning)',
                  color: 'var(--color-text)',
                }}
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle
                    size={16}
                    className="mt-0.5 shrink-0"
                    style={{ color: 'var(--color-warning)' }}
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5 text-[var(--text-xs)]">
                    <p className="font-semibold">
                      {t('lockFile.largeFileHeading').replace('{size}', formatFileSize(item.file.size))}
                    </p>
                    <p style={{ color: 'var(--color-text-muted)' }}>{t('lockFile.largeFileBody')}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onContinueLargeFile(item.id)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-4 text-[var(--text-xs)] font-semibold text-white"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  {t('lockFile.continueAnyway')}
                </button>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
