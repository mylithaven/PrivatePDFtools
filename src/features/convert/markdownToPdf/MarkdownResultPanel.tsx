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
import type { MarkdownToPdfResult } from '../../../services/markdownToPdfService';

export interface MarkdownResultPanelProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  results: readonly MarkdownToPdfResult[];
  zipBlob: Blob | null;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
}

export function MarkdownResultPanel({
  status,
  progress,
  statusMessage,
  results,
  zipBlob,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: MarkdownResultPanelProps) {
  const { t } = useI18n();
  const single = results.length === 1 ? results[0] : null;
  const totalBytes = results.reduce((sum, item) => sum + item.blob.size, 0);
  const totalPages = results.reduce((sum, item) => sum + item.pageCount, 0);
  const totalReplaced = results.reduce((sum, item) => sum + item.replacedUnsupportedChars, 0);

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
                {t(single.pageCount === 1 ? 'markdownToPdf.pageSingular' : 'markdownToPdf.pagePlural')}{' '}
                · {formatFileSize(single.blob.size)}
              </>
            ) : (
              <>
                {results.length} {t('markdownToPdf.batchFilesLabel')} · {totalPages}{' '}
                {t(totalPages === 1 ? 'markdownToPdf.pageSingular' : 'markdownToPdf.pagePlural')} ·{' '}
                {formatFileSize(totalBytes)}
                {zipBlob ? ` · ZIP ${formatFileSize(zipBlob.size)}` : ''}
              </>
            )}
          </p>

          <BatchDownloadControls
            items={results.map((item) => ({ name: item.name, blob: item.blob }))}
            zipBlob={results.length > 1 ? zipBlob : null}
            zipFilename="markdown-pdfs.zip"
            downloadMode={downloadMode}
            onDownloadModeChange={onDownloadModeChange}
            onDownloadAllSeparately={onDownloadAllSeparately}
            editableName
            singleDownloadLabel={t('markdownToPdf.downloadPdf')}
          />

          {totalReplaced > 0 && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2.5 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-warning)',
              }}
            >
              <AlertTriangle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                {totalReplaced === 1
                  ? t('markdownToPdf.replacedCharsOne')
                  : t('markdownToPdf.replacedCharsMany').replace('{count}', String(totalReplaced))}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
