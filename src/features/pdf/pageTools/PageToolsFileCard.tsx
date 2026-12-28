import { AlertCircle, FileText, Loader2 } from 'lucide-react';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';

interface PageToolsFileCardProps {
  file: File;
  pageCount: number | null;
  thumbnailUrl: string | null;
  metaLoading: boolean;
  metaError: string | null;
}

export function PageToolsFileCard({
  file,
  pageCount,
  thumbnailUrl,
  metaLoading,
  metaError,
}: PageToolsFileCardProps) {
  const { t } = useI18n();

  return (
    <div
      className="flex items-center gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div
        className="flex h-16 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        {metaLoading && (
          <Loader2
            size={16}
            strokeWidth={2}
            className="animate-spin"
            style={{ color: 'var(--color-text-muted)' }}
            aria-hidden="true"
          />
        )}
        {!metaLoading && thumbnailUrl && (
          <img
            src={thumbnailUrl}
            alt={t('pageTools.previewAlt').replace('{name}', file.name)}
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
        )}
        {!metaLoading && !thumbnailUrl && (
          metaError ? (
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
          {file.name}
        </p>
        <p
          className="mt-0.5 tabular-nums"
          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
        >
          {formatFileSize(file.size)}
          {pageCount !== null && (
            <>
              {' · '}
              {pageCount} {t(pageCount === 1 ? 'pageTools.pageSingular' : 'pageTools.pagePlural')}
            </>
          )}
        </p>
        {metaError && (
          <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
            {metaError}
          </p>
        )}
      </div>
    </div>
  );
}
