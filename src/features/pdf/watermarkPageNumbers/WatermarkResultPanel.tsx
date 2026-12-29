import {
  BatchDownloadControls,
  type BatchDownloadMode,
} from '../../../components/BatchDownloadControls';
import {
  ProcessingStatus,
  type ProcessingState,
} from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { PdfOutputFile } from '../../../services/pdfService';

export interface WatermarkResultPanelProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  results: readonly PdfOutputFile[];
  zipBlob: Blob | null;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
}

export function WatermarkResultPanel({
  status,
  progress,
  statusMessage,
  results,
  zipBlob,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: WatermarkResultPanelProps) {
  const { t } = useI18n();
  const totalBytes = results.reduce((sum, item) => sum + item.blob.size, 0);
  const totalPages = results.reduce((sum, item) => sum + item.pageCount, 0);
  const single = results.length === 1 ? results[0] : null;

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />

      {status === 'success' && results.length > 0 && (
        <div className="space-y-[var(--space-4)]">
          <p
            className="tabular-nums"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {single ? (
              <>
                {single.name} · {single.pageCount}{' '}
                {t(
                  single.pageCount === 1
                    ? 'watermarkPdf.pageSingular'
                    : 'watermarkPdf.pagePlural'
                )}{' '}
                · {formatFileSize(single.blob.size)}
              </>
            ) : (
              <>
                {results.length} {t('watermarkPdf.batchFilesLabel')} · {totalPages}{' '}
                {t(totalPages === 1 ? 'watermarkPdf.pageSingular' : 'watermarkPdf.pagePlural')} ·{' '}
                {formatFileSize(totalBytes)}
                {zipBlob ? ` · ZIP ${formatFileSize(zipBlob.size)}` : ''}
              </>
            )}
          </p>

          <BatchDownloadControls
            items={results.map((item) => ({ name: item.name, blob: item.blob }))}
            zipBlob={results.length > 1 ? zipBlob : null}
            zipFilename="watermarked-pdfs.zip"
            downloadMode={downloadMode}
            onDownloadModeChange={onDownloadModeChange}
            onDownloadAllSeparately={onDownloadAllSeparately}
            editableName
            singleDownloadLabel={t('watermarkPdf.downloadPdf')}
          />
        </div>
      )}
    </div>
  );
}
