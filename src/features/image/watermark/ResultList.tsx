import { AlertTriangle } from 'lucide-react';
import { BatchDownloadControls, type BatchDownloadMode } from '../../../components/BatchDownloadControls';
import { BatchResultSummary } from '../../../components/BatchResultSummary';
import { DownloadButton } from '../../../components/DownloadButton';
import { ProcessingStatus, type ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { WatermarkBatchResult } from '../../../services/watermarkImageService';

export interface ResultListProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  batchResult: WatermarkBatchResult | null;
  downloadMode: BatchDownloadMode;
  isTargetMode: boolean;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
}

export function ResultList({
  status,
  progress,
  statusMessage,
  batchResult,
  downloadMode,
  isTargetMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: ResultListProps) {
  const { t } = useI18n();

  const items = batchResult?.items ?? [];
  const totalOriginal = items.reduce((sum, item) => sum + item.originalSize, 0);
  const totalOutput = items.reduce((sum, item) => sum + item.blob.size, 0);
  const largerCount = items.filter((item) => item.blob.size > item.originalSize).length;
  const targetUnmetCount = items.filter((item) => item.targetMet === false).length;

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />
      {batchResult && status === 'success' && items.length > 0 && (
        <div className="space-y-[var(--space-4)]">
          <BatchResultSummary
            originalSize={totalOriginal}
            resultSize={totalOutput}
            fileCount={items.length}
            largerCount={largerCount}
            targetUnmetCount={targetUnmetCount}
          />

          <BatchDownloadControls
            items={items.map((item) => ({ blob: item.blob, name: item.name }))}
            zipBlob={items.length > 1 ? batchResult.zipBlob : null}
            zipFilename={batchResult.zipName}
            downloadMode={downloadMode}
            onDownloadModeChange={onDownloadModeChange}
            onDownloadAllSeparately={onDownloadAllSeparately}
            editableName={items.length === 1}
            singleDownloadLabel={t('imageWatermark.downloadSingle')}
            zipDownloadLabel={t('imageWatermark.downloadZip')}
          />

          {items.length > 1 && (
            <ul className="space-y-[var(--space-2)]">
              {items.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-col gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <div className="min-w-0 text-[var(--text-sm)]">
                    <p className="truncate font-medium" style={{ color: 'var(--color-text)' }}>
                      {item.name}
                    </p>
                    <p
                      className="tabular-nums text-[var(--text-xs)]"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {item.width} × {item.height} px · {formatFileSize(item.originalSize)} →{' '}
                      {formatFileSize(item.blob.size)}
                      {isTargetMode && item.usedQuality !== undefined
                        ? ` · q=${Math.round(item.usedQuality * 100)}%`
                        : ''}
                    </p>
                    {item.targetMet === false && (
                      <p
                        className="mt-1 flex items-start gap-1 text-[var(--text-xs)]"
                        style={{ color: 'var(--color-warning)' }}
                      >
                        <AlertTriangle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
                        <span>
                          {t('imageWatermark.targetNotMet').replace(
                            '{size}',
                            formatFileSize(item.blob.size)
                          )}
                        </span>
                      </p>
                    )}
                  </div>
                  <DownloadButton
                    blob={item.blob}
                    filename={item.name}
                    label={t('imageWatermark.downloadSingle')}
                    variant="secondary"
                  />
                </li>
              ))}
            </ul>
          )}

          {items.length === 1 && items[0].targetMet === false && (
            <p
              className="flex items-start gap-1.5 text-[var(--text-xs)]"
              style={{ color: 'var(--color-warning)' }}
            >
              <AlertTriangle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                {t('imageWatermark.targetNotMet').replace(
                  '{size}',
                  formatFileSize(items[0].blob.size)
                )}
              </span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
