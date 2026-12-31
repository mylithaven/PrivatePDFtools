import { AlertCircle, AlertTriangle, Mail, X } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { EmailHeaderAnalysis } from './emailHeaderParser';

export interface EmailHeaderFileItem {
  id: string;
  file: File;
  rawText: string;
  analysis: EmailHeaderAnalysis | null;
  error: string | null;
}

export interface EmailHeaderFileListProps {
  items: readonly EmailHeaderFileItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
}

export function EmailHeaderFileList({
  items,
  selectedId,
  onSelect,
  onRemove,
}: EmailHeaderFileListProps) {
  const { t } = useI18n();

  if (items.length === 0) return null;

  return (
    <div className="space-y-[var(--space-2)]">
      <p
        className="text-[var(--text-xs)] font-semibold"
        style={{ color: 'var(--color-text-muted)' }}
      >
        {t('emailHeader.batchSummary').replace('{count}', String(items.length))}
      </p>
      <ul className="space-y-2" aria-label={t('emailHeader.batchListAria')}>
        {items.map((item) => {
          const active = item.id === selectedId;
          const hopCount = item.analysis?.receivedHops.length ?? 0;
          const mismatch = Boolean(item.analysis?.replyToDomainMismatch);

          return (
            <li
              key={item.id}
              className="flex items-center gap-2 rounded-[var(--radius-md)] border p-2 transition-colors"
              style={{
                backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-surface)',
                borderColor: item.error
                  ? 'var(--color-error)'
                  : active
                    ? 'var(--color-accent)'
                    : 'var(--color-border)',
              }}
            >
              <button
                type="button"
                onClick={() => onSelect(item.id)}
                aria-pressed={active}
                className="flex min-h-[44px] min-w-0 flex-1 items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ outlineColor: 'var(--color-accent)' }}
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
                  style={{
                    backgroundColor: item.error ? 'var(--color-error-soft)' : 'var(--color-bg)',
                    color: item.error
                      ? 'var(--color-error)'
                      : active
                        ? 'var(--color-accent)'
                        : 'var(--color-text-muted)',
                  }}
                  aria-hidden="true"
                >
                  {item.error ? <AlertCircle size={15} /> : <Mail size={15} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className="truncate text-[var(--text-sm)] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {item.file.name}
                  </p>
                  <p
                    className="truncate text-[var(--text-xs)]"
                    style={{ color: item.error ? 'var(--color-error)' : 'var(--color-text-muted)' }}
                  >
                    {item.error
                      ? item.error
                      : `${item.analysis?.from ?? '—'} · ${t('emailHeader.batchHopCount').replace(
                          '{count}',
                          String(hopCount)
                        )}`}
                  </p>
                </div>
                {mismatch && (
                  <AlertTriangle
                    size={15}
                    className="shrink-0"
                    style={{ color: 'var(--color-warning)' }}
                    aria-label={t('emailHeader.replyToWarningPrefix')}
                  />
                )}
              </button>

              <button
                type="button"
                onClick={() => onRemove(item.id)}
                aria-label={t('emailHeader.removeAria').replace('{name}', item.file.name)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border transition-colors hover:border-[var(--color-error)] hover:text-[var(--color-error)] focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-muted)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <X size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
