import { FilePlus2, GitCommitHorizontal, RefreshCw, Trash2 } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { ZipChangeList } from './zipAddAndPatterns';

export interface ZipChangesPanelProps {
  changes: ZipChangeList;
}

export function ZipChangesPanel({ changes }: ZipChangesPanelProps) {
  const { t } = useI18n();
  const totalChanges =
    changes.removed.length + changes.added.length + changes.replaced.length;

  return (
    <div
      className="min-w-0 space-y-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)]"
      style={{
        backgroundColor: 'var(--color-bg)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p
          className="flex items-center gap-1.5 font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
        >
          <GitCommitHorizontal size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('zipEditor.changesTitle')}</span>
        </p>

        {totalChanges > 0 && (
          <p
            className="tabular-nums"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
          >
            {changes.removed.length} {t('zipEditor.changesRemovedWord')}
            {' · '}
            {changes.added.length} {t('zipEditor.changesAddedWord')}
            {changes.replaced.length > 0 && (
              <>
                {' · '}
                {changes.replaced.length} {t('zipEditor.changesReplacedWord')}
              </>
            )}
          </p>
        )}
      </div>

      {totalChanges === 0 ? (
        <p
          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
        >
          {t('zipEditor.changesEmpty')}
        </p>
      ) : (
        <ul
          aria-label={t('zipEditor.changesTitle')}
          className="max-h-[220px] divide-y overflow-y-auto rounded-[var(--radius-md)] border"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          {changes.removed.map((path) => (
            <li
              key={`rem-${path}`}
              className="flex min-w-0 items-center gap-2 px-3 py-2 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                color: 'var(--color-error)',
                borderColor: 'var(--color-border)',
              }}
            >
              <Trash2 size={13} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              <span className="min-w-0 flex-1 break-all">{path}</span>
              <span className="shrink-0 font-medium">{t('zipEditor.changesRemovedWord')}</span>
            </li>
          ))}

          {changes.added.map((path) => (
            <li
              key={`add-${path}`}
              className="flex min-w-0 items-center gap-2 px-3 py-2 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-success-soft)',
                color: 'var(--color-success)',
                borderColor: 'var(--color-border)',
              }}
            >
              <FilePlus2 size={13} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              <span className="min-w-0 flex-1 break-all">{path}</span>
              <span className="shrink-0 font-medium">{t('zipEditor.changesAddedWord')}</span>
            </li>
          ))}

          {changes.replaced.map((path) => (
            <li
              key={`rep-${path}`}
              className="flex min-w-0 items-center gap-2 px-3 py-2 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                color: 'var(--color-warning)',
                borderColor: 'var(--color-border)',
              }}
            >
              <RefreshCw size={13} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              <span className="min-w-0 flex-1 break-all">{path}</span>
              <span className="shrink-0 font-medium">{t('zipEditor.changesReplacedWord')}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
