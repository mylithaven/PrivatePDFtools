import { AlertTriangle, FilePlus2, FolderPlus } from 'lucide-react';
import { useId, useRef, type ChangeEvent } from 'react';
import { useI18n } from '../../../i18n';
import type { AddStatusMessage, PendingAddConflict } from './useZipAddFlow';

export interface ZipAddFilesPanelProps {
  targetFolder: string;
  onTargetFolderChange: (value: string) => void;
  existingFolders: readonly string[];
  onIncomingAdd: (files: FileList | null) => void;
  pendingConflict: PendingAddConflict | null;
  onReplaceExisting: () => void;
  onSkipExisting: () => void;
  onCancelConflict: () => void;
  addStatus: AddStatusMessage | null;
  disabled?: boolean;
}

export function ZipAddFilesPanel({
  targetFolder,
  onTargetFolderChange,
  existingFolders,
  onIncomingAdd,
  pendingConflict,
  onReplaceExisting,
  onSkipExisting,
  onCancelConflict,
  addStatus,
  disabled = false,
}: ZipAddFilesPanelProps) {
  const { t } = useI18n();
  const folderInputId = useId();
  const datalistId = useId();
  const filesRef = useRef<HTMLInputElement>(null);
  const folderRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    onIncomingAdd(e.target.files);
    e.target.value = '';
  };

  return (
    <div
      className="min-w-0 space-y-[var(--space-3)] rounded-[var(--radius-md)] border p-[var(--space-3)]"
      style={{
        backgroundColor: 'var(--color-bg)',
        borderColor: 'var(--color-border)',
      }}
    >
      <p
        className="flex items-center gap-1.5 font-medium"
        style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
      >
        <FilePlus2 size={14} strokeWidth={1.75} aria-hidden="true" />
        <span>{t('zipEditor.addSectionTitle')}</span>
      </p>

      <div className="min-w-0 space-y-1">
        <label
          htmlFor={folderInputId}
          className="block"
          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
        >
          {t('zipEditor.targetFolderLabel')}
        </label>
        <input
          id={folderInputId}
          type="text"
          list={datalistId}
          value={targetFolder}
          onChange={(e) => onTargetFolderChange(e.target.value)}
          placeholder={t('zipEditor.targetFolderPlaceholder')}
          disabled={disabled}
          className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
        <datalist id={datalistId}>
          {existingFolders.map((folder) => (
            <option key={folder} value={folder} />
          ))}
        </datalist>
      </div>

      <input
        ref={filesRef}
        type="file"
        multiple
        disabled={disabled}
        onChange={handleFileChange}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      />
      <input
        ref={folderRef}
        type="file"
        multiple
        disabled={disabled}
        onChange={handleFileChange}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        {...({ webkitdirectory: '', directory: '' } as Record<string, string>)}
      />

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          disabled={disabled}
          onClick={() => filesRef.current?.click()}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] border px-4 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            fontSize: 'var(--text-xs)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <FilePlus2 size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('zipEditor.addFilesBtn')}</span>
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => folderRef.current?.click()}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] border px-4 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            fontSize: 'var(--text-xs)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <FolderPlus size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('zipEditor.addFolderBtn')}</span>
        </button>
      </div>

      {pendingConflict && (
        <div
          role="alertdialog"
          aria-labelledby={`${folderInputId}-conflict-title`}
          className="space-y-2 rounded-[var(--radius-md)] border p-3"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
            fontSize: 'var(--text-xs)',
          }}
        >
          <div className="flex items-start gap-2">
            <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
            <div className="min-w-0 space-y-1">
              <p id={`${folderInputId}-conflict-title`} className="font-semibold">
                {t('zipEditor.replacePromptTitle').replace(
                  '{count}',
                  String(pendingConflict.conflicts.length)
                )}
              </p>
              <ul className="max-h-24 space-y-0.5 overflow-y-auto break-all">
                {pendingConflict.conflicts.slice(0, 6).map((item) => (
                  <li key={item.fullPath}>{item.fullPath}</li>
                ))}
                {pendingConflict.conflicts.length > 6 && (
                  <li>+{pendingConflict.conflicts.length - 6}</li>
                )}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pl-6">
            <button
              type="button"
              onClick={onReplaceExisting}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] px-3 font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-warning)',
                color: '#ffffff',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('zipEditor.replaceExistingBtn')}
            </button>
            {pendingConflict.fresh.length > 0 && (
              <button
                type="button"
                onClick={onSkipExisting}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] border px-3 font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t('zipEditor.skipExistingBtn')}
              </button>
            )}
            <button
              type="button"
              onClick={onCancelConflict}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] px-3 font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                color: 'var(--color-warning)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('dropzone.cancel')}
            </button>
          </div>
        </div>
      )}

      {addStatus && (
        <p
          role={addStatus.kind === 'error' ? 'alert' : 'status'}
          className="text-[var(--text-xs)] leading-snug"
          style={{
            color:
              addStatus.kind === 'error'
                ? 'var(--color-error)'
                : 'var(--color-text-muted)',
          }}
        >
          {addStatus.text}
        </p>
      )}
    </div>
  );
}
