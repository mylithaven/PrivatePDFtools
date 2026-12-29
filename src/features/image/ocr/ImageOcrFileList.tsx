import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Image as ImageIcon,
  Loader2,
  X,
} from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import { checkMegapixelLimit, formatFileSize } from '../../../lib';
import type { DownloadableFileItem } from '../../../lib/download';
import type { OcrResult } from '../../../services/ocrService';
import type { ConversionQueueItemStatus } from '../../convert/batchConversionHelpers';

export interface ImageOcrQueueItem {
  id: string;
  file: File;
  previewUrl: string | null;
  dimensions: { width: number; height: number } | null;
  itemStatus: ConversionQueueItemStatus;
  itemProgress: number;
  error: string | null;
  result: OcrResult | null;
}

export interface ImageOcrFileListProps {
  items: readonly ImageOcrQueueItem[];
  disabled: boolean;
  perFileDownloads: ReadonlyMap<string, DownloadableFileItem>;
  showPerFileDownload: boolean;
  onRemove: (id: string) => void;
}

export function ImageOcrFileList({
  items,
  disabled,
  perFileDownloads,
  showPerFileDownload,
  onRemove,
}: ImageOcrFileListProps) {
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
        const isNoText = item.itemStatus === 'done' && item.result && item.result.characterCount === 0;
        const isError = item.itemStatus === 'error';
        const mpWarning = item.dimensions
          ? checkMegapixelLimit(item.dimensions.width, item.dimensions.height)
          : null;

        const statusLabel =
          item.itemStatus === 'processing'
            ? item.itemProgress > 0
              ? t('imageOcr.statusProcessingPct').replace('{pct}', String(item.itemProgress))
              : t('imageOcr.statusProcessing')
            : isNoText
              ? t('imageOcr.statusNoTextBadge')
              : item.itemStatus === 'done'
                ? t('imageOcr.statusDone')
                : isError
                  ? t('imageOcr.statusFailed')
                  : t('imageOcr.statusPending');

        return (
          <li
            key={item.id}
            className="space-y-[var(--space-2)] p-[var(--space-3)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="flex flex-wrap items-center gap-[var(--space-3)] sm:flex-nowrap">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {item.previewUrl ? (
                  <img
                    src={item.previewUrl}
                    alt={item.file.name}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : item.itemStatus === 'processing' ? (
                  <Loader2
                    size={18}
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
                ) : item.itemStatus === 'done' && !isNoText ? (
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
                  {showPerFileDownload && downloadItem ? downloadItem.name : item.file.name}
                </p>
                <p
                  className="mt-0.5 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {formatFileSize(item.file.size)}
                  {item.dimensions && (
                    <>
                      {' · '}
                      {item.dimensions.width}×{item.dimensions.height}
                    </>
                  )}
                  {' · '}
                  <span
                    style={{
                      color: isError
                        ? 'var(--color-error)'
                        : isNoText
                          ? 'var(--color-warning)'
                          : item.itemStatus === 'done'
                            ? 'var(--color-success)'
                            : item.itemStatus === 'processing'
                              ? 'var(--color-accent)'
                              : undefined,
                    }}
                  >
                    {statusLabel}
                  </span>
                  {item.itemStatus === 'done' && item.result && item.result.characterCount > 0 && (
                    <>
                      {' · '}
                      {t('imageOcr.confidence').replace(
                        '{confidence}',
                        String(item.result.confidence)
                      )}
                    </>
                  )}
                </p>

                {item.itemStatus === 'processing' && (
                  <div
                    className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full"
                    style={{ backgroundColor: 'var(--color-bg)' }}
                    aria-hidden="true"
                  >
                    <div
                      className="h-full transition-all duration-150"
                      style={{
                        width: `${Math.max(4, item.itemProgress)}%`,
                        backgroundColor: 'var(--color-accent)',
                      }}
                    />
                  </div>
                )}

                {mpWarning && (
                  <p
                    className="mt-1 flex items-center gap-1 text-[var(--text-xs)]"
                    style={{ color: 'var(--color-warning)' }}
                  >
                    <AlertTriangle size={13} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                    <span>{mpWarning.message}</span>
                  </p>
                )}

                {item.error && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {item.error}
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
                  aria-label={t('imageOcr.removeAria').replace('{name}', item.file.name)}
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
