import { AlertTriangle, Check, Copy } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { FileDropzone } from '../../../components/FileDropzone';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';
import type { BatchDownloadMode } from '../../../components/BatchDownloadControls';
import { Base64FileQueueList } from './Base64FileQueueList';
import { Base64ToFilePanel } from './Base64ToFilePanel';
import type { Base64QueueItem } from './base64BatchHelpers';
import type { DecodedFileResult, FileDirection } from './useBase64State';

interface FilePanelProps {
  fileDirection: FileDirection;
  onFileDirectionChange: (dir: FileDirection) => void;
  files: File[];
  onFilesChange: (files: File[]) => void;
  selectedFile: File | null;
  includeDataUri: boolean;
  onIncludeDataUriChange: (checked: boolean) => void;
  fileUrlSafe: boolean;
  onFileUrlSafeChange: (checked: boolean) => void;
  selectedImageUrl: string | null;
  fileEncodeError: string | null;
  fileEncoding: boolean;
  fileBase64: string;
  fileCopied: boolean;
  onCopyFileOutput: () => void;
  encodedTextBlob: Blob | null;
  decodeFileInput: string;
  onDecodeFileInputChange: (value: string) => void;
  customFilename: string;
  onCustomFilenameChange: (value: string) => void;
  customMime: string;
  onCustomMimeChange: (value: string) => void;
  decodedFile: DecodedFileResult;
  decodedImageUrl: string | null;
  batch: {
    isBatchMode: boolean;
    items: Base64QueueItem[];
    doneItems: Array<{ name: string; blob: Blob }>;
    downloadMode: BatchDownloadMode;
    onDownloadModeChange: (mode: BatchDownloadMode) => void;
    isEncoding: boolean;
    cancelled: boolean;
    progressDone: number;
    progressTotal: number;
    zipBlob: Blob | null;
    copiedId: string | null;
    onCancel: () => void;
    onCopyItem: (item: Base64QueueItem) => void;
    onRemoveAt: (index: number) => void;
  };
}

export function FilePanel({
  fileDirection,
  onFileDirectionChange,
  files,
  onFilesChange,
  selectedFile,
  includeDataUri,
  onIncludeDataUriChange,
  fileUrlSafe,
  onFileUrlSafeChange,
  selectedImageUrl,
  fileEncodeError,
  fileEncoding,
  fileBase64,
  fileCopied,
  onCopyFileOutput,
  encodedTextBlob,
  decodeFileInput,
  onDecodeFileInputChange,
  customFilename,
  onCustomFilenameChange,
  customMime,
  onCustomMimeChange,
  decodedFile,
  decodedImageUrl,
  batch,
}: FilePanelProps) {
  const { t } = useI18n();
  return (
    <div className="space-y-[var(--space-4)]">
      <div
        role="group"
        aria-label={t('base64.file.directionAriaLabel')}
        className="inline-grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        {(
          [
            { id: 'to-base64', label: t('base64.file.toBase64') },
            { id: 'to-file', label: t('base64.file.toFile') },
          ] as const
        ).map((opt) => {
          const active = fileDirection === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => onFileDirectionChange(opt.id)}
              className="min-h-[36px] rounded-[var(--radius-sm)] px-3.5 text-[var(--text-xs)] font-semibold transition-colors"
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

      {fileDirection === 'to-base64' ? (
        <div className="space-y-[var(--space-4)]">
          <div
            role="note"
            className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-warning-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-warning)',
            }}
          >
            <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="leading-snug">{t('base64.file.sizeWarning')}</p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={onFilesChange}
            multiple
            showFileList={!batch.isBatchMode}
            label={t('base64.batch.dropzoneLabel')}
            hint={t('base64.batch.dropzoneHint')}
          />

          <div className="flex flex-wrap items-center gap-4">
            <label
              className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              <input
                type="checkbox"
                checked={includeDataUri}
                onChange={(e) => onIncludeDataUriChange(e.target.checked)}
                className="h-4 w-4 accent-[var(--color-accent)]"
              />
              <span>{t('base64.file.includeDataUri')}</span>
            </label>
            <label
              className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              <input
                type="checkbox"
                checked={fileUrlSafe}
                onChange={(e) => onFileUrlSafeChange(e.target.checked)}
                className="h-4 w-4 accent-[var(--color-accent)]"
              />
              <span>{t('base64.file.urlSafe')}</span>
            </label>
          </div>

          {batch.isBatchMode ? (
            <Base64FileQueueList
              items={batch.items}
              doneItems={batch.doneItems}
              downloadMode={batch.downloadMode}
              onDownloadModeChange={batch.onDownloadModeChange}
              isEncoding={batch.isEncoding}
              cancelled={batch.cancelled}
              progressDone={batch.progressDone}
              progressTotal={batch.progressTotal}
              zipBlob={batch.zipBlob}
              copiedId={batch.copiedId}
              onCancel={batch.onCancel}
              onCopyItem={batch.onCopyItem}
              onRemoveAt={batch.onRemoveAt}
            />
          ) : (
            <>
          {selectedImageUrl && (
            <div
              className="flex items-center gap-3 rounded-[var(--radius-md)] border p-3"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <img
                src={selectedImageUrl}
                alt={selectedFile?.name ?? t('base64.file.previewAlt')}
                className="h-16 w-16 rounded border object-contain"
                style={{ borderColor: 'var(--color-border)' }}
              />
              <div className="min-w-0 text-[var(--text-xs)]">
                <p className="truncate font-medium" style={{ color: 'var(--color-text)' }}>
                  {selectedFile?.name}
                </p>
                <p style={{ color: 'var(--color-text-muted)' }}>
                  {selectedFile ? `${formatFileSize(selectedFile.size)} · ${selectedFile.type}` : ''}
                </p>
              </div>
            </div>
          )}

          {fileEncodeError && (
            <p
              role="alert"
              className="rounded-[var(--radius-md)] px-3 py-2 text-[var(--text-xs)] font-medium"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                color: 'var(--color-error)',
              }}
            >
              {fileEncodeError}
            </p>
          )}

          {(fileEncoding || fileBase64) && !fileEncodeError && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="b64-file-output"
                  className="text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('base64.file.outputLabel')}
                </label>
                {fileBase64 && (
                  <span
                    className="text-[var(--text-xs)] tabular-nums"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {t('base64.text.countChars').replace('{count}', fileBase64.length.toLocaleString())}
                  </span>
                )}
              </div>
              <textarea
                id="b64-file-output"
                readOnly
                rows={6}
                value={fileEncoding ? t('base64.file.encoding') : fileBase64}
                className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] break-all"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              />
              <div className="flex flex-wrap items-end gap-2">
                <button
                  type="button"
                  disabled={!fileBase64 || fileEncoding}
                  onClick={onCopyFileOutput}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-4 text-[var(--text-sm)] font-medium disabled:opacity-45"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  {fileCopied ? (
                    <Check size={15} aria-hidden="true" />
                  ) : (
                    <Copy size={15} aria-hidden="true" />
                  )}
                  <span>{fileCopied ? t('base64.file.copied') : t('base64.file.copy')}</span>
                </button>
                <DownloadButton
                  blob={encodedTextBlob}
                  filename={`${selectedFile?.name ?? 'encoded'}.b64.txt`}
                  label={t('base64.file.downloadTxt')}
                  showSize
                  editableName
                />
              </div>
            </div>
          )}
            </>
          )}
        </div>
      ) : (
        <Base64ToFilePanel
          decodeFileInput={decodeFileInput}
          onDecodeFileInputChange={onDecodeFileInputChange}
          customFilename={customFilename}
          onCustomFilenameChange={onCustomFilenameChange}
          customMime={customMime}
          onCustomMimeChange={onCustomMimeChange}
          decodedFile={decodedFile}
          decodedImageUrl={decodedImageUrl}
        />
      )}
    </div>
  );
}
