import { AlertCircle } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';
import type { DecodedFileResult } from './useBase64State';

interface Base64ToFilePanelProps {
  decodeFileInput: string;
  onDecodeFileInputChange: (value: string) => void;
  customFilename: string;
  onCustomFilenameChange: (value: string) => void;
  customMime: string;
  onCustomMimeChange: (value: string) => void;
  decodedFile: DecodedFileResult;
  decodedImageUrl: string | null;
}

export function Base64ToFilePanel({
  decodeFileInput,
  onDecodeFileInputChange,
  customFilename,
  onCustomFilenameChange,
  customMime,
  onCustomMimeChange,
  decodedFile,
  decodedImageUrl,
}: Base64ToFilePanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="space-y-1.5">
        <label
          htmlFor="b64-to-file-input"
          className="block text-[var(--text-sm)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          {t('base64.file.pasteLabel')}
        </label>
        <textarea
          id="b64-to-file-input"
          rows={6}
          value={decodeFileInput}
          onChange={(e) => onDecodeFileInputChange(e.target.value)}
          placeholder={t('base64.file.pastePlaceholder')}
          className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] break-all focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
        <div className="space-y-1">
          <label
            htmlFor="b64-filename"
            className="block text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('base64.file.filenameLabel')}
          </label>
          <input
            id="b64-filename"
            type="text"
            value={customFilename}
            onChange={(e) => onCustomFilenameChange(e.target.value)}
            placeholder={decodedFile.filename}
            className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          />
        </div>
        <div className="space-y-1">
          <label
            htmlFor="b64-mime"
            className="block text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('base64.file.mimeLabel')}
          </label>
          <input
            id="b64-mime"
            type="text"
            value={customMime}
            onChange={(e) => onCustomMimeChange(e.target.value)}
            placeholder={decodedFile.detectedMime ?? 'application/octet-stream'}
            className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          />
        </div>
      </div>

      {decodedFile.error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-[var(--radius-md)] px-3 py-2.5 text-[var(--text-xs)] font-medium"
          style={{
            backgroundColor: 'var(--color-error-soft)',
            color: 'var(--color-error)',
          }}
        >
          <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{decodedFile.error}</span>
        </div>
      )}

      {decodedFile.blob && !decodedFile.error && (
        <div
          className="space-y-3 rounded-[var(--radius-lg)] border p-[var(--space-4)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          {decodedImageUrl && (
            <img
              src={decodedImageUrl}
              alt={t('base64.file.decodedPreviewAlt')}
              className="max-h-56 rounded border object-contain"
              style={{ borderColor: 'var(--color-border)' }}
            />
          )}
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              <span className="font-medium" style={{ color: 'var(--color-text)' }}>
                {decodedFile.filename}
              </span>{' '}
              · {formatFileSize(decodedFile.size)} · {decodedFile.mime}
            </div>
            <DownloadButton
              blob={decodedFile.blob}
              filename={decodedFile.filename}
              label={t('base64.file.downloadFile')}
              showSize
              editableName
            />
          </div>
        </div>
      )}
    </div>
  );
}
