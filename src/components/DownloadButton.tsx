import { useId, useState } from 'react';
import { Download } from 'lucide-react';
import { useI18n } from '../i18n';
import { downloadBlob } from '../lib/download';
import {
  buildEditableDownloadFilename,
  MAX_OUTPUT_FILENAME_BASE_LENGTH,
  splitFilenameParts,
} from '../lib/fileNames';
import { formatFileSize } from '../lib/format';

export interface DownloadButtonProps {
  blob: Blob | null;
  filename: string;
  label?: string;
  showSize?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
  className?: string;
  /**
   * Opt-in editable base filename field for single-file results only.
   * Keeps the file extension fixed and falls back to `filename` when empty.
   */
  editableName?: boolean;
  /** Optional callback fired with the resolved filename whenever the user edits the name. */
  onEditedNameChange?: (resolvedFilename: string) => void;
  onDownloaded?: () => void;
}

export function DownloadButton({
  blob,
  filename,
  label,
  showSize = false,
  disabled = false,
  variant = 'primary',
  className = '',
  editableName = false,
  onEditedNameChange,
  onDownloaded,
}: DownloadButtonProps) {
  const { t } = useI18n();
  const inputId = useId();
  const [edited, setEdited] = useState<{ sourceFilename: string; value: string } | null>(null);

  const resolvedLabel = label ?? t('downloadButton.label');
  const isDisabled = disabled || !blob;
  const isSecondary = variant === 'secondary';

  const { base: autoBase, extension } = splitFilenameParts(filename);
  const inputValue = edited && edited.sourceFilename === filename ? edited.value : autoBase;
  const charCount = Array.from(inputValue).length;
  const showCharCounter = charCount >= MAX_OUTPUT_FILENAME_BASE_LENGTH - 10;
  const resolvedFilename = editableName
    ? buildEditableDownloadFilename(inputValue, filename)
    : filename;

  const handleDownload = () => {
    if (!blob || disabled) return;
    downloadBlob(blob, resolvedFilename);
    onDownloaded?.();
  };

  const button = (
    <button
      type="button"
      onClick={handleDownload}
      disabled={isDisabled}
      className={`inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto ${
        isSecondary ? 'border' : ''
      } ${editableName ? '' : className}`}
      style={{
        backgroundColor: isSecondary ? 'var(--color-surface)' : 'var(--color-accent)',
        borderColor: isSecondary ? 'var(--color-border)' : undefined,
        color: isSecondary ? 'var(--color-text)' : '#ffffff',
        fontSize: 'var(--text-sm)',
        outlineColor: 'var(--color-accent)',
      }}
    >
      <Download size={18} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">{resolvedLabel}</span>
      {showSize && blob && (
        <span className="whitespace-nowrap opacity-85 tabular-nums">
          ({formatFileSize(blob.size)})
        </span>
      )}
    </button>
  );

  if (!editableName) {
    return button;
  }

  return (
    <div className={`flex w-full flex-col gap-[var(--space-2)] sm:w-auto sm:flex-row sm:items-end ${className}`}>
      <div className="min-w-0 flex-1 space-y-1 sm:w-64 sm:flex-none">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={inputId}
            className="block font-medium"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
          >
            {t('downloadButton.fileNameLabel')}
          </label>
          {showCharCounter && (
            <span
              className="shrink-0 tabular-nums"
              style={{
                color:
                  charCount >= MAX_OUTPUT_FILENAME_BASE_LENGTH
                    ? 'var(--color-warning)'
                    : 'var(--color-text-muted)',
                fontSize: '11px',
              }}
            >
              {charCount}/{MAX_OUTPUT_FILENAME_BASE_LENGTH}
            </span>
          )}
        </div>
        <div
          className="flex min-h-[44px] items-stretch overflow-hidden rounded-[var(--radius-md)] border focus-within:outline-2 focus-within:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            outlineColor: 'var(--color-accent)',
            opacity: isDisabled ? 0.6 : 1,
          }}
        >
          <input
            id={inputId}
            type="text"
            value={inputValue}
            disabled={isDisabled}
            maxLength={MAX_OUTPUT_FILENAME_BASE_LENGTH}
            placeholder={autoBase}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => {
              const nextValue = e.target.value;
              setEdited({ sourceFilename: filename, value: nextValue });
              onEditedNameChange?.(buildEditableDownloadFilename(nextValue, filename));
            }}
            className="min-h-[44px] min-w-0 flex-1 bg-transparent px-[var(--space-3)] outline-none disabled:cursor-not-allowed"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          />
          {extension && (
            <span
              dir="ltr"
              className="flex shrink-0 items-center border-l px-[var(--space-2)] font-mono"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
                fontSize: 'var(--text-xs)',
              }}
            >
              {extension}
            </span>
          )}
        </div>
      </div>
      {button}
    </div>
  );
}
