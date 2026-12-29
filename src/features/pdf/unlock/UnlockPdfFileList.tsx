import { AlertCircle, CheckCircle2, FileText, KeyRound, Loader2, LockOpen, X } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { PdfPasswordPrompt } from '../../../components/PdfPasswordPrompt';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { UnlockPdfResult } from '../../../services/unlockPdfService';

export interface UnlockPdfQueueItem {
  id: string;
  file: File;
  encryptedState: 'checking' | 'yes' | 'no' | 'error';
  pageCount: number | null;
  metaError: string | null;
  needsIndividualPassword: boolean;
  individualUnlocking: boolean;
  passwordError: string | null;
  result: UnlockPdfResult | null;
  itemError: string | null;
}

export interface UnlockPdfFileListProps {
  items: readonly UnlockPdfQueueItem[];
  disabled: boolean;
  onUnlockSingleItem: (id: string, file: File, password: string) => void;
  onToggleIndividualPrompt: (id: string) => void;
  onRemove: (id: string) => void;
}

export function UnlockPdfFileList({
  items,
  disabled,
  onUnlockSingleItem,
  onToggleIndividualPrompt,
  onRemove,
}: UnlockPdfFileListProps) {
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
                {item.encryptedState === 'checking' || item.individualUnlocking ? (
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
                  <LockOpen
                    size={17}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-success)' }}
                    aria-hidden="true"
                  />
                ) : item.encryptedState === 'no' ? (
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
                  {item.encryptedState === 'checking' && ` · ${t('unlockPdf.statusChecking')}`}
                  {item.encryptedState === 'yes' && !res && ` · ${t('unlockPdf.statusEncrypted')}`}
                  {item.encryptedState === 'no' &&
                    !res &&
                    ` · ${t('unlockPdf.statusNoOpenPassword')}`}
                  {item.pageCount !== null &&
                    item.pageCount > 0 &&
                    ` · ${item.pageCount} ${
                      item.pageCount === 1
                        ? t('unlockPdf.pageSingular')
                        : t('unlockPdf.pagePlural')
                    }`}
                  {res && ` · ${t('unlockPdf.statusItemUnlocked')}`}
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
                {items.length > 1 && !res && !item.metaError && item.encryptedState !== 'checking' && (
                  <button
                    type="button"
                    onClick={() => onToggleIndividualPrompt(item.id)}
                    disabled={disabled || item.individualUnlocking}
                    aria-expanded={item.needsIndividualPassword}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-45"
                    style={{
                      backgroundColor: item.needsIndividualPassword
                        ? 'var(--color-accent-subtle)'
                        : 'var(--color-bg)',
                      borderColor: item.needsIndividualPassword
                        ? 'var(--color-accent)'
                        : 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    <KeyRound size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('unlockPdf.ownPasswordButton')}</span>
                  </button>
                )}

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
                  disabled={disabled || item.individualUnlocking}
                  aria-label={t('unlockPdf.removeAria').replace('{name}', item.file.name)}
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

            {item.needsIndividualPassword && !res && (
              <PdfPasswordPrompt
                error={item.passwordError}
                busy={item.individualUnlocking}
                note={t('unlockPdf.perFilePasswordNote')}
                onSubmit={(pwd) => onUnlockSingleItem(item.id, item.file, pwd)}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}
