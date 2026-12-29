import { AlertCircle, FileText, Loader2, X } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { PdfPasswordPrompt } from '../../../components/PdfPasswordPrompt';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { PdfMetadataInfo, PdfOutputFile } from '../../../services/pdfService';
import { METADATA_FIELDS } from './MetadataFieldsPanel';

export interface MetadataPdfQueueItem {
  id: string;
  file: File;
  metadata: PdfMetadataInfo | null;
  metaLoading: boolean;
  metaError: string | null;
  needsPassword: boolean;
  passwordError: string | null;
  /** Kept strictly in browser memory until removed or reset. */
  password?: string;
  result: PdfOutputFile | null;
}

export interface MetadataFileListProps {
  items: readonly MetadataPdfQueueItem[];
  disabled: boolean;
  onUnlock: (id: string, file: File, password: string) => void;
  onRemove: (id: string) => void;
}

export function MetadataFileList({
  items,
  disabled,
  onUnlock,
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
        const res = item.result;
        const foundCount = item.metadata
          ? METADATA_FIELDS.filter((field) => Boolean(item.metadata?.[field.id])).length
          : null;

        return (
          <li
            key={item.id}
            className="space-y-[var(--space-2)] p-[var(--space-3)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="flex flex-wrap items-center gap-[var(--space-3)] sm:flex-nowrap">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border"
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
                {!item.metaLoading && item.metaError && (
                  <AlertCircle
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-error)' }}
                    aria-hidden="true"
                  />
                )}
                {!item.metaLoading && !item.metaError && (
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
                  {item.metadata && (
                    <>
                      {' · '}
                      {item.metadata.pageCount}{' '}
                      {t(
                        item.metadata.pageCount === 1
                          ? 'pdfMetadata.pageSingular'
                          : 'pdfMetadata.pagePlural'
                      )}
                      {foundCount !== null && (
                        <>
                          {' · '}
                          {(foundCount === 1
                            ? t('pdfMetadata.fieldsFoundOne')
                            : t('pdfMetadata.fieldsFoundMany')
                          ).replace('{count}', String(foundCount))}
                        </>
                      )}
                    </>
                  )}
                </p>
                {item.metaError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {item.metaError}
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
                  aria-label={t('pdfMetadata.removeAria').replace('{name}', item.file.name)}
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
                note={t('pdfMetadata.passwordNote')}
                onSubmit={(pwd) => onUnlock(item.id, item.file, pwd)}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}
