import { AlertCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { FileDropzone } from '../../../components/FileDropzone';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';

export interface ZipEditorDropzonePanelProps {
  file: File | null;
  pendingLargeFile: File | null;
  isOpening: boolean;
  error: string | null;
  busy: boolean;
  onFilesSelected: (files: File[]) => void;
  onConfirmLargeFile: () => void;
  onCancelLargeFile: () => void;
}

export function ZipEditorDropzonePanel({
  file,
  pendingLargeFile,
  isOpening,
  error,
  busy,
  onFilesSelected,
  onConfirmLargeFile,
  onCancelLargeFile,
}: ZipEditorDropzonePanelProps) {
  const { t } = useI18n();

  return (
    <div className="min-w-0 space-y-[var(--space-3)]">
      <FileDropzone
        files={file ? [file] : []}
        onFilesChange={onFilesSelected}
        accept=".zip,application/zip"
        multiple={false}
        disabled={busy}
        showFileList={false}
        disableSizeWarning
        label={file ? t('zipEditor.replaceZip') : t('zipEditor.dropLabel')}
        hint={t('zipEditor.dropHint')}
      />

      {pendingLargeFile && (
        <div
          role="alert"
          className="space-y-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
            fontSize: 'var(--text-xs)',
          }}
        >
          <div className="flex items-start gap-2">
            <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="leading-snug">
              {t('zipEditor.largeFileWarning').replace(
                '{size}',
                formatFileSize(pendingLargeFile.size)
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 pl-6">
            <button
              type="button"
              onClick={onConfirmLargeFile}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] px-4 font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-warning)',
                color: '#ffffff',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('dropzone.continueAnyway')}
            </button>
            <button
              type="button"
              onClick={onCancelLargeFile}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] px-4 font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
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

      {isOpening && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-[var(--radius-md)] border px-3 py-3 text-[var(--text-sm)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-muted)',
          }}
        >
          <Loader2 size={16} strokeWidth={1.75} className="animate-spin shrink-0" aria-hidden="true" />
          <span>{t('zipEditor.openingZip')}</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-[var(--radius-md)] px-3 py-3 text-[var(--text-sm)]"
          style={{
            backgroundColor: 'var(--color-error-soft)',
            color: 'var(--color-error)',
          }}
        >
          <AlertCircle size={18} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
