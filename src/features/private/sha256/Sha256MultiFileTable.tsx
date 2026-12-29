import { AlertTriangle, Check, CheckCircle2, Copy, Trash2, XCircle } from 'lucide-react';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';
import type { Sha256BatchDisplayRow } from './useSha256BatchState';

export interface Sha256MultiFileTableProps {
  rows: Sha256BatchDisplayRow[];
  hasVerifyList: boolean;
  copiedRowId: string | null;
  onConfirmLargeFile: (id: string) => void;
  onCopyRow: (id: string, hash: string) => void;
  onRemove: (id: string) => void;
}

export function Sha256MultiFileTable({
  rows,
  hasVerifyList,
  copiedRowId,
  onConfirmLargeFile,
  onCopyRow,
  onRemove,
}: Sha256MultiFileTableProps) {
  const { t } = useI18n();

  return (
    <div
      className="overflow-x-auto rounded-[var(--radius-lg)] border"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <table className="w-full min-w-[600px] border-collapse text-left">
        <thead>
          <tr
            className="border-b text-[var(--text-xs)] font-semibold"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <th scope="col" className="px-3 py-2.5">
              {t('sha256.multi.colName')}
            </th>
            <th scope="col" className="w-24 px-3 py-2.5 whitespace-nowrap">
              {t('sha256.multi.colSize')}
            </th>
            <th scope="col" className="px-3 py-2.5">
              {t('sha256.multi.colHash')}
            </th>
            {hasVerifyList && (
              <th scope="col" className="w-32 px-3 py-2.5 whitespace-nowrap">
                {t('sha256.multi.colVerify')}
              </th>
            )}
            <th scope="col" className="w-20 px-3 py-2.5 text-right whitespace-nowrap">
              <span className="sr-only">{t('sha256.multi.colActions')}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className="border-b align-top last:border-b-0"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <td className="max-w-[220px] px-3 py-3 text-[var(--text-xs)] font-medium">
                <p
                  className="break-words leading-snug"
                  style={{ color: 'var(--color-text)' }}
                >
                  {row.file.name}
                </p>
              </td>
              <td
                className="px-3 py-3 text-[var(--text-xs)] whitespace-nowrap tabular-nums"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {formatFileSize(row.file.size)}
              </td>
              <td className="px-3 py-3">
                {row.status === 'done' && row.displayedHash && (
                  <div className="flex items-start gap-2">
                    <code
                      className="min-w-0 flex-1 break-all font-mono text-[var(--text-xs)] leading-relaxed"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {row.displayedHash}
                    </code>
                    <button
                      type="button"
                      onClick={() => onCopyRow(row.id, row.displayedHash)}
                      aria-label={t('sha256.multi.copyRowAria').replace('{name}', row.file.name)}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border transition-colors"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                        color: copiedRowId === row.id ? '#15803d' : 'var(--color-text-muted)',
                      }}
                    >
                      {copiedRowId === row.id ? (
                        <Check size={14} aria-hidden="true" />
                      ) : (
                        <Copy size={14} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                )}

                {row.status === 'hashing' && (
                  <p
                    className="text-[var(--text-xs)] font-medium"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    {t('sha256.multi.statusHashing')}
                  </p>
                )}

                {row.status === 'pending' && (
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {t('sha256.multi.statusPending')}
                  </p>
                )}

                {row.status === 'awaiting_confirm' && (
                  <div className="space-y-2">
                    <p
                      className="flex items-start gap-1.5 text-[var(--text-xs)] leading-snug"
                      style={{ color: 'var(--color-warning)' }}
                    >
                      <AlertTriangle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{t('sha256.multi.largeWarning')}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => onConfirmLargeFile(row.id)}
                      className="inline-flex min-h-[36px] items-center justify-center rounded-[var(--radius-sm)] px-3 text-[var(--text-xs)] font-semibold text-white"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    >
                      {t('sha256.continueAnyway')}
                    </button>
                  </div>
                )}

                {row.status === 'error' && row.error && (
                  <p
                    role="alert"
                    className="text-[var(--text-xs)] font-medium leading-snug"
                    style={{ color: 'var(--color-error)' }}
                  >
                    {row.error}
                  </p>
                )}
              </td>

              {hasVerifyList && (
                <td className="px-3 py-3 whitespace-nowrap">
                  {row.matchStatus === 'match' && (
                    <span
                      className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-2 py-1 text-[var(--text-xs)] font-semibold"
                      style={{
                        backgroundColor: 'rgba(21, 128, 61, 0.12)',
                        color: '#15803d',
                      }}
                    >
                      <CheckCircle2 size={13} aria-hidden="true" />
                      <span>{t('sha256.multi.match')}</span>
                    </span>
                  )}
                  {row.matchStatus === 'different' && (
                    <span
                      className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-2 py-1 text-[var(--text-xs)] font-semibold"
                      style={{
                        backgroundColor: 'var(--color-error-soft)',
                        color: 'var(--color-error)',
                      }}
                    >
                      <XCircle size={13} aria-hidden="true" />
                      <span>{t('sha256.multi.different')}</span>
                    </span>
                  )}
                  {row.matchStatus === 'missing' && (
                    <span
                      className="inline-flex items-center rounded-[var(--radius-sm)] px-2 py-1 text-[var(--text-xs)] font-medium"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      {t('sha256.multi.notInList')}
                    </span>
                  )}
                </td>
              )}

              <td className="px-2 py-2 text-right">
                <button
                  type="button"
                  disabled={row.status === 'hashing'}
                  onClick={() => onRemove(row.id)}
                  aria-label={t('sha256.multi.removeRowAria').replace('{name}', row.file.name)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] transition-opacity disabled:opacity-35"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
