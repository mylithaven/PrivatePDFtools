import { AlertTriangle } from 'lucide-react';
import {
  BatchDownloadControls,
  type BatchDownloadMode,
} from '../../../components/BatchDownloadControls';
import {
  ProcessingStatus,
  type ProcessingState,
} from '../../../components/ProcessingStatus';
import { localizePath, useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { PdfToWordResult } from '../../../services/pdfToWordService';

export interface PdfToWordResultPanelProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  results: readonly PdfToWordResult[];
  scannedCount: number;
  totalQueuedInRun: number;
  previewText: string;
  zipBlob: Blob | null;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
}

export function PdfToWordResultPanel({
  status,
  progress,
  statusMessage,
  results,
  scannedCount,
  totalQueuedInRun,
  previewText,
  zipBlob,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: PdfToWordResultPanelProps) {
  const { locale, t } = useI18n();
  const downloadable = results.filter((item): item is PdfToWordResult & { blob: Blob } =>
    Boolean(item.hasText && item.blob)
  );
  const single = downloadable.length === 1 ? downloadable[0] : null;
  const totalBytes = downloadable.reduce((sum, item) => sum + item.blob.size, 0);
  const totalWords = downloadable.reduce((sum, item) => sum + item.wordCount, 0);

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />

      {scannedCount > 0 && status !== 'processing' && status !== 'idle' && (
        <div
          className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-sm)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-warning)',
            color: 'var(--color-warning)',
          }}
        >
          <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="leading-snug">
            {totalQueuedInRun <= 1
              ? t('pdfToWord.noTextBefore')
              : scannedCount === 1
                ? t('pdfToWord.noTextBatchOneBefore')
                : t('pdfToWord.noTextBatchManyBefore').replace('{count}', String(scannedCount))}{' '}
            <a
              href={localizePath('/pdf/ocr', locale)}
              className="font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ outlineColor: 'var(--color-accent)' }}
            >
              {t('pdfToWord.noticeScannedLink')}
            </a>{' '}
            {t('pdfToWord.noTextAfter')}
          </p>
        </div>
      )}

      {status === 'success' && downloadable.length > 0 && (
        <div className="space-y-[var(--space-4)]">
          <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-0.5">
              {single ? (
                <>
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {single.name} · {formatFileSize(single.blob.size)}
                  </p>
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {single.wordCount.toLocaleString()}{' '}
                    {single.wordCount === 1
                      ? t('pdfToWord.wordSingular')
                      : t('pdfToWord.wordPlural')}{' '}
                    ·{' '}
                    {t('pdfToWord.statsCharsAndMode').replace(
                      '{chars}',
                      single.characterCount.toLocaleString()
                    )}
                  </p>
                </>
              ) : (
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {downloadable.length} {t('pdfToWord.batchFilesLabel')} ·{' '}
                  {totalWords.toLocaleString()}{' '}
                  {totalWords === 1 ? t('pdfToWord.wordSingular') : t('pdfToWord.wordPlural')} ·{' '}
                  {formatFileSize(totalBytes)}
                  {zipBlob ? ` · ZIP ${formatFileSize(zipBlob.size)}` : ''}
                </p>
              )}
            </div>
          </div>

          <BatchDownloadControls
            items={downloadable.map((item) => ({ name: item.name, blob: item.blob }))}
            zipBlob={downloadable.length > 1 ? zipBlob : null}
            zipFilename="pdf-to-word.zip"
            downloadMode={downloadMode}
            onDownloadModeChange={onDownloadModeChange}
            onDownloadAllSeparately={onDownloadAllSeparately}
            editableName
            singleDownloadLabel={t('pdfToWord.downloadDocx')}
          />

          {single && previewText && (
            <textarea
              readOnly
              value={previewText}
              aria-label={t('pdfToWord.previewTextareaAria')}
              rows={10}
              className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-sm)',
                fontFamily: 'var(--font-mono)',
                outlineColor: 'var(--color-accent)',
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}
