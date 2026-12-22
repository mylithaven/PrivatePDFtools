import { Download } from 'lucide-react';
import { useI18n } from '../i18n';
import { formatFileSize } from '../lib/format';

export interface DownloadButtonProps {
  blob: Blob | null;
  filename: string;
  label?: string;
  showSize?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
  className?: string;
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
  onDownloaded,
}: DownloadButtonProps) {
  const { t } = useI18n();
  const resolvedLabel = label ?? t('downloadButton.label');
  const isDisabled = disabled || !blob;
  const isSecondary = variant === 'secondary';

  const handleDownload = () => {
    if (!blob || disabled) return;

    const objectUrl = URL.createObjectURL(blob);
    try {
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = filename;
      link.rel = 'noopener';
      document.body.appendChild(link);
      link.click();
      link.remove();
      onDownloaded?.();
    } finally {
      // Defer revocation slightly so mobile browsers finish initiating the download
      window.setTimeout(() => {
        URL.revokeObjectURL(objectUrl);
      }, 1000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={isDisabled}
      className={`inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto ${
        isSecondary ? 'border' : ''
      } ${className}`}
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
}
