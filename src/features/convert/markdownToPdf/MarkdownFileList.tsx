import { AlertCircle, CheckCircle2, FileText, Loader2, X } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { MarkdownToPdfResult } from '../../../services/markdownToPdfService';
import type { ConversionQueueItemStatus } from '../batchConversionHelpers';

export interface MarkdownQueueItem {
  id: string;
  file: File;
  itemStatus: ConversionQueueItemStatus;
  error: string | null;
  result: MarkdownToPdfResult | null;
}

export interface MarkdownFileListProps {
  items: readonly MarkdownQueueItem[];
  disabled: boolean;
  showPerFileDownload: boolean;
  onRemove: (id: string) => void;
}

export function MarkdownFileList({
  items,
  disabled,
  showPerFileDownload,
  onRemove,
}: MarkdownFileListProps) {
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
        const res = item.result;
        const statusLabel =
          item.itemStatus === 'processing'
            ? t('markdownToPdf.actionExporting')
            : item.itemStatus === 'done'
              ? t('markdownToPdf.statusDone')
              : item.itemStatus === 'error'
                ? t('markdownToPdf.statusFailed')
                : t('markdownToPdf.statusPending');

        return (
          <li
            key={item.id}
            className="space-y-[var(--space-2)] p-[var(--space-3)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="flex flex-wrap items-center gap-[var(--space-3)] sm:flex-nowrap">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {item.itemStatus === 'processing' ? (
                  <Loader2
                    size={16}
                    strokeWidth={2}
                    className="animate-spin"
                    style={{ color: 'var(--color-accent)' }}
                    aria-hidden="true"
                  />
                ) : item.itemStatus === 'error' ? (
                  <AlertCircle
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-error)' }}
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
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className="truncate font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {res ? res.name : item.file.name}
                </p>
                <p
                  className="mt-0.5 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {formatFileSize(res ? res.blob.size : item.file.size)}
                  {res && (
                    <>
                      {' · '}
                      {res.pageCount}{' '}
                      {t(
                        res.pageCount === 1
                          ? 'markdownToPdf.pageSingular'
                          : 'markdownToPdf.pagePlural'
                      )}
                    </>
                  )}
                  {' · '}
                  <span
                    style={{
                      color:
                        item.itemStatus === 'error'
                          ? 'var(--color-error)'
                          : item.itemStatus === 'done'
                            ? 'var(--color-success)'
                            : undefined,
                    }}
                  >
                    {statusLabel}
                  </span>
                </p>
                {item.error && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {item.error}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {res && showPerFileDownload && (
                  <DownloadButton
                    blob={res.blob}
                    filename={res.name}
                    label={t('downloadButton.label')}
                    variant="secondary"
                    className="!min-h-[44px] !px-3 !py-1.5 !w-auto"
                  />
                )}
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  disabled={disabled}
                  aria-label={t('markdownToPdf.removeAria').replace('{name}', item.file.name)}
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
