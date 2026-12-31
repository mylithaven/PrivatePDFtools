import { AlertCircle, FileText, Loader2, X } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { PdfPasswordPrompt } from '../../../components/PdfPasswordPrompt';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { PdfOutputFile } from '../../../services/pdfService';

export interface PageToolsQueueItem {
  id: string;
  file: File;
  pageCount: number | null;
  thumbnailUrl: string | null;
  metaLoading: boolean;
  metaError: string | null;
  needsPassword: boolean;
  passwordError: string | null;
  password?: string;
  result: PdfOutputFile | null;
  processError: string | null;
}

export interface PageToolsQueueListProps {
  items: readonly PageToolsQueueItem[];
  disabled: boolean;
  showRemove: boolean;
  onRemove: (id: string) => void;
  onUnlock: (id: string, file: File, password: string) => void;
}

export function PageToolsQueueList({
  items,
  disabled,
  showRemove,
  onRemove,
  onUnlock,
}: PageToolsQueueListProps) {
  const { t } = useI18n();

  return (
    <ul className="space-y-[var(--space-3)]" aria-label={t('pageTools.queueAria')}>
      {items.map((item) => (
        <li
          key={item.id}
          className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor:
              item.metaError || item.processError ? 'var(--color-error)' : 'var(--color-border)',
          }}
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
                  src={item.thumbnailUrl}
                  alt={t('pageTools.previewAlt').replace('{name}', item.file.name)}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              )}
              {!item.metaLoading && !item.thumbnailUrl && (
                item.metaError || item.processError ? (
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
                    {t(item.pageCount === 1 ? 'pageTools.pageSingular' : 'pageTools.pagePlural')}
                  </>
                )}
                {item.result && (
                  <>
                    {' · '}
                    <span style={{ color: 'var(--color-success)' }}>
                      {item.result.name} ({formatFileSize(item.result.blob.size)})
                    </span>
                  </>
                )}
              </p>
              {(item.metaError || item.processError) && (
                <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                  {item.processError ?? item.metaError}
                </p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {item.result && items.length > 1 && (
                <DownloadButton
                  blob={item.result.blob}
                  filename={item.result.name}
                  label={t('pageTools.downloadOne')}
                  variant="secondary"
                />
              )}
              {showRemove && (
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => onRemove(item.id)}
                  aria-label={t('pageTools.removeAria').replace('{name}', item.file.name)}
                  className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border transition-colors hover:border-[var(--color-error)] hover:text-[var(--color-error)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-45"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-muted)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <X size={16} strokeWidth={1.75} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {item.needsPassword && (
            <PdfPasswordPrompt
              error={item.passwordError}
              busy={item.metaLoading}
              note={t('pageTools.passwordNote')}
              onSubmit={(pwd) => onUnlock(item.id, item.file, pwd)}
            />
          )}
        </li>
      ))}
    </ul>
  );
}
