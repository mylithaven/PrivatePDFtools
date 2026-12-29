import { AlertTriangle } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import {
  ProcessingStatus,
  type ProcessingState,
} from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { ImagesToPdfResult } from '../../../services/pdfService';

export interface ImagesToPdfResultPanelProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  result: ImagesToPdfResult | null;
}

export function ImagesToPdfResultPanel({
  status,
  progress,
  statusMessage,
  result,
}: ImagesToPdfResultPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />

      {result && status === 'success' && (
        <div className="space-y-[var(--space-4)]">
          {result.targetMet === false && (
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
                {t('imagesToPdf.targetNotMetWarning')
                  .replace(
                    '{target}',
                    result.targetBytes ? formatFileSize(result.targetBytes) : ''
                  )
                  .replace('{actual}', formatFileSize(result.blob.size))}
              </p>
            </div>
          )}

          <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
            <p
              className="tabular-nums"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
            >
              {result.name} · {result.pageCount}{' '}
              {result.pageCount === 1
                ? t('imagesToPdf.pageSingular')
                : t('imagesToPdf.pagePlural')}{' '}
              · {formatFileSize(result.blob.size)}
              {result.usedQuality !== undefined
                ? ` · q=${Math.round(result.usedQuality * 100)}%`
                : ''}
            </p>
            <DownloadButton
              blob={result.blob}
              filename={result.name}
              label={t('imagesToPdf.downloadPdf')}
              editableName
              showSize
            />
          </div>
        </div>
      )}
    </div>
  );
}
