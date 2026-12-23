import { AlertCircle, AlertTriangle, Check, Copy } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { FileDropzone } from '../../../components/FileDropzone';
import { formatFileSize } from '../../../lib/format';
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
}: FilePanelProps) {
  return (
    <div className="space-y-[var(--space-4)]">
      <div
        role="group"
        aria-label="File conversion direction"
        className="inline-grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        {(
          [
            { id: 'to-base64', label: 'File to Base64' },
            { id: 'to-file', label: 'Base64 to File' },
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
            <p className="leading-snug">
              Base64 output is about 33% larger than the original file. Large files may be slow on phones.
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={onFilesChange}
            multiple={false}
            label="Choose any file or image"
            hint="Converted to Base64 locally in browser memory"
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
              <span>Include data: URI prefix</span>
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
              <span>URL-safe (- _ without =)</span>
            </label>
          </div>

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
                alt={selectedFile?.name ?? 'Selected image preview'}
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
                  Base64 output
                </label>
                {fileBase64 && (
                  <span
                    className="text-[var(--text-xs)] tabular-nums"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {fileBase64.length.toLocaleString()} chars
                  </span>
                )}
              </div>
              <textarea
                id="b64-file-output"
                readOnly
                rows={6}
                value={fileEncoding ? 'Encoding…' : fileBase64}
                className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] break-all"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              />
              <div className="flex flex-wrap items-center gap-2">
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
                  <span>{fileCopied ? 'Copied' : 'Copy'}</span>
                </button>
                <DownloadButton
                  blob={encodedTextBlob}
                  filename={`${selectedFile?.name ?? 'encoded'}.b64.txt`}
                  label="Download .txt"
                  showSize
                />
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-[var(--space-4)]">
          <div className="space-y-1.5">
            <label
              htmlFor="b64-to-file-input"
              className="block text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              Paste Base64 or data: URI
            </label>
            <textarea
              id="b64-to-file-input"
              rows={6}
              value={decodeFileInput}
              onChange={(e) => onDecodeFileInputChange(e.target.value)}
              placeholder="Paste raw Base64 (standard or URL-safe) or a data:image/png;base64,… URI"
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
                Filename (optional)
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
                MIME type (optional)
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
                  alt="Decoded image preview"
                  className="max-h-56 rounded border object-contain"
                  style={{ borderColor: 'var(--color-border)' }}
                />
              )}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  <span className="font-medium" style={{ color: 'var(--color-text)' }}>
                    {decodedFile.filename}
                  </span>{' '}
                  · {formatFileSize(decodedFile.size)} · {decodedFile.mime}
                </div>
                <DownloadButton
                  blob={decodedFile.blob}
                  filename={decodedFile.filename}
                  label="Download file"
                  showSize
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
