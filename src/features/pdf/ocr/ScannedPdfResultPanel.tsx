import { AlertTriangle, Check, Copy } from 'lucide-react';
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
import type { DownloadableFileItem } from '../../../lib/download';
import type { OcrLanguage } from '../../../services/ocrService';
import type { PdfOcrOutputMode } from './scannedPdfOcrConfig';

export interface ScannedPdfResultPanelProps {
  language: OcrLanguage;
  localizedLangName: string;
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  outputMode: PdfOcrOutputMode;
  succeededCount: number;
  noTextCount: number;
  singlePageCount: number;
  totalQueuedInRun: number;
  wordCount: number;
  avgConfidence: number;
  downloadItems: readonly DownloadableFileItem[];
  zipBlob: Blob | null;
  zipFilename: string;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
  previewText: string;
  copied: boolean;
  onCopy: () => void;
}

export function ScannedPdfResultPanel({
  language,
  localizedLangName,
  status,
  progress,
  statusMessage,
  outputMode,
  succeededCount,
  noTextCount,
  singlePageCount,
  totalQueuedInRun,
  wordCount,
  avgConfidence,
  downloadItems,
  zipBlob,
  zipFilename,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
  previewText,
  copied,
  onCopy,
}: ScannedPdfResultPanelProps) {
  const { t } = useI18n();
  const isSingleDownload = downloadItems.length === 1;
  const totalBytes = downloadItems.reduce((sum, item) => sum + item.blob.size, 0);

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />

      {noTextCount > 0 && status !== 'processing' && status !== 'idle' && (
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
              ? (singlePageCount === 1
                  ? t('pdfOcr.noTextOnePage')
                  : t('pdfOcr.noTextManyPages')
                )
                  .replace('{lang}', localizedLangName)
                  .replace('{count}', String(singlePageCount))
              : noTextCount === 1
                ? t('pdfOcr.noTextBatchOne').replace('{lang}', localizedLangName)
                : t('pdfOcr.noTextBatchMany')
                    .replace('{count}', String(noTextCount))
                    .replace('{lang}', localizedLangName)}
          </p>
        </div>
      )}

      {status === 'success' && downloadItems.length > 0 && (
        <div className="space-y-[var(--space-4)]">
          <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
            <p
              className="tabular-nums"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
            >
              {isSingleDownload ? (
                <>
                  {outputMode === 'combined' && succeededCount > 1 && (
                    <>
                      {t('pdfOcr.combinedSummaryLabel').replace(
                        '{count}',
                        String(succeededCount)
                      )}
                      {' · '}
                    </>
                  )}
                  {wordCount.toLocaleString()}{' '}
                  {t(wordCount === 1 ? 'pdfOcr.wordSingular' : 'pdfOcr.wordPlural')}
                  {' · '}
                  {t('pdfOcr.avgConfidence').replace('{confidence}', String(avgConfidence))}
                </>
              ) : (
                <>
                  {downloadItems.length} {t('pdfOcr.batchFilesLabel')} ·{' '}
                  {wordCount.toLocaleString()}{' '}
                  {t(wordCount === 1 ? 'pdfOcr.wordSingular' : 'pdfOcr.wordPlural')} ·{' '}
                  {t('pdfOcr.avgConfidence').replace('{confidence}', String(avgConfidence))} ·{' '}
                  {formatFileSize(totalBytes)}
                  {zipBlob ? ` · ZIP ${formatFileSize(zipBlob.size)}` : ''}
                </>
              )}
            </p>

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
                    <span>{t('pdfOcr.copied')}</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('pdfOcr.copyText')}</span>
                  </>
                )}
              </button>
            )}
          </div>

          <BatchDownloadControls
            items={downloadItems}
            zipBlob={downloadItems.length > 1 ? zipBlob : null}
            zipFilename={zipFilename}
            downloadMode={downloadMode}
            onDownloadModeChange={onDownloadModeChange}
            onDownloadAllSeparately={onDownloadAllSeparately}
            singleDownloadLabel={t('pdfOcr.downloadTxt')}
            editableName={isSingleDownload}
          />

          {previewText && (
            <textarea
              readOnly
              value={previewText}
              aria-label={t('pdfOcr.textareaAria')}
              rows={12}
              className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-sm)',
                fontFamily: language === 'eng' ? 'var(--font-mono)' : 'var(--font-sans)',
                outlineColor: 'var(--color-accent)',
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}
