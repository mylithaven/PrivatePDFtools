import {
  AlertCircle,
  Archive,
  Check,
  FileText,
  FolderOutput,
  Image as ImageIcon,
  Pencil,
  Smartphone,
} from 'lucide-react';
import { useI18n } from '../../i18n';

export type WorkingAction = 'extract' | 'separate' | 'images' | 'pdfs' | 'save-zip' | null;

export interface ZipExtractActionsProps {
  workingAction: WorkingAction;
  progress: number;
  actionError: string | null;
  savedCount: number | null;
  separateCount?: number | null;
  hasSelection: boolean;
  imageCount: number;
  pdfCount: number;
  extractActionLabel?: string;
  onExtractSelected: () => void;
  onDownloadSeparate?: () => void;
  onSaveAsZip: () => void;
  onEditZip: () => void;
  onSendImages: () => void;
  onSendPdfs: () => void;
}

export function ZipExtractActions({
  workingAction,
  progress,
  actionError,
  savedCount,
  separateCount = null,
  hasSelection,
  imageCount,
  pdfCount,
  extractActionLabel,
  onExtractSelected,
  onDownloadSeparate,
  onSaveAsZip,
  onEditZip,
  onSendImages,
  onSendPdfs,
}: ZipExtractActionsProps) {
  const { t } = useI18n();
  const busy = workingAction !== null;

  const workingLabel =
    workingAction === 'extract'
      ? t('zipExtract.workingExtract')
      : workingAction === 'separate'
        ? t('zipTool.extract.workingSeparate')
        : workingAction === 'images'
          ? t('zipExtract.workingImages')
          : workingAction === 'pdfs'
            ? t('zipExtract.workingPdfs')
            : workingAction === 'save-zip'
              ? t('zipExtract.workingSaveZip')
              : '';

  return (
    <div className="space-y-[var(--space-3)]">
      {busy && (
        <div className="space-y-1.5" role="status" aria-live="polite">
          <div className="flex items-center justify-between text-[var(--text-xs)] text-[var(--color-text-muted)]">
            <span>{workingLabel}</span>
            <span className="tabular-nums">{progress}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-bg)]">
            <div
              className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-150 motion-reduce:transition-none"
              style={{ width: `${Math.max(4, Math.min(100, progress))}%` }}
            />
          </div>
        </div>
      )}

      {actionError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-error-soft)] px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)] text-[var(--color-error)]"
        >
          <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p>{actionError}</p>
        </div>
      )}

      {savedCount !== null && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-success-soft)] px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)] font-medium text-[var(--color-success)]"
        >
          <span className="sd-tick inline-flex shrink-0" aria-hidden="true">
            <Check size={16} strokeWidth={2.25} />
          </span>
          <p>
            {savedCount === 1
              ? t('zipExtract.savedZipNoticeOne')
              : t('zipExtract.savedZipNotice').replace('{count}', String(savedCount))}
          </p>
        </div>
      )}

      {separateCount !== null && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-success-soft)] px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)] font-medium text-[var(--color-success)]"
        >
          <span className="sd-tick inline-flex shrink-0" aria-hidden="true">
            <Check size={16} strokeWidth={2.25} />
          </span>
          <p>
            {separateCount === 1
              ? t('zipTool.extract.downloadedSeparateOne')
              : t('zipTool.extract.downloadedSeparateMany').replace('{count}', String(separateCount))}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-[var(--space-2)] sm:grid-cols-2">
        <button
          type="button"
          onClick={onExtractSelected}
          disabled={busy || !hasSelection}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-accent)] px-[var(--space-4)] text-[var(--text-sm)] font-semibold text-white transition-opacity duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2"
        >
          <FolderOutput size={17} strokeWidth={1.75} aria-hidden="true" />
          <span>{extractActionLabel ?? t('zipExtract.actionExtract')}</span>
        </button>

        {onDownloadSeparate && (
          <button
            type="button"
            onClick={onDownloadSeparate}
            disabled={busy || !hasSelection}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-[var(--space-3)] text-[var(--text-sm)] font-semibold text-[var(--color-text)] transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2"
          >
            <FolderOutput size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('zipTool.extract.downloadSeparate')}</span>
          </button>
        )}

        <button
          type="button"
          onClick={onSaveAsZip}
          disabled={busy || !hasSelection}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-accent)] bg-[var(--color-accent-soft)] px-[var(--space-3)] text-[var(--text-sm)] font-semibold text-[var(--color-accent)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Archive size={16} strokeWidth={1.75} aria-hidden="true" />
          <span className="truncate">{t('zipExtract.actionSaveZip')}</span>
        </button>

        <button
          type="button"
          onClick={onEditZip}
          disabled={busy}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-[var(--space-3)] text-[var(--text-sm)] font-semibold text-[var(--color-text)] transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Pencil size={16} strokeWidth={1.75} aria-hidden="true" />
          <span className="truncate">{t('zipExtract.actionEditZip')}</span>
        </button>

        <button
          type="button"
          onClick={onSendImages}
          disabled={busy || imageCount === 0}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-[var(--space-3)] text-[var(--text-sm)] font-medium text-[var(--color-text)] transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ImageIcon size={16} strokeWidth={1.75} aria-hidden="true" />
          <span className="truncate">{t('zipExtract.actionSendImages')}</span>
        </button>

        <button
          type="button"
          onClick={onSendPdfs}
          disabled={busy || pdfCount === 0}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-[var(--space-3)] text-[var(--text-sm)] font-medium text-[var(--color-text)] transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FileText size={16} strokeWidth={1.75} aria-hidden="true" />
          <span className="truncate">{t('zipExtract.actionSendPdfs')}</span>
        </button>
      </div>

      <div className="space-y-1.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)] text-[var(--color-text-muted)]">
        <p className="flex items-start gap-2">
          <Smartphone size={15} strokeWidth={1.75} className="mt-0.5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
          <span>{t('zipExtract.phoneDownloadNote')}</span>
        </p>
        <p>{t('zipExtract.privacyNote')}</p>
      </div>
    </div>
  );
}
