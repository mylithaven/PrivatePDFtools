import { AlertCircle, CheckCircle2, Download, Loader2, User } from 'lucide-react';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { ModelDownloadProgress } from '../../../services/backgroundRemovalConfig';

export interface RemoveBgModelCardProps {
  modelReady: boolean;
  checkingCache: boolean;
  cacheAvailable: boolean;
  preferredDevice: string;
  estimatedBytes: number;
  downloadingModel: boolean;
  downloadProgress: ModelDownloadProgress | null;
  downloadError: string | null;
  onDownloadModel: () => void;
  onCancelDownload: () => void;
  onResetModel: () => void;
}

export function RemoveBgModelCard({
  modelReady,
  checkingCache,
  cacheAvailable,
  preferredDevice,
  estimatedBytes,
  downloadingModel,
  downloadProgress,
  downloadError,
  onDownloadModel,
  onCancelDownload,
  onResetModel,
}: RemoveBgModelCardProps) {
  const { t } = useI18n();
  return (
    <div
      className="mb-[var(--space-6)] rounded-[var(--radius-lg)] border p-[var(--space-4)] md:p-[var(--space-5)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)]"
            style={{ backgroundColor: 'var(--color-accent-soft)', color: 'var(--color-accent)' }}
          >
            <User size={20} strokeWidth={1.75} />
          </div>
          <div>
            <h2 className="font-semibold" style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}>
              {t('removeBg.modelCardTitle').replace('{device}', preferredDevice.toUpperCase())}
            </h2>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--color-text-muted)' }}>
              {checkingCache
                ? t('removeBg.checkingCache')
                : modelReady
                  ? t('removeBg.modelCardReadyDesc')
                  : t('removeBg.modelCardDownloadDesc').replace('{size}', formatFileSize(estimatedBytes))}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {checkingCache ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>
              <Loader2 size={14} className="animate-spin" /> {t('removeBg.checkingShort')}
            </span>
          ) : modelReady ? (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={14} /> {t('removeBg.modelReadyBadge')}
              </span>
              <button
                type="button"
                onClick={() => void onResetModel()}
                className="text-xs underline transition-opacity hover:opacity-80"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {t('removeBg.resetCache')}
              </button>
            </div>
          ) : cacheAvailable ? (
            downloadingModel ? (
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-xs font-medium tabular-nums" style={{ color: 'var(--color-text)' }}>
                    {downloadProgress
                      ? `${downloadProgress.percent}% (${formatFileSize(downloadProgress.loadedBytes)} / ${formatFileSize(downloadProgress.totalBytes)})`
                      : t('removeBg.actionDownloading')}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onCancelDownload}
                  className="rounded-[var(--radius-md)] border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('removeBg.cancel')}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => void onDownloadModel()}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[var(--radius-md)] px-4 text-xs font-medium transition-opacity active:opacity-90"
                style={{ backgroundColor: 'var(--color-accent)', color: '#ffffff' }}
              >
                <Download size={14} /> {t('removeBg.downloadModelBtn').replace('{size}', formatFileSize(estimatedBytes))}
              </button>
            )
          ) : (
            <span className="text-xs font-medium text-amber-600">{t('removeBg.cacheUnavailableShort')}</span>
          )}
        </div>
      </div>

      {downloadError && (
        <div className="mt-3 flex items-center gap-2 text-xs text-red-600">
          <AlertCircle size={14} /> {downloadError}
        </div>
      )}
    </div>
  );
}
