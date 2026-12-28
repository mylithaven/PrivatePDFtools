import { AlertTriangle, Download } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { ProcessingStatus, type ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { CompressPdfBatchResult } from '../../../services/pdfService';
import type { CompressPdfDownloadMode } from './CompressPdfSettings';

export interface CompressPdfResultPanelProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  batchResult: CompressPdfBatchResult | null;
  singleFile: File | null;
  zipBlob: Blob | null;
  downloadMode: CompressPdfDownloadMode;
  onDownloadAllSeparately: () => void;
}

export function CompressPdfResultPanel({
  status,
  progress,
  statusMessage,
  batchResult,
  singleFile,
  zipBlob,
  downloadMode,
  onDownloadAllSeparately,
}: CompressPdfResultPanelProps) {
  const { t } = useI18n();

  const singleResult =
    batchResult && batchResult.results.length === 1 ? batchResult.results[0] : null;
  const singleDiffPercent = singleResult
    ? Math.round(
        ((singleResult.compressedSize - singleResult.originalSize) /
          Math.max(1, singleResult.originalSize)) *
          100
      )
    : 0;
  const batchDiffPercent = batchResult
    ? Math.round(
        ((batchResult.totalCompressedSize - batchResult.totalOriginalSize) /
          Math.max(1, batchResult.totalOriginalSize)) *
          100
      )
    : 0;
  const batchHasLarger = Boolean(batchResult?.results.some((r) => r.isLarger));
  const separateButtonIsPrimary = downloadMode === 'separate';

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />

      {batchResult && status === 'success' && (
        <div className="space-y-[var(--space-4)]">
          <div
            className="grid grid-cols-3 gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div>
              <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                {t('compressPdf.statOriginal')}
              </p>
              <p
                className="mt-0.5 font-semibold tabular-nums"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                {formatFileSize(batchResult.totalOriginalSize)}
              </p>
            </div>
            <div>
              <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                {t('compressPdf.statResult')}
              </p>
              <p
                className="mt-0.5 font-semibold tabular-nums"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                {formatFileSize(batchResult.totalCompressedSize)}
              </p>
            </div>
            <div>
              <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                {t('compressPdf.statChange')}
              </p>
              <p
                className="mt-0.5 font-semibold tabular-nums"
                style={{
                  color:
                    (singleResult ? singleResult.isLarger : batchDiffPercent >= 0)
                      ? 'var(--color-warning)'
                      : 'var(--color-success)',
                  fontSize: 'var(--text-sm)',
                }}
              >
                {singleResult
                  ? singleDiffPercent > 0
                    ? `+${singleDiffPercent}%`
                    : `${singleDiffPercent}%`
                  : batchDiffPercent > 0
                    ? `+${batchDiffPercent}%`
                    : `${batchDiffPercent}%`}
              </p>
            </div>
          </div>

          {singleResult && singleResult.isLarger && (
            <div
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-warning)',
              }}
            >
              <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">{t('compressPdf.largerWarning')}</p>
            </div>
          )}

          {!singleResult && batchHasLarger && (
            <div
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-warning)',
              }}
            >
              <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">{t('compressPdf.batchLargerWarning')}</p>
            </div>
          )}

          {singleResult && singleFile ? (
            <div className="flex flex-col gap-[var(--space-2)] sm:flex-row sm:items-center sm:justify-end">
              {singleResult.isLarger ? (
                <>
                  <DownloadButton
                    blob={singleResult.blob}
                    filename={singleResult.name}
                    label={t('compressPdf.downloadAnyway')}
                    variant="secondary"
                  />
                  <DownloadButton
                    blob={singleFile}
                    filename={singleFile.name}
                    label={t('compressPdf.downloadOriginal')}
                    variant="primary"
                  />
                </>
              ) : (
                <DownloadButton
                  blob={singleResult.blob}
                  filename={singleResult.name}
                  label={t('compressPdf.downloadCompressed')}
                />
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-[var(--space-2)] sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={onDownloadAllSeparately}
                className={`inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 sm:w-auto ${
                  separateButtonIsPrimary ? '' : 'border'
                }`}
                style={{
                  backgroundColor: separateButtonIsPrimary
                    ? 'var(--color-accent)'
                    : 'var(--color-surface)',
                  borderColor: separateButtonIsPrimary ? undefined : 'var(--color-border)',
                  color: separateButtonIsPrimary ? '#ffffff' : 'var(--color-text)',
                  fontSize: 'var(--text-sm)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <Download size={18} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                <span>{t('compressPdf.downloadAllSeparately')}</span>
              </button>
              {zipBlob && (
                <DownloadButton
                  blob={zipBlob}
                  filename="compressed-pdfs.zip"
                  label={t('compressPdf.downloadZip')}
                  showSize
                  variant={separateButtonIsPrimary ? 'secondary' : 'primary'}
                />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
