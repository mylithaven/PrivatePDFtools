import { AlertTriangle, Download, File as FileIcon } from 'lucide-react';
import { FileDropzone } from '../../../components/FileDropzone';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';
import type { ZipEntryItem } from './zipHelpers';

export interface ZipOpenPanelProps {
  openFiles: File[];
  opening: boolean;
  openError: string | null;
  hasLoadedZip: boolean;
  entries: ZipEntryItem[];
  extractingPath: string | null;
  onOpenZipChange: (nextFiles: File[]) => void;
  onDownloadEntry: (entry: ZipEntryItem) => void;
}

export function ZipOpenPanel({
  openFiles,
  opening,
  openError,
  hasLoadedZip,
  entries,
  extractingPath,
  onOpenZipChange,
  onDownloadEntry,
}: ZipOpenPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-5)]">
      <FileDropzone
        files={openFiles}
        onFilesChange={onOpenZipChange}
        accept=".zip,application/zip,application/x-zip-compressed"
        multiple={false}
        label={t('zipTool.open.dropzoneLabel')}
        hint={t('zipTool.open.dropzoneHint')}
      />

      {opening && (
        <p className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('zipTool.open.reading')}
        </p>
      )}

      {openError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
          style={{
            backgroundColor: 'rgba(180, 83, 9, 0.08)',
            borderColor: 'rgba(180, 83, 9, 0.3)',
            color: 'var(--color-text)',
          }}
        >
          <AlertTriangle
            size={18}
            className="mt-0.5 shrink-0"
            style={{ color: '#b45309' }}
            aria-hidden="true"
          />
          <span>{openError}</span>
        </div>
      )}

      {hasLoadedZip && entries.length === 0 && !opening && !openError && (
        <p className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('zipTool.open.empty')}
        </p>
      )}

      {entries.length > 0 && (
        <div
          className="rounded-[var(--radius-lg)] border"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div
            className="flex items-center justify-between border-b px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-xs)] font-medium"
            style={{
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <span>
              {(entries.length === 1
                ? t('zipTool.open.countOne')
                : t('zipTool.open.countMany')
              ).replace('{count}', String(entries.length))}
            </span>
            <span>{t('zipTool.open.clickToDownload')}</span>
          </div>
          <ul className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
            {entries.map((entry) => {
              const isBusy = extractingPath === entry.path;
              return (
                <li
                  key={entry.path}
                  className="flex items-center justify-between gap-3 px-[var(--space-4)] py-2.5"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <FileIcon
                      size={16}
                      className="shrink-0"
                      style={{ color: 'var(--color-text-muted)' }}
                      aria-hidden="true"
                    />
                    <span
                      className="truncate text-[var(--text-sm)]"
                      style={{ color: 'var(--color-text)' }}
                      title={entry.path}
                    >
                      {entry.path}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    {entry.uncompressedSize !== null && (
                      <span
                        className="hidden text-[var(--text-xs)] tabular-nums sm:inline"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {formatFileSize(entry.uncompressedSize)}
                      </span>
                    )}
                    <button
                      type="button"
                      disabled={Boolean(extractingPath)}
                      onClick={() => onDownloadEntry(entry)}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium transition-colors disabled:opacity-60"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text)',
                      }}
                    >
                      <Download size={14} aria-hidden="true" />
                      <span>{isBusy ? t('zipTool.open.saving') : t('zipTool.open.download')}</span>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
