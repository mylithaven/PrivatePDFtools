import { useEffect, useId, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { AlertCircle, AlertTriangle, File as FileIcon, Upload, X } from 'lucide-react';
import { isFileAccepted } from '../lib/fileAccept';
import { formatFileSize } from '../lib/format';
import { checkFileSizeLimits, type FileSizeWarning } from '../lib/limits';
import { takeIncoming } from '../services/handoffStore';
import { useI18n } from '../i18n';

export interface FileDropzoneProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  label?: string;
  hint?: string;
  showFileList?: boolean;
  disableSizeWarning?: boolean;
  receivesIncoming?: boolean;
}

export function FileDropzone({
  files,
  onFilesChange,
  accept,
  multiple = false,
  disabled = false,
  label,
  hint,
  showFileList = true,
  disableSizeWarning = false,
  receivesIncoming = true,
}: FileDropzoneProps) {
  const { t } = useI18n();
  const resolvedLabel = label ?? t('dropzone.chooseFiles');
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const onFilesChangeRef = useRef(onFilesChange);
  onFilesChangeRef.current = onFilesChange;
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingFiles, setPendingFiles] = useState<File[] | null>(null);
  const [sizeWarning, setSizeWarning] = useState<FileSizeWarning | null>(null);

  useEffect(() => {
    if (!receivesIncoming || disabled) return;
    const incoming = takeIncoming(accept, multiple);
    if (incoming.length === 0) return;

    const warning = disableSizeWarning ? null : checkFileSizeLimits(incoming);
    if (warning) {
      setPendingFiles(incoming);
      setSizeWarning(warning);
      return;
    }

    onFilesChangeRef.current(incoming);
    // Check in-memory handoff store once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleIncomingFiles = (incoming: FileList | null) => {
    if (!incoming || incoming.length === 0 || disabled) return;

    const candidates = Array.from(incoming);
    const valid: File[] = [];
    const rejected: string[] = [];

    for (const file of candidates) {
      if (isFileAccepted(file, accept)) {
        valid.push(file);
      } else {
        rejected.push(file.name);
      }
    }

    if (rejected.length > 0) {
      const sample = rejected.slice(0, 2).join(', ');
      const extra =
        rejected.length > 2
          ? `${t('dropzone.unsupportedMoreBefore')}${rejected.length - 2}${t('dropzone.unsupportedMoreAfter')}`
          : '';
      setError(`${t('dropzone.unsupportedPrefix')}${sample}${extra}${t('dropzone.unsupportedSuffix')}`);
    } else {
      setError(null);
    }

    if (valid.length === 0) return;

    const nextSelection = multiple ? [...files, ...valid] : [valid[0]];
    const warning = disableSizeWarning ? null : checkFileSizeLimits(nextSelection);

    if (warning) {
      setPendingFiles(nextSelection);
      setSizeWarning(warning);
      return;
    }

    setPendingFiles(null);
    setSizeWarning(null);
    onFilesChange(nextSelection);
  };

  const handleContinueAnyway = () => {
    if (!pendingFiles) return;
    const confirmed = pendingFiles;
    setPendingFiles(null);
    setSizeWarning(null);
    onFilesChange(confirmed);
  };

  const handleCancelPending = () => {
    setPendingFiles(null);
    setSizeWarning(null);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleIncomingFiles(e.target.files);
    e.target.value = '';
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (disabled) return;
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    handleIncomingFiles(e.dataTransfer.files);
  };

  const handleRemove = (index: number) => {
    if (disabled) return;
    const next = files.filter((_, i) => i !== index);
    onFilesChange(next);
    if (next.length === 0) {
      setError(null);
      setPendingFiles(null);
      setSizeWarning(null);
    }
  };

  const openPicker = () => {
    if (!disabled) inputRef.current?.click();
  };

  return (
    <div className="w-full space-y-[var(--space-3)]">
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        onClick={openPicker}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openPicker();
          }
        }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className="flex min-h-[140px] w-full cursor-pointer flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed px-[var(--space-5)] py-[var(--space-6)] text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-60"
        style={{
          backgroundColor: isDragging ? 'var(--color-accent-soft)' : 'var(--color-surface)',
          borderColor: isDragging ? 'var(--color-accent)' : 'var(--color-border)',
          outlineColor: 'var(--color-accent)',
        }}
      >
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={handleInputChange}
          className="sr-only"
          tabIndex={-1}
        />

        <span
          className="mb-[var(--space-3)] flex h-11 w-11 items-center justify-center rounded-full"
          style={{
            backgroundColor: 'var(--color-accent-soft)',
            color: 'var(--color-accent)',
          }}
        >
          <Upload size={20} strokeWidth={1.75} aria-hidden="true" />
        </span>

        <p
          className="font-semibold"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {resolvedLabel}
        </p>
        <p
          className="mt-1"
          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
        >
          {hint ?? (multiple ? t('dropzone.hintMultiple') : t('dropzone.hintSingle'))}
        </p>
      </div>

      {sizeWarning && pendingFiles && (
        <div
          role="alert"
          className="space-y-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-3)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
            fontSize: 'var(--text-xs)',
          }}
        >
          <div className="flex items-start gap-[var(--space-2)]">
            <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="leading-snug">{sizeWarning.message}</p>
          </div>
          <div className="flex flex-wrap items-center gap-[var(--space-2)] pl-6">
            <button
              type="button"
              onClick={handleContinueAnyway}
              className="inline-flex min-h-[40px] items-center justify-center rounded-[var(--radius-sm)] px-[var(--space-3)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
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
              onClick={handleCancelPending}
              className="inline-flex min-h-[40px] items-center justify-center rounded-[var(--radius-sm)] px-[var(--space-3)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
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

      {error && (
        <div
          role="alert"
          className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-error-soft)',
            color: 'var(--color-error)',
          }}
        >
          <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {showFileList && files.length > 0 && (
        <ul
          className="divide-y overflow-hidden rounded-[var(--radius-md)] border"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          {files.map((file, index) => (
            <li
              key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
              className="flex items-center justify-between gap-[var(--space-3)] px-[var(--space-3)] py-[var(--space-2)]"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <div className="flex min-w-0 items-center gap-[var(--space-3)]">
                <FileIcon
                  size={18}
                  strokeWidth={1.75}
                  className="shrink-0"
                  style={{ color: 'var(--color-text-muted)' }}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p
                    className="truncate font-medium"
                    style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                  >
                    {file.name}
                  </p>
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {formatFileSize(file.size)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleRemove(index)}
                disabled={disabled}
                aria-label={`${t('dropzone.removePrefix')}${file.name}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                style={{
                  color: 'var(--color-text-muted)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <X size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
