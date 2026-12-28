import { ChevronRight, FolderArchive } from 'lucide-react';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib/format';

export interface ToolPickerZipBannerProps {
  zipFiles: readonly File[];
  onInspectZip: (file: File) => void;
}

export function ToolPickerZipBanner({
  zipFiles,
  onInspectZip,
}: ToolPickerZipBannerProps) {
  const { t } = useI18n();

  if (zipFiles.length === 0) {
    return null;
  }

  if (zipFiles.length === 1) {
    const file = zipFiles[0];
    return (
      <section aria-label={t('zipExtract.title')} className="mb-[var(--space-5)]">
        <button
          type="button"
          onClick={() => onInspectZip(file)}
          className="group flex min-h-[64px] w-full items-center justify-between gap-[var(--space-3)] rounded-[var(--radius-md)] border border-[var(--color-accent)] bg-[var(--color-accent-soft)] px-[var(--space-3)] py-[var(--space-2)] text-left transition-opacity duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] motion-reduce:transition-none"
        >
          <div className="flex min-w-0 flex-1 items-center gap-[var(--space-3)]">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-surface)] text-[var(--color-accent)]"
              aria-hidden="true"
            >
              <FolderArchive size={18} strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[var(--text-sm)] font-semibold text-[var(--color-text)]">
                {t('zipExtract.openButton')}
              </p>
              <p className="truncate text-[var(--text-xs)] text-[var(--color-text-muted)]">
                {t('zipExtract.openButtonHint')}
              </p>
            </div>
          </div>
          <ChevronRight
            size={18}
            strokeWidth={1.75}
            className="shrink-0 text-[var(--color-accent)]"
            aria-hidden="true"
          />
        </button>
      </section>
    );
  }

  return (
    <section
      aria-label={t('zipExtract.chooseZipTitle')}
      className="mb-[var(--space-5)] rounded-[var(--radius-md)] border border-[var(--color-accent)] bg-[var(--color-accent-soft)] p-[var(--space-3)]"
    >
      <p className="mb-[var(--space-2)] text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
        {t('zipExtract.chooseZipTitle')}
      </p>
      <div className="space-y-[var(--space-2)]">
        {zipFiles.map((file, index) => (
          <button
            key={`${file.name}-${file.size}-${index}`}
            type="button"
            onClick={() => onInspectZip(file)}
            className="flex min-h-[48px] w-full items-center justify-between gap-[var(--space-2)] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-[var(--space-3)] py-2 text-left transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] motion-reduce:transition-none"
          >
            <span className="flex min-w-0 flex-1 items-center gap-2">
              <FolderArchive
                size={16}
                strokeWidth={1.75}
                className="shrink-0 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              <span className="min-w-0 truncate text-[var(--text-sm)] font-medium text-[var(--color-text)]">
                {file.name}
              </span>
            </span>
            <span className="shrink-0 tabular-nums text-[var(--text-xs)] text-[var(--color-text-muted)]">
              {formatFileSize(file.size)}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
