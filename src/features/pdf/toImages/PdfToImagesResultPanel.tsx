import { AlertTriangle } from 'lucide-react';
import {
  BatchDownloadControls,
  type BatchDownloadMode,
} from '../../../components/BatchDownloadControls';
import { DownloadButton } from '../../../components/DownloadButton';
import {
  ProcessingStatus,
  type ProcessingState,
} from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { PdfImageFormat, PdfToImageResult } from '../../../services/pdfService';

export interface PdfToImagesResultPanelProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  format: PdfImageFormat;
  outputs: readonly PdfToImageResult[];
  targetUnmetCount: number;
  zipBlob: Blob | null;
  zipFilename: string;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
}

export function PdfToImagesResultPanel({
  status,
  progress,
  statusMessage,
  format,
  outputs,
  targetUnmetCount,
  zipBlob,
  zipFilename,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: PdfToImagesResultPanelProps) {
  const { t } = useI18n();
  const formatLabel =
    format === 'image/png' ? 'PNG' : format === 'image/webp' ? 'WebP' : 'JPG';
  const totalBytes = outputs.reduce((sum, item) => sum + item.blob.size, 0);

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />

      {status === 'success' && outputs.length > 0 && (
        <div className="space-y-[var(--space-4)]">
          <p
            className="tabular-nums"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {outputs.length}{' '}
            {outputs.length === 1
              ? t('pdfToImages.imageSingular')
              : t('pdfToImages.imagePlural')}{' '}
            ({formatLabel}) · {formatFileSize(totalBytes)}
            {outputs.length > 1 && zipBlob ? ` · ZIP ${formatFileSize(zipBlob.size)}` : ''}
          </p>

          {targetUnmetCount > 0 && (
            <div
              role="status"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-warning)',
              }}
            >
              <AlertTriangle
                size={15}
                strokeWidth={1.75}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <p className="leading-snug">
                {outputs.length === 1
                  ? t('batch.targetUnmetSingle')
                  : t('batch.targetUnmetBatch').replace(
                      '{count}',
                      String(targetUnmetCount)
                    )}
              </p>
            </div>
          )}

          <BatchDownloadControls
            items={outputs.map((item) => ({ name: item.name, blob: item.blob }))}
            zipBlob={outputs.length > 1 ? zipBlob : null}
            zipFilename={zipFilename}
            downloadMode={downloadMode}
            onDownloadModeChange={onDownloadModeChange}
            onDownloadAllSeparately={onDownloadAllSeparately}
            editableName
            singleDownloadLabel={t('pdfToImages.downloadFormat').replace(
              '{format}',
              formatLabel
            )}
            zipDownloadLabel={t('pdfToImages.downloadZip')}
          />

          {outputs.length > 1 && (
            <ul
              className="divide-y overflow-hidden rounded-[var(--radius-lg)] border"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              {outputs.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-wrap items-center justify-between gap-[var(--space-2)] p-[var(--space-3)]"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  <div className="min-w-0 flex-1">
                    <p
                      className="truncate font-medium"
                      style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                    >
                      {item.name}
                    </p>
                    <p
                      className="mt-0.5 tabular-nums"
                      style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                    >
                      {item.width} × {item.height} px · {formatFileSize(item.blob.size)}
                      {item.usedQuality !== undefined && item.targetMet !== undefined
                        ? ` · q=${Math.round(item.usedQuality * 100)}%`
                        : ''}
                    </p>
                    {item.targetMet === false && (
                      <p
                        className="mt-1 flex items-center gap-1 text-[var(--text-xs)]"
                        style={{ color: 'var(--color-warning)' }}
                      >
                        <AlertTriangle
                          size={13}
                          strokeWidth={1.75}
                          className="shrink-0"
                          aria-hidden="true"
                        />
                        <span>{t('pdfToImages.itemTargetNotMet')}</span>
                      </p>
                    )}
                  </div>
                  <DownloadButton
                    blob={item.blob}
                    filename={item.name}
                    label={t('downloadButton.label')}
                    variant="secondary"
                    className="!min-h-[44px] !px-3 !py-1.5 !w-auto"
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
