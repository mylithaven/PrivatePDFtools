import { AlertCircle, AlertTriangle, FileText, Loader2, X } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { PdfPasswordPrompt } from '../../../components/PdfPasswordPrompt';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { CompressPdfResult } from '../../../services/pdfService';

export interface CompressPdfItem {
  id: string;
  file: File;
  pageCount: number | null;
  thumbnailUrl: string | null;
  metaLoading: boolean;
  metaError: string | null;
  needsPassword: boolean;
  passwordError: string | null;
  password?: string;
  result: CompressPdfResult | null;
}

export interface CompressPdfFileListProps {
  items: CompressPdfItem[];
  disabled: boolean;
  isTargetMode: boolean;
  onUnlock: (id: string, file: File, password: string) => void;
  onRemove: (id: string) => void;
}

export function CompressPdfFileList({
  items,
  disabled,
  isTargetMode,
  onUnlock,
  onRemove,
}: CompressPdfFileListProps) {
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
        const pctDelta = res
          ? Math.round(
              ((res.originalSize - res.compressedSize) / Math.max(1, res.originalSize)) * 100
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
                {item.metaLoading && (
                  <Loader2
                    size={16}
                    strokeWidth={2}
                    className="animate-spin"
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                )}
                {!item.metaLoading && item.thumbnailUrl && (
                  <img
                    src={item.thumbnailUrl}
                    alt={`${t('compressPdf.previewAltPrefix')} ${item.file.name}`}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
                {!item.metaLoading && !item.thumbnailUrl && (
                  item.metaError ? (
                    <AlertCircle
                      size={18}
                      strokeWidth={1.75}
                      style={{ color: 'var(--color-error)' }}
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
                  {res ? res.name : item.file.name}
                </p>

                {res ? (
                  <p
                    className="mt-0.5 tabular-nums leading-snug"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {formatFileSize(res.originalSize)} → {formatFileSize(res.compressedSize)}
                    {' · '}
                    <span
                      className="font-medium"
                      style={{
                        color: !res.isLarger ? 'var(--color-success)' : 'var(--color-warning)',
                      }}
                    >
                      {pctDelta >= 0
                        ? `${pctDelta}% ${t('compressPdf.savedSuffix')}`
                        : `${Math.abs(pctDelta)}% ${t('compressPdf.largerSuffix')}`}
                    </span>
                    {isTargetMode && res.usedDpi && res.usedQuality !== undefined && (
                      <>
                        {' · '}
                        {res.usedDpi} DPI · q={Math.round(res.usedQuality * 100)}%
                      </>
                    )}
                  </p>
                ) : (
                  <p
                    className="mt-0.5 tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {formatFileSize(item.file.size)}
                    {item.pageCount !== null && (
                      <>
                        {' · '}
                        {item.pageCount}{' '}
                        {item.pageCount === 1
                          ? t('compressPdf.pageSingular')
                          : t('compressPdf.pagePlural')}
                      </>
                    )}
                  </p>
                )}

                {item.metaError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {item.metaError}
                  </p>
                )}

                {res && res.targetMet === false && (
                  <p
                    className="mt-1 flex items-center gap-1 text-[var(--text-xs)]"
                    style={{ color: 'var(--color-warning)' }}
                  >
                    <AlertTriangle size={13} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                    <span>
                      {t('compressPdf.targetNotMetPrefix')} ({formatFileSize(res.compressedSize)}).{' '}
                      {t('compressPdf.targetNotMetSuffix')}
                    </span>
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {res && items.length > 1 && (
                  <>
                    <DownloadButton
                      blob={res.blob}
                      filename={res.name}
                      label={t('compressPdf.downloadFile')}
                      variant={res.isLarger ? 'secondary' : 'secondary'}
                      className="!min-h-[36px] !px-3 !py-1.5 !w-auto"
                    />
                    {res.isLarger && (
                      <DownloadButton
                        blob={item.file}
                        filename={item.file.name}
                        label={t('compressPdf.downloadOriginal')}
                        variant="secondary"
                        className="!min-h-[36px] !px-3 !py-1.5 !w-auto"
                      />
                    )}
                  </>
                )}

                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  disabled={disabled}
                  aria-label={`${t('compressPdf.removeFileAriaPrefix')} ${item.file.name}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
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
                error={item.passwordError}
                busy={item.metaLoading}
                note={t('compressPdf.passwordNote')}
                onSubmit={(pwd) => onUnlock(item.id, item.file, pwd)}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}
