import { AlertCircle, AlertTriangle, Image as ImageIcon, Loader2, X } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import { checkMegapixelLimit, formatFileSize } from '../../../lib';
import type { MetadataImageItem } from './useImageMetadata';

export interface MetadataFileListProps {
  items: MetadataImageItem[];
  selectedId: string | null;
  disabled: boolean;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
}

export function MetadataFileList({
  items,
  selectedId,
  disabled,
  onSelect,
  onRemove,
}: MetadataFileListProps) {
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
        const isSelected = item.id === selectedId;
        const report = item.report;
        const res = item.result;
        const mpWarning =
          report && report.width > 0 && report.height > 0
            ? checkMegapixelLimit(report.width, report.height)
            : null;
        const hasMetadata =
          report !== null && (report.hasExif || report.hasGps || report.metadataChunks.length > 0);

        return (
          <li
            key={item.id}
            className="flex flex-wrap items-center gap-[var(--space-2)] p-[var(--space-3)] sm:flex-nowrap"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor:
                items.length > 1 && isSelected ? 'var(--color-accent-soft)' : 'transparent',
            }}
          >
            <button
              type="button"
              onClick={() => onSelect(item.id)}
              aria-current={items.length > 1 && isSelected ? 'true' : undefined}
              className="flex min-h-[44px] min-w-[140px] flex-1 items-center gap-[var(--space-3)] rounded-[var(--radius-sm)] text-left focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ outlineColor: 'var(--color-accent)' }}
            >
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {item.previewUrl && !item.loadError ? (
                  <img
                    src={item.previewUrl}
                    alt={item.file.name}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : item.loading ? (
                  <Loader2
                    size={16}
                    strokeWidth={2}
                    className="animate-spin"
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                ) : item.loadError ? (
                  <AlertCircle
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-error)' }}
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
                  {res ? res.name : item.file.name}
                </p>

                {res ? (
                  <p
                    className="mt-0.5 tabular-nums leading-snug"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {formatFileSize(res.originalSize)} → {formatFileSize(res.newSize)} ·{' '}
                    {res.width}×{res.height}
                    {' · '}
                    <span
                      className="font-medium"
                      style={{
                        color:
                          res.remainingReport.metadataChunks.length === 0
                            ? 'var(--color-success)'
                            : 'var(--color-warning)',
                      }}
                    >
                      {res.remainingReport.metadataChunks.length === 0
                        ? t('imageMetadata.cleanBadge')
                        : res.remainingReport.metadataChunks.join(', ')}
                    </span>
                  </p>
                ) : (
                  <p
                    className="mt-0.5 tabular-nums leading-snug"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {formatFileSize(item.file.size)}
                    {report && ` · ${report.width}×${report.height}`}
                    {report && (
                      <>
                        {' · '}
                        <span
                          className="font-medium"
                          style={{
                            color: report.hasGps
                              ? 'var(--color-warning)'
                              : hasMetadata
                                ? 'var(--color-text)'
                                : 'var(--color-success)',
                          }}
                        >
                          {report.hasGps
                            ? t('imageMetadata.gpsFound')
                            : hasMetadata
                              ? (report.metadataChunks.length === 1
                                  ? t('imageMetadata.blocksFoundOne')
                                  : t('imageMetadata.blocksFoundMany')
                                ).replace('{count}', String(report.metadataChunks.length))
                              : t('imageMetadata.noChunksFound')}
                        </span>
                      </>
                    )}
                  </p>
                )}

                {item.loading && (
                  <p className="mt-0.5 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {t('imageMetadata.loading')}
                  </p>
                )}

                {item.loadError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {item.loadError}
                  </p>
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
              </div>
            </button>

            <div className="flex shrink-0 items-center gap-1.5">
              {res && items.length > 1 && (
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
                aria-label={`${t('dropzone.removePrefix')}${item.file.name}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
                style={{
                  color: 'var(--color-text-muted)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <X size={17} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
