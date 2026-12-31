import { Archive, File as FileIcon, Trash2 } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { FileDropzone } from '../../../components/FileDropzone';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';
import type { ZipCompression } from './zipHelpers';

export interface ZipCreatePanelProps {
  createFiles: File[];
  totalCreateBytes: number;
  archiveName: string;
  onArchiveNameChange: (value: string) => void;
  compression: ZipCompression;
  onCompressionChange: (value: ZipCompression) => void;
  creating: boolean;
  createProgress: number;
  createError: string | null;
  zipBlob: Blob | null;
  zipOutputName: string;
  onAddFiles: (nextFiles: File[]) => void;
  onRemoveFile: (index: number) => void;
  onCreateZip: () => void;
}

export function ZipCreatePanel({
  createFiles,
  totalCreateBytes,
  archiveName,
  onArchiveNameChange,
  compression,
  onCompressionChange,
  creating,
  createProgress,
  createError,
  zipBlob,
  zipOutputName,
  onAddFiles,
  onRemoveFile,
  onCreateZip,
}: ZipCreatePanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-5)]">
      <FileDropzone
        files={createFiles}
        onFilesChange={onAddFiles}
        multiple
        showFileList={false}
        label={t('zipTool.create.dropzoneLabel')}
        hint={t('zipTool.create.dropzoneHint')}
      />

      {createFiles.length > 0 && (
        <div className="space-y-[var(--space-4)]">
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
                {(createFiles.length === 1
                  ? t('zipTool.create.selectedOne')
                  : t('zipTool.create.selectedMany')
                ).replace('{count}', String(createFiles.length))}
              </span>
              <span className="tabular-nums">{formatFileSize(totalCreateBytes)}</span>
            </div>
            <ul className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
              {createFiles.map((file, idx) => (
                <li
                  key={`${file.name}-${file.size}-${idx}`}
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
                    >
                      {file.name}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className="text-[var(--text-xs)] tabular-nums"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {formatFileSize(file.size)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveFile(idx)}
                      aria-label={t('zipTool.removeFileAria').replace('{name}', file.name)}
                      className="rounded p-1 transition-opacity hover:opacity-75"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="zip-filename"
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                {t('zipTool.create.archiveNameLabel')}
              </label>
              <input
                id="zip-filename"
                type="text"
                value={archiveName}
                onChange={(e) => onArchiveNameChange(e.target.value)}
                placeholder="archive"
                className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>

            <div className="space-y-1.5">
              <span
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                {t('zipTool.create.compressionLabel')}
              </span>
              <div
                role="group"
                aria-label={t('zipTool.create.compressionAriaLabel')}
                className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {(
                  [
                    { id: 'DEFLATE', label: t('zipTool.create.compressionDeflate') },
                    { id: 'STORE', label: t('zipTool.create.compressionStore') },
                  ] as const
                ).map((opt) => {
                  const active = compression === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onCompressionChange(opt.id)}
                      className="min-h-[34px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium"
                      style={{
                        backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                        color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                        boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {createError && (
            <p className="text-[var(--text-sm)]" style={{ color: '#b45309' }}>
              {createError}
            </p>
          )}

          <div className="flex flex-wrap items-end gap-3">
            <button
              type="button"
              disabled={creating}
              onClick={onCreateZip}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-5)] text-[var(--text-sm)] font-semibold text-white transition-opacity disabled:opacity-60"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              <Archive size={16} aria-hidden="true" />
              <span>
                {creating
                  ? t('zipTool.create.actionCreating').replace(
                      '{progress}',
                      String(createProgress)
                    )
                  : t('zipTool.create.actionCreate')}
              </span>
            </button>

            {zipBlob && (
              <DownloadButton
                blob={zipBlob}
                filename={zipOutputName}
                label={t('zipTool.create.download').replace('{name}', zipOutputName)}
                showSize
                editableName
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
