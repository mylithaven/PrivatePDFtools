import { AlertTriangle, File as FileIcon, Lock } from 'lucide-react';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';

interface LockFileSelectedInfoProps {
  file: File;
  detectedLocked: boolean | null;
  awaitingLargeFileConfirm: boolean;
  onContinueLargeFile: () => void;
  onRemoveFile: () => void;
}

export function LockFileSelectedInfo({
  file,
  detectedLocked,
  awaitingLargeFileConfirm,
  onContinueLargeFile,
  onRemoveFile,
}: LockFileSelectedInfoProps) {
  const { t } = useI18n();
  return (
    <>
      <div
        className="flex items-center gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
          }}
        >
          {detectedLocked ? (
            <Lock size={18} strokeWidth={1.75} style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
          ) : (
            <FileIcon size={18} strokeWidth={1.75} style={{ color: 'var(--color-text-muted)' }} aria-hidden="true" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium" style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}>
            {file.name}
          </p>
          <p className="mt-0.5 tabular-nums" style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}>
            {formatFileSize(file.size)}
            {detectedLocked === true && ` · ${t('lockFile.detectedLocked')}`}
            {detectedLocked === false && ` · ${t('lockFile.detectedPlain')}`}
          </p>
        </div>
      </div>

      {awaitingLargeFileConfirm && (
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
                {t('lockFile.largeFileHeading').replace('{size}', formatFileSize(file.size))}
              </p>
              <p className="text-[var(--text-xs)] leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                {t('lockFile.largeFileBody')}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onContinueLargeFile}
              className="inline-flex min-h-[40px] items-center justify-center rounded-[var(--radius-md)] px-4 text-[var(--text-sm)] font-semibold text-white"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              {t('lockFile.continueAnyway')}
            </button>
            <button
              type="button"
              onClick={onRemoveFile}
              className="inline-flex min-h-[40px] items-center justify-center rounded-[var(--radius-md)] border px-4 text-[var(--text-sm)] font-medium"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              {t('lockFile.removeFile')}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
