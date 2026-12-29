import { AlertCircle, CheckCircle2, FileText, Loader2, Lock, X } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { PdfPasswordPrompt } from '../../../components/PdfPasswordPrompt';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { LockPdfResult } from '../../../services/lockPdfService';

export interface LockPdfQueueItem {
  id: string;
  file: File;
  encryptedState: 'checking' | 'yes' | 'no' | 'error';
  pageCount: number | null;
  metaError: string | null;
  needsCurrentPassword: boolean;
  verifyingPassword: boolean;
  passwordError: string | null;
  /** Held strictly in memory for already-encrypted files until lock finishes or resets. */
  currentPassword?: string;
  result: LockPdfResult | null;
  itemError: string | null;
}

export interface LockPdfFileListProps {
  items: readonly LockPdfQueueItem[];
  disabled: boolean;
  onVerifyCurrentPassword: (id: string, file: File, password: string) => void;
  onRemove: (id: string) => void;
}

export function LockPdfFileList({
  items,
  disabled,
  onVerifyCurrentPassword,
  onRemove,
}: LockPdfFileListProps) {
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
        return (
          <li
            key={item.id}
            className="space-y-[var(--space-2)] p-[var(--space-3)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="flex flex-wrap items-center gap-[var(--space-3)] sm:flex-nowrap">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {item.encryptedState === 'checking' || item.verifyingPassword ? (
                  <Loader2
                    size={16}
                    strokeWidth={2}
                    className="animate-spin"
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                ) : item.metaError || item.itemError ? (
                  <AlertCircle
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-error)' }}
                    aria-hidden="true"
                  />
                ) : res ? (
                  <Lock
                    size={17}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-success)' }}
                    aria-hidden="true"
                  />
                ) : item.encryptedState === 'yes' && !item.needsCurrentPassword ? (
                  <CheckCircle2
                    size={17}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-success)' }}
                    aria-hidden="true"
                  />
                ) : (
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
                  {item.encryptedState === 'checking' && ` · ${t('lockPdf.statusChecking')}`}
                  {item.encryptedState === 'yes' &&
                    item.needsCurrentPassword &&
                    ` · ${t('lockPdf.statusEncrypted')}`}
                  {item.encryptedState === 'yes' &&
                    !item.needsCurrentPassword &&
                    ` · ${t('lockPdf.currentPasswordVerified')}`}
                  {item.pageCount !== null &&
                    item.pageCount > 0 &&
                    ` · ${item.pageCount} ${
                      item.pageCount === 1
                        ? t('lockPdf.pageSingular')
                        : t('lockPdf.pagePlural')
                    }`}
                  {res && ` · ${t('lockPdf.statusItemLocked')}`}
                </p>

                {item.metaError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {item.metaError}
                  </p>
                )}
                {item.itemError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {item.itemError}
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
                  aria-label={t('lockPdf.removeAria').replace('{name}', item.file.name)}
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

            {item.needsCurrentPassword && (
              <PdfPasswordPrompt
                error={item.passwordError}
                busy={item.verifyingPassword}
                note={t('lockPdf.perFileCurrentPasswordNote')}
                onSubmit={(pwd) => onVerifyCurrentPassword(item.id, item.file, pwd)}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}
