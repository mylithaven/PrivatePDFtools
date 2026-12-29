import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Loader2,
  Lock,
  X,
} from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { PdfPasswordPrompt } from '../../../components/PdfPasswordPrompt';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { DownloadableFileItem } from '../../../lib/download';
import { isLargePdfForOcr, type PdfOcrQueueItem } from './scannedPdfOcrConfig';

export interface ScannedPdfFileListProps {
  items: readonly PdfOcrQueueItem[];
  disabled: boolean;
  perFileDownloads: ReadonlyMap<string, DownloadableFileItem>;
  showPerFileDownload: boolean;
  onUnlock: (id: string, file: File, password: string) => void;
  onRemove: (id: string) => void;
}

export function ScannedPdfFileList({
  items,
  disabled,
  perFileDownloads,
  showPerFileDownload,
  onUnlock,
  onRemove,
}: ScannedPdfFileListProps) {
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
        const isLarge = isLargePdfForOcr(item.pageCount);
        const isProcessing = item.status === 'processing';
        const isError = Boolean(item.metaError) || item.status === 'error';
        const displayError = item.metaError ?? item.error;

        let statusLabel = t('pdfOcr.statusPending');
        if (item.needsPassword) {
          statusLabel = t('pdfOcr.statusLocked');
        } else if (isProcessing) {
          if (item.phase === 'rendering' && item.pageNumber && item.totalPages) {
            statusLabel = t('pdfOcr.statusRenderingPage')
              .replace('{page}', String(item.pageNumber))
              .replace('{total}', String(item.totalPages));
          } else if (item.phase === 'recognizing' && item.pageNumber && item.totalPages) {
            statusLabel = t('pdfOcr.statusRecognizingPage')
              .replace('{page}', String(item.pageNumber))
              .replace('{total}', String(item.totalPages))
              .replace('{pct}', String(item.pageProgress));
          } else {
            statusLabel = t('pdfOcr.statusProcessing');
          }
        } else if (item.status === 'done') {
          statusLabel = t('pdfOcr.statusDone');
        } else if (item.status === 'empty') {
          statusLabel = t('pdfOcr.statusNoTextBadge');
        } else if (isError) {
          statusLabel = t('pdfOcr.statusFailed');
        }

        const barPct =
          isProcessing && item.totalPages && item.pageNumber
            ? Math.max(
                2,
                Math.min(
                  100,
                  Math.round(
                    (((item.pageNumber - 1) + (item.phase === 'recognizing' ? item.pageProgress / 100 : 0)) /
                      item.totalPages) *
                      100
                  )
                )
              )
            : 0;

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
                {(item.metaLoading || isProcessing) && (
                  <Loader2
                    size={16}
                    strokeWidth={2}
                    className="animate-spin"
                    style={{ color: 'var(--color-accent)' }}
                    aria-hidden="true"
                  />
                )}
                {!item.metaLoading && !isProcessing && item.thumbnailUrl && (
                  <img
                    src={item.thumbnailUrl}
                    alt={t('pdfOcr.previewAlt').replace('{name}', item.file.name)}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
                {!item.metaLoading && !isProcessing && !item.thumbnailUrl && (
                  isError ? (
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
                  ) : item.status === 'done' ? (
                    <CheckCircle2
                      size={18}
                      strokeWidth={1.75}
                      style={{ color: 'var(--color-success)' }}
                      aria-hidden="true"
                    />
                  ) : item.status === 'empty' ? (
                    <AlertTriangle
                      size={16}
                      strokeWidth={1.75}
                      style={{ color: 'var(--color-warning)' }}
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
                      {t(item.pageCount === 1 ? 'pdfOcr.pageSingular' : 'pdfOcr.pagePlural')}
                    </>
                  )}
                  {' · '}
                  <span
                    style={{
                      color: isError
                        ? 'var(--color-error)'
                        : item.status === 'empty'
                          ? 'var(--color-warning)'
                          : item.status === 'done'
                            ? 'var(--color-success)'
                            : item.needsPassword || isProcessing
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
                    aria-valuenow={barPct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-150"
                      style={{
                        width: `${barPct}%`,
                        backgroundColor: 'var(--color-accent)',
                      }}
                    />
                  </div>
                )}

                {isLarge && !isError && (
                  <p
                    className="mt-1 flex items-start gap-1 text-[var(--text-xs)] leading-snug"
                    style={{ color: 'var(--color-warning)' }}
                  >
                    <AlertTriangle size={13} strokeWidth={2} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      {t('pdfOcr.largePdfWarning').replace('{count}', String(item.pageCount))}
                    </span>
                  </p>
                )}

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
                  aria-label={t('pdfOcr.removeAria').replace('{name}', item.file.name)}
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
                note={t('pdfOcr.passwordNote')}
                onSubmit={(pwd) => onUnlock(item.id, item.file, pwd)}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}
