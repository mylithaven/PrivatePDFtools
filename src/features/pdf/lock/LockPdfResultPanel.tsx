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
import type { LockPdfResult } from '../../../services/lockPdfService';

export interface LockPdfResultPanelProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  results: readonly LockPdfResult[];
  pageCount: number | null;
  zipBlob: Blob | null;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
}

export function LockPdfResultPanel({
  status,
  progress,
  statusMessage,
  results,
  pageCount,
  zipBlob,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: LockPdfResultPanelProps) {
  const { t } = useI18n();
  const totalBytes = results.reduce((sum, item) => sum + item.blob.size, 0);
  const hadWarnings = results.some((item) => item.hadWarnings);
  const single = results.length === 1 ? results[0] : null;

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />

      {status === 'success' && results.length > 0 && (
        <div className="space-y-[var(--space-4)]">
          <div className="space-y-0.5">
            <p
              className="tabular-nums"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
            >
              {single ? (
                <>
                  {single.name} · {formatFileSize(single.blob.size)}
                  {pageCount !== null &&
                    pageCount > 0 &&
                    ` · ${pageCount} ${
                      pageCount === 1
                        ? t('lockPdf.pageSingular')
                        : t('lockPdf.pagePlural')
                    }`}
                </>
              ) : (
                <>
                  {results.length} {t('lockPdf.batchLockedLabel')} · {formatFileSize(totalBytes)}
                  {zipBlob ? ` · ZIP ${formatFileSize(zipBlob.size)}` : ''}
                </>
              )}
            </p>
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('lockPdf.successSummary')}
              {hadWarnings ? t('lockPdf.warningsSuffix') : ''}
            </p>
          </div>

          <BatchDownloadControls
            items={results.map((item) => ({ name: item.name, blob: item.blob }))}
            zipBlob={results.length > 1 ? zipBlob : null}
            zipFilename="locked-pdfs.zip"
            downloadMode={downloadMode}
            onDownloadModeChange={onDownloadModeChange}
            onDownloadAllSeparately={onDownloadAllSeparately}
            editableName
            singleDownloadLabel={t('lockPdf.downloadPdf')}
          />
        </div>
      )}
    </div>
  );
}
