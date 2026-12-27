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
}

export function ResultList({
  status,
  progress,
  statusMessage,
  batchResult,
}: ResultListProps) {
  const { t } = useI18n();

  return (
    <>
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />
      {batchResult && status === 'success' && (
        <div className="mt-[var(--space-4)] space-y-[var(--space-3)]">
          {batchResult.zipBlob && (
            <div
              className="flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:flex-row sm:items-center sm:justify-between"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="text-[var(--text-sm)]">
                <p className="font-medium" style={{ color: 'var(--color-text)' }}>
                  {batchResult.zipName}
                </p>
                <p className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {t('imageWatermark.zipCountSummary').replace(
                    '{count}',
                    String(batchResult.items.length)
                  )}{' '}
                  · {formatFileSize(batchResult.zipBlob.size)}
                </p>
              </div>
              <DownloadButton
                blob={batchResult.zipBlob}
                filename={batchResult.zipName}
                label={t('imageWatermark.downloadZip')}
                showSize={true}
              />
            </div>
          )}

          <ul className="space-y-[var(--space-2)]">
            {batchResult.items.map((item) => (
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
                    {item.width} × {item.height} px · {formatFileSize(item.blob.size)}
                  </p>
                </div>
                <DownloadButton
                  blob={item.blob}
                  filename={item.name}
                  label={t('imageWatermark.downloadSingle')}
                  variant={batchResult.zipBlob ? 'secondary' : 'primary'}
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
