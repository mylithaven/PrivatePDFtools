import { AlertTriangle, X } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import { checkMegapixelLimit, formatFileSize } from '../../../lib';
import type { CompressImageItem } from './useImageCompress';

export interface ImageCompressFileListProps {
  items: CompressImageItem[];
  disabled: boolean;
  isTargetMode: boolean;
  onRemove: (id: string) => void;
}

export function ImageCompressFileList({
  items,
  disabled,
  isTargetMode,
  onRemove,
}: ImageCompressFileListProps) {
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
        const mpWarning =
          item.width && item.height ? checkMegapixelLimit(item.width, item.height) : null;

        return (
          <li
            key={item.id}
            className="flex flex-wrap items-center gap-[var(--space-3)] p-[var(--space-3)] sm:flex-nowrap"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div
              className="h-14 w-14 shrink-0 overflow-hidden rounded-[var(--radius-sm)] border"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
              }}
            >
              <img
                src={item.previewUrl}
                alt={item.file.name}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="min-w-[140px] flex-1">
              <p
                className="truncate font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                {res ? res.name : item.file.name}
              </p>

              {res ? (
                <>
                  <p
                    className="mt-0.5 tabular-nums leading-snug"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {formatFileSize(res.originalSize)} → {formatFileSize(res.newSize)}
                    {' · '}
                    <span
                      className="font-medium"
                      style={{
                        color:
                          res.savedPercent >= 0 ? 'var(--color-success)' : 'var(--color-warning)',
                      }}
                    >
                      {res.savedPercent >= 0
                        ? `${res.savedPercent}% ${t('imageCompress.savedSuffix')}`
                        : `${Math.abs(res.savedPercent)}% ${t('imageCompress.largerSuffix')}`}
                    </span>
                    {' · '}
                    {res.width}×{res.height}
                    {res.usedQuality !== undefined && isTargetMode && (
                      <>
                        {' · '}
                        q={Math.round(res.usedQuality * 100)}%
                      </>
                    )}
                  </p>
                  {res.targetMet === false && (
                    <p
                      className="mt-1 flex items-center gap-1 text-[var(--text-xs)]"
                      style={{ color: 'var(--color-warning)' }}
                    >
                      <AlertTriangle
                        size={13}
                        strokeWidth={1.75}
                        className="shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {t('imageCompress.targetNotMetPrefix')} ({formatFileSize(res.newSize)}).{' '}
                        {t('imageCompress.targetNotMetSuffix')}
                      </span>
                    </p>
                  )}
                </>
              ) : (
                <p
                  className="mt-0.5 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {formatFileSize(item.file.size)}
                  {item.width && item.height && (
                    <>
                      {' · '}
                      {item.width}×{item.height}
                    </>
                  )}
                </p>
              )}

              {mpWarning && (
                <p
                  className="mt-1 flex items-center gap-1 text-[var(--text-xs)]"
                  style={{ color: 'var(--color-warning)' }}
                >
                  <AlertTriangle
                    size={13}
                    strokeWidth={1.75}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span>{mpWarning.message}</span>
                </p>
              )}
            </div>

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
                aria-label={`${t('imageCompress.removePrefix')} ${item.file.name}`}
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
