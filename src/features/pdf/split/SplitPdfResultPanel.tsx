import {
  BatchDownloadControls,
  type BatchDownloadMode,
} from '../../../components/BatchDownloadControls';
import { DownloadButton } from '../../../components/DownloadButton';
import { ProcessingStatus, type ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { PdfOutputFile } from '../../../services/pdfService';

export interface SplitPdfResultPanelProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  outputFiles: PdfOutputFile[];
  zipBlob: Blob | null;
  zipName: string;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
}

export function SplitPdfResultPanel({
  status,
  progress,
  statusMessage,
  outputFiles,
  zipBlob,
  zipName,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: SplitPdfResultPanelProps) {
  const { t } = useI18n();

  if (status === 'idle' && outputFiles.length === 0) {
    return null;
  }

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />

      {status === 'success' && outputFiles.length > 0 && (
        <div className="space-y-[var(--space-4)]">
          <BatchDownloadControls
            items={outputFiles.map((entry) => ({ blob: entry.blob, name: entry.name }))}
            zipBlob={outputFiles.length > 1 ? zipBlob : null}
            zipFilename={zipName}
            downloadMode={downloadMode}
            onDownloadModeChange={onDownloadModeChange}
            onDownloadAllSeparately={onDownloadAllSeparately}
            editableName={outputFiles.length === 1}
            singleDownloadLabel={t('splitPdf.downloadPdf')}
            zipDownloadLabel={t('splitPdf.downloadZip')}
          />

          {outputFiles.length > 1 && (
            <ul className="space-y-[var(--space-2)]">
              {outputFiles.map((entry) => (
                <li
                  key={entry.name}
                  className="flex flex-col gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <div className="min-w-0 text-[var(--text-sm)]">
                    <p className="truncate font-medium" style={{ color: 'var(--color-text)' }}>
                      {entry.name}
                    </p>
                    <p
                      className="tabular-nums text-[var(--text-xs)]"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {entry.pageCount === 1
                        ? t('splitPdf.pageCountOne')
                        : t('splitPdf.pageCountMany').replace('{count}', String(entry.pageCount))}{' '}
                      · {formatFileSize(entry.blob.size)}
                    </p>
                  </div>
                  <DownloadButton
                    blob={entry.blob}
                    filename={entry.name}
                    label={t('splitPdf.downloadPdf')}
                    variant="secondary"
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
