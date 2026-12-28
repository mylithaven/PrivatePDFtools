import { AlertTriangle } from 'lucide-react';
import { FileDropzone } from '../../../components/FileDropzone';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';

export interface Sha256FileInputPanelProps {
  files: File[];
  selectedFile: File | null;
  awaitingLargeFileConfirm: boolean;
  onFilesChange: (nextFiles: File[]) => void;
  onConfirmLargeFile: () => void;
}

export function Sha256FileInputPanel({
  files,
  selectedFile,
  awaitingLargeFileConfirm,
  onFilesChange,
  onConfirmLargeFile,
}: Sha256FileInputPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-3)]">
      <div
        role="note"
        className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
        style={{
          backgroundColor: 'var(--color-warning-soft)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-warning)',
        }}
      >
        <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
        <p className="leading-snug">{t('sha256.largeMemoryNote')}</p>
      </div>

      <FileDropzone
        files={files}
        onFilesChange={onFilesChange}
        multiple={false}
        label={t('sha256.dropzone.choose')}
        hint={t('sha256.dropzone.hint')}
      />

      {awaitingLargeFileConfirm && selectedFile && (
        <div
          role="alert"
          className="space-y-3 rounded-[var(--radius-lg)] border p-[var(--space-4)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-warning)',
            color: 'var(--color-text)',
          }}
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle
              size={18}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-warning)' }}
              aria-hidden="true"
            />
            <div className="space-y-1 text-[var(--text-sm)]">
              <p className="font-semibold">
                {t('sha256.largeFileHeading').replace('{size}', formatFileSize(selectedFile.size))}
              </p>
              <p
                className="text-[var(--text-xs)] leading-relaxed"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {t('sha256.largeFileWarning')}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onConfirmLargeFile}
              className="inline-flex min-h-[40px] items-center justify-center rounded-[var(--radius-md)] px-4 text-[var(--text-sm)] font-semibold text-white"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              {t('sha256.continueAnyway')}
            </button>
            <button
              type="button"
              onClick={() => onFilesChange([])}
              className="inline-flex min-h-[40px] items-center justify-center rounded-[var(--radius-md)] border px-4 text-[var(--text-sm)] font-medium"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              {t('sha256.removeFile')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
