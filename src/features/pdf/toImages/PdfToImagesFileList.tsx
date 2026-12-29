import { AlertCircle, FileText, Loader2, X } from 'lucide-react';
import { PdfPasswordPrompt } from '../../../components/PdfPasswordPrompt';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';

export interface PdfToImagesItem {
  id: string;
  file: File;
  pageCount: number | null;
  thumbnailUrl: string | null;
  metaLoading: boolean;
  metaError: string | null;
  needsPassword: boolean;
  passwordError: string | null;
  password?: string;
}

export interface PdfToImagesFileListProps {
  items: readonly PdfToImagesItem[];
  disabled: boolean;
  onUnlock: (id: string, file: File, password: string) => void;
  onRemove: (id: string) => void;
}

export function PdfToImagesFileList({
  items,
  disabled,
  onUnlock,
  onRemove,
}: PdfToImagesFileListProps) {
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
      {items.map((item) => (
        <li
          key={item.id}
          className="space-y-[var(--space-2)] p-[var(--space-3)]"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <div className="flex items-center gap-[var(--space-3)]">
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
                  src={thumbnailUrlFor(item.thumbnailUrl)}
                  alt={t('pdfToImages.previewAlt').replace('{name}', item.file.name)}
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
                {item.file.name}
              </p>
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
                      ? t('pdfToImages.pageSingular')
                      : t('pdfToImages.pagePlural')}
                  </>
                )}
              </p>
              {item.metaError && (
                <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                  {item.metaError}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => onRemove(item.id)}
              disabled={disabled}
              aria-label={t('pdfToImages.removeAria').replace('{name}', item.file.name)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30"
              style={{
                color: 'var(--color-text-muted)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <X size={17} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          {item.needsPassword && (
            <PdfPasswordPrompt
              error={item.passwordError}
              busy={item.metaLoading}
              note={t('pdfToImages.passwordNote')}
              onSubmit={(pwd) => onUnlock(item.id, item.file, pwd)}
            />
          )}
        </li>
      ))}
    </ul>
  );
}

function thumbnailUrlFor(url: string): string {
  return url;
}
