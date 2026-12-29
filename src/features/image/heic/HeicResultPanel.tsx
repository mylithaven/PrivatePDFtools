import { AlertTriangle } from 'lucide-react';
import { BatchDownloadControls, type BatchDownloadMode } from '../../../components/BatchDownloadControls';
import { BatchResultSummary } from '../../../components/BatchResultSummary';
import { DownloadButton } from '../../../components/DownloadButton';
import { ProcessingStatus, type ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { HeicConvertedItem, HeicFailedItem } from './useHeicConverter';

export interface HeicResultPanelProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  results: HeicConvertedItem[];
  failures: HeicFailedItem[];
  zipBlob: Blob | null;
  zipFilename: string;
  downloadMode: BatchDownloadMode;
  isTargetMode: boolean;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
}

export function HeicResultPanel({
  status,
  progress,
  statusMessage,
  results,
  failures,
  zipBlob,
  zipFilename,
  downloadMode,
  isTargetMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: HeicResultPanelProps) {
  const { t } = useI18n();
  const mpWarnings = results.filter((item) => item.mpWarning);

  const totalOriginal = results.reduce((sum, item) => sum + item.originalSize, 0);
  const totalOutput = results.reduce((sum, item) => sum + item.blob.size, 0);
  const largerCount = results.filter((item) => item.blob.size > item.originalSize).length;
  const targetUnmetCount = results.filter((item) => item.targetMet === false).length;

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />

      {mpWarnings.length > 0 && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-warning)',
            color: 'var(--color-warning)',
          }}
        >
          <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          <div className="space-y-1">
            {mpWarnings.map((item) => (
              <p key={item.id}>{item.mpWarning}</p>
            ))}
          </div>
        </div>
      )}

      {results.length > 0 && status === 'success' && (
        <div className="space-y-[var(--space-4)]">
          <BatchResultSummary
            originalSize={totalOriginal}
            resultSize={totalOutput}
            fileCount={results.length}
            largerCount={largerCount}
            targetUnmetCount={targetUnmetCount}
          />

          <BatchDownloadControls
            items={results.map((item) => ({ blob: item.blob, name: item.filename }))}
            zipBlob={results.length > 1 ? zipBlob : null}
            zipFilename={zipFilename || 'converted-images.zip'}
            downloadMode={downloadMode}
            onDownloadModeChange={onDownloadModeChange}
            onDownloadAllSeparately={onDownloadAllSeparately}
            editableName={results.length === 1}
            singleDownloadLabel={t('heicConverter.downloadImage')}
            zipDownloadLabel={t('heicConverter.downloadZip')}
          />

          <ul className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
            {results.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-2 rounded-[var(--radius-lg)] border p-[var(--space-3)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div
                  className="flex h-36 items-center justify-center overflow-hidden rounded-[var(--radius-md)] border"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <img
                    src={item.previewUrl}
                    alt={`${t('heicConverter.previewAltPrefix')} ${item.filename}`}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="min-w-0 text-[var(--text-xs)]">
                  <p className="truncate font-semibold" style={{ color: 'var(--color-text)' }}>
                    {item.filename}
                  </p>
                  <p className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                    {item.width}×{item.height} · {formatFileSize(item.originalSize)} →{' '}
                    {formatFileSize(item.blob.size)} ·{' '}
                    {item.decoderUsed === 'libheif-wasm'
                      ? t('heicConverter.decoder.libheifWasm')
                      : item.decoderUsed === 'img-element'
                        ? t('heicConverter.decoder.imgElement')
                        : t('heicConverter.decoder.native')}
                    {isTargetMode && item.usedQuality !== undefined
                      ? ` · q=${Math.round(item.usedQuality * 100)}%`
                      : ''}
                  </p>
                  {item.targetMet === false && (
                    <p
                      className="mt-1 flex items-start gap-1 text-[var(--text-xs)]"
                      style={{ color: 'var(--color-warning)' }}
                    >
                      <AlertTriangle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>
                        {t('heicConverter.targetNotMet').replace(
                          '{size}',
                          formatFileSize(item.blob.size)
                        )}
                      </span>
                    </p>
                  )}
                </div>
                {results.length > 1 && (
                  <DownloadButton
                    blob={item.blob}
                    filename={item.filename}
                    label={t('downloadButton.label')}
                    variant="secondary"
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {failures.length > 0 && (
        <ul
          className="space-y-1.5 rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-error-soft)',
            borderColor: 'var(--color-error)',
            color: 'var(--color-error)',
          }}
        >
          {failures.map((f) => (
            <li key={f.id}>
              <strong>{f.originalName}:</strong> {f.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
