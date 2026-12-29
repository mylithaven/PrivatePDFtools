import { AlertTriangle } from 'lucide-react';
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
import type { TextToPdfResult } from '../../../services/pdfService';

export interface TextToPdfResultPanelProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  results: readonly TextToPdfResult[];
  zipBlob: Blob | null;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
}

export function TextToPdfResultPanel({
  status,
  progress,
  statusMessage,
  results,
  zipBlob,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: TextToPdfResultPanelProps) {
  const { t } = useI18n();
  const single = results.length === 1 ? results[0] : null;
  const totalBytes = results.reduce((sum, item) => sum + item.blob.size, 0);
  const totalPages = results.reduce((sum, item) => sum + item.pageCount, 0);
  const totalReplaced = results.reduce((sum, item) => sum + item.replacedCharacters, 0);

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />

      {totalReplaced > 0 && status === 'success' && (
        <div
          className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-warning)',
            color: 'var(--color-warning)',
          }}
        >
          <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="leading-snug">
            {t(totalReplaced === 1 ? 'textToPdf.replacedOne' : 'textToPdf.replacedMany').replace(
              '{count}',
              String(totalReplaced)
            )}
          </p>
        </div>
      )}

      {status === 'success' && results.length > 0 && (
        <div className="space-y-[var(--space-4)]">
          <p
            className="tabular-nums"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {single ? (
              <>
                {single.name} · {formatFileSize(single.blob.size)} · {single.pageCount}{' '}
                {t(single.pageCount === 1 ? 'textToPdf.pageSingular' : 'textToPdf.pagePlural')}
              </>
            ) : (
              <>
                {results.length} {t('textToPdf.batchFilesLabel')} · {totalPages}{' '}
                {t(totalPages === 1 ? 'textToPdf.pageSingular' : 'textToPdf.pagePlural')} ·{' '}
                {formatFileSize(totalBytes)}
                {zipBlob ? ` · ZIP ${formatFileSize(zipBlob.size)}` : ''}
              </>
            )}
          </p>

          <BatchDownloadControls
            items={results.map((item) => ({ name: item.name, blob: item.blob }))}
            zipBlob={results.length > 1 ? zipBlob : null}
            zipFilename="text-to-pdf.zip"
            downloadMode={downloadMode}
            onDownloadModeChange={onDownloadModeChange}
            onDownloadAllSeparately={onDownloadAllSeparately}
            editableName
            singleDownloadLabel={t('textToPdf.downloadPdf')}
          />
        </div>
      )}
    </div>
  );
}
