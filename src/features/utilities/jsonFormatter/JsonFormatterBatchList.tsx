import { AlertCircle, CheckCircle2, FileJson, X } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';
import type { JsonBatchAction, JsonErrorInfo } from './jsonFormatterUtils';

export interface JsonBatchItem {
  id: string;
  file: File;
  status: 'pending' | 'valid' | 'invalid';
  error: JsonErrorInfo | null;
  outputName: string | null;
  outputBlob: Blob | null;
}

export interface JsonFormatterBatchListProps {
  items: readonly JsonBatchItem[];
  action: JsonBatchAction;
  isProcessing: boolean;
  onRemove: (id: string) => void;
}

export function JsonFormatterBatchList({
  items,
  action,
  isProcessing,
  onRemove,
}: JsonFormatterBatchListProps) {
  const { t } = useI18n();

  return (
    <ul className="space-y-2" aria-label={t('jsonFormatter.batch.listAria')}>
      {items.map((item) => (
        <li
          key={item.id}
          className="flex items-center gap-3 rounded-[var(--radius-md)] border p-3"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: item.status === 'invalid' ? 'var(--color-error)' : 'var(--color-border)',
          }}
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
            style={{
              backgroundColor:
                item.status === 'valid'
                  ? 'var(--color-success-soft)'
                  : item.status === 'invalid'
                    ? 'var(--color-error-soft)'
                    : 'var(--color-bg)',
              color:
                item.status === 'valid'
                  ? 'var(--color-success)'
                  : item.status === 'invalid'
                    ? 'var(--color-error)'
                    : 'var(--color-text-muted)',
            }}
            aria-hidden="true"
          >
            {item.status === 'valid' ? (
              <CheckCircle2 size={16} />
            ) : item.status === 'invalid' ? (
              <AlertCircle size={16} />
            ) : (
              <FileJson size={16} />
            )}
          </span>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
              {item.file.name}
            </p>
            <p
              className="text-[var(--text-xs)] tabular-nums"
              style={{
                color:
                  item.status === 'invalid'
                    ? 'var(--color-error)'
                    : item.status === 'valid'
                      ? 'var(--color-success)'
                      : 'var(--color-text-muted)',
              }}
            >
              {item.status === 'pending' && formatFileSize(item.file.size)}
              {item.status === 'valid' &&
                `${t('jsonFormatter.status.valid')} · ${formatFileSize(item.outputBlob?.size ?? item.file.size)}`}
              {item.status === 'invalid' && item.error && (
                <>
                  {item.error.line !== null
                    ? item.error.column !== null
                      ? t('jsonFormatter.status.invalidLineCol')
                          .replace('{line}', String(item.error.line))
                          .replace('{col}', String(item.error.column))
                      : t('jsonFormatter.status.invalidLine').replace('{line}', String(item.error.line))
                    : t('jsonFormatter.status.invalid')}
                  {' — '}
                  {item.error.message}
                </>
              )}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {action !== 'validate' && item.status === 'valid' && item.outputBlob && item.outputName && (
              <DownloadButton
                blob={item.outputBlob}
                filename={item.outputName}
                label={t('jsonFormatter.download')}
                variant="secondary"
              />
            )}
            <button
              type="button"
              disabled={isProcessing}
              onClick={() => onRemove(item.id)}
              aria-label={t('jsonFormatter.batch.removeAria').replace('{name}', item.file.name)}
              className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border transition-colors hover:border-[var(--color-error)] hover:text-[var(--color-error)] disabled:opacity-45"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
