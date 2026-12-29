import { AlertTriangle, Check, Copy } from 'lucide-react';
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
import type { DownloadableFileItem } from '../../../lib/download';
import type { PdfToTextOutputMode } from './textFormatting';

export interface PdfToTextResultPanelProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  outputMode: PdfToTextOutputMode;
  succeededCount: number;
  scannedCount: number;
  totalQueuedInRun: number;
  totalWords: number;
  totalChars: number;
  downloadItems: readonly DownloadableFileItem[];
  zipBlob: Blob | null;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
  previewText: string;
  copied: boolean;
  onCopy: () => void;
}

export function PdfToTextResultPanel({
  status,
  progress,
  statusMessage,
  outputMode,
  succeededCount,
  scannedCount,
  totalQueuedInRun,
  totalWords,
  totalChars,
  downloadItems,
  zipBlob,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
  previewText,
  copied,
  onCopy,
}: PdfToTextResultPanelProps) {
  const { locale, t } = useI18n();
  const isSingleDownload = downloadItems.length === 1;
  const totalBytes = downloadItems.reduce((sum, item) => sum + item.blob.size, 0);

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
              ? t('pdfToText.noTextWarning')
              : scannedCount === 1
                ? t('pdfToText.noTextBatchOneBefore')
                : t('pdfToText.noTextBatchManyBefore').replace('{count}', String(scannedCount))}{' '}
            {totalQueuedInRun > 1 && (
              <>
                <a
                  href={localizePath('/pdf/ocr', locale)}
                  className="font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ outlineColor: 'var(--color-accent)' }}
                >
                  {t('pdfToText.scannedLink')}
                </a>{' '}
                {t('pdfToText.noTextAfter')}
              </>
            )}
          </p>
        </div>
      )}

      {status === 'success' && downloadItems.length > 0 && (
        <div className="space-y-[var(--space-4)]">
          <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-0.5">
              {isSingleDownload ? (
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {outputMode === 'combined' && succeededCount > 1 && (
                    <>
                      {t('pdfToText.combinedSummaryLabel').replace('{count}', String(succeededCount))}
                      {' · '}
                    </>
                  )}
                  {totalWords.toLocaleString()}{' '}
                  {t(totalWords === 1 ? 'pdfToText.wordSingular' : 'pdfToText.wordPlural')} ·{' '}
                  {totalChars.toLocaleString()} {t('pdfToText.charsLabel')}
                </p>
              ) : (
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {downloadItems.length} {t('pdfToText.batchFilesLabel')} ·{' '}
                  {totalWords.toLocaleString()}{' '}
                  {t(totalWords === 1 ? 'pdfToText.wordSingular' : 'pdfToText.wordPlural')} ·{' '}
                  {formatFileSize(totalBytes)}
                  {zipBlob ? ` · ZIP ${formatFileSize(zipBlob.size)}` : ''}
                </p>
              )}
            </div>

            {previewText && (
              <button
                type="button"
                onClick={onCopy}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: copied ? 'var(--color-success)' : 'var(--color-border)',
                  color: copied ? 'var(--color-success)' : 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {copied ? (
                  <>
                    <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('pdfToText.copied')}</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('pdfToText.copyText')}</span>
                  </>
                )}
              </button>
            )}
          </div>

          <BatchDownloadControls
            items={downloadItems}
            zipBlob={downloadItems.length > 1 ? zipBlob : null}
            zipFilename="pdf-to-text.zip"
            downloadMode={downloadMode}
            onDownloadModeChange={onDownloadModeChange}
            onDownloadAllSeparately={onDownloadAllSeparately}
            editableName
            singleDownloadLabel={t('pdfToText.downloadTxt')}
          />

          {previewText && (
            <textarea
              readOnly
              value={previewText}
              aria-label={t('pdfToText.textareaAria')}
              rows={12}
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
