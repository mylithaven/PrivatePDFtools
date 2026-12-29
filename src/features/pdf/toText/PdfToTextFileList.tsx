import { AlertCircle, CheckCircle2, FileText, Loader2, Lock, X } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { PdfPasswordPrompt } from '../../../components/PdfPasswordPrompt';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { DownloadableFileItem } from '../../../lib/download';
import type { PdfToTextQueueItem } from './runPdfToTextBatch';

export interface PdfToTextFileListProps {
  items: readonly PdfToTextQueueItem[];
  disabled: boolean;
  perFileDownloads: ReadonlyMap<string, DownloadableFileItem>;
  showPerFileDownload: boolean;
  onUnlock: (id: string, file: File, password: string) => void;
  onRemove: (id: string) => void;
}

export function PdfToTextFileList({
  items,
  disabled,
  perFileDownloads,
  showPerFileDownload,
  onUnlock,
  onRemove,
}: PdfToTextFileListProps) {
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
        const downloadItem = perFileDownloads.get(item.id);
        const statusLabel = item.needsPassword
          ? t('pdfToText.statusLocked')
          : item.itemStatus === 'processing'
            ? t('pdfToText.actionExtracting')
            : item.itemStatus === 'done'
              ? t('pdfToText.statusDone')
              : item.itemStatus === 'error' || item.metaError
                ? t('pdfToText.statusFailed')
                : t('pdfToText.statusPending');

        const displayError = item.metaError ?? item.error;
        const isErrorState = Boolean(item.metaError) || item.itemStatus === 'error';

        return (
          <li
            key={item.id}
            className="space-y-[var(--space-2)] p-[var(--space-3)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="flex flex-wrap items-center gap-[var(--space-3)] sm:flex-nowrap">
              <div
                className="flex h-16 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {(item.metaLoading || item.itemStatus === 'processing') && (
                  <Loader2
                    size={16}
                    strokeWidth={2}
                    className="animate-spin"
                    style={{ color: 'var(--color-accent)' }}
                    aria-hidden="true"
                  />
                )}
                {!item.metaLoading && item.itemStatus !== 'processing' && item.thumbnailUrl && (
                  <img
                    src={item.thumbnailUrl}
                    alt={t('pdfToText.previewAlt').replace('{name}', item.file.name)}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
                {!item.metaLoading && item.itemStatus !== 'processing' && !item.thumbnailUrl && (
                  isErrorState ? (
                    <AlertCircle
                      size={18}
                      strokeWidth={1.75}
                      style={{ color: 'var(--color-error)' }}
                      aria-hidden="true"
                    />
                  ) : item.needsPassword ? (
                    <Lock
                      size={16}
                      strokeWidth={1.75}
                      style={{ color: 'var(--color-accent)' }}
                      aria-hidden="true"
                    />
                  ) : item.itemStatus === 'done' ? (
                    <CheckCircle2
                      size={18}
                      strokeWidth={1.75}
                      style={{ color: 'var(--color-success)' }}
                      aria-hidden="true"
                    />
                  ) : (
                    <FileText
                      size={18}
                      strokeWidth={1.75}
                      style={{ color: 'var(--color-text-muted)' }}
                      aria-hidden="true"
                    />
                  )
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className="truncate font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {showPerFileDownload && downloadItem ? downloadItem.name : item.file.name}
                </p>
                <p
                  className="mt-0.5 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {formatFileSize(
                    showPerFileDownload && downloadItem ? downloadItem.blob.size : item.file.size
                  )}
                  {item.pageCount !== null && (
                    <>
                      {' · '}
                      {item.pageCount}{' '}
                      {t(item.pageCount === 1 ? 'pdfToText.pageSingular' : 'pdfToText.pagePlural')}
                    </>
                  )}
                  {' · '}
                  <span
                    style={{
                      color: isErrorState
                        ? 'var(--color-error)'
                        : item.itemStatus === 'done'
                          ? 'var(--color-success)'
                          : item.needsPassword
                            ? 'var(--color-accent)'
                            : undefined,
                    }}
                  >
                    {statusLabel}
                  </span>
                </p>
                {displayError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {displayError}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {showPerFileDownload && downloadItem && (
                  <DownloadButton
                    blob={downloadItem.blob}
                    filename={downloadItem.name}
                    label={t('downloadButton.label')}
                    variant="secondary"
                    className="!min-h-[44px] !w-auto !px-3 !py-1.5"
                  />
                )}
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  disabled={disabled}
                  aria-label={t('pdfToText.removeAria').replace('{name}', item.file.name)}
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

            {item.needsPassword && (
              <PdfPasswordPrompt
                fileName={item.file.name}
                error={item.passwordError}
                busy={item.metaLoading}
                note={t('pdfToText.passwordNote')}
                onSubmit={(pwd) => onUnlock(item.id, item.file, pwd)}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}
