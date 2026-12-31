import { BatchDownloadControls, type BatchDownloadMode } from '../../../components/BatchDownloadControls';
import { BatchResultSummary } from '../../../components/BatchResultSummary';
import { ProcessingStatus, type ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import type { CompressImageItem } from './useImageCompress';

export interface ImageCompressResultPanelProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  items: CompressImageItem[];
  zipBlob: Blob | null;
  zipFilename: string;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
}

export function ImageCompressResultPanel({
  status,
  progress,
  statusMessage,
  items,
  zipBlob,
  zipFilename,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: ImageCompressResultPanelProps) {
  const { t } = useI18n();

  const completedResults = items
    .map((item) => item.result)
    .filter((res): res is NonNullable<typeof res> => res !== null);
  const hasAllResults = items.length > 0 && completedResults.length === items.length;
  const totalOriginal = completedResults.reduce((sum, res) => sum + res.originalSize, 0);
  const totalCompressed = completedResults.reduce((sum, res) => sum + res.newSize, 0);
  const largerCount = completedResults.filter((res) => res.newSize > res.originalSize).length;
  const targetUnmetCount = completedResults.filter((res) => res.targetMet === false).length;

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />

      {hasAllResults && status === 'success' && (
        <div className="space-y-[var(--space-4)]">
          <BatchResultSummary
            originalSize={totalOriginal}
            resultSize={totalCompressed}
            fileCount={completedResults.length}
            largerCount={largerCount}
            targetUnmetCount={targetUnmetCount}
          />

          <BatchDownloadControls
            items={completedResults.map((res) => ({ blob: res.blob, name: res.name }))}
            zipBlob={completedResults.length > 1 ? zipBlob : null}
            zipFilename={zipFilename || 'compressed-images.zip'}
            downloadMode={downloadMode}
            onDownloadModeChange={onDownloadModeChange}
            onDownloadAllSeparately={onDownloadAllSeparately}
            editableName
            singleDownloadLabel={t('imageCompress.downloadImage')}
            zipDownloadLabel={t('imageCompress.downloadZip')}
          />
        </div>
      )}
    </div>
  );
}
