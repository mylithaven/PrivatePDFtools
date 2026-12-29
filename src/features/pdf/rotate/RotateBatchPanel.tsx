import {
  BatchDownloadControls,
  type BatchDownloadMode,
} from '../../../components/BatchDownloadControls';
import { FileDropzone } from '../../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { PdfOutputFile } from '../../../services/pdfService';
import { RotateBatchFileList } from './RotateBatchFileList';
import { ROTATE_ZIP_NAME, type RotateAngle } from './rotateBatchHelpers';
import type { RotateBatchQueueItem } from './useRotateBatchState';

export interface RotateBatchPanelProps {
  items: readonly RotateBatchQueueItem[];
  angle: RotateAngle;
  onAngleChange: (angle: RotateAngle) => void;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  results: readonly PdfOutputFile[];
  zipBlob: Blob | null;
  isProcessing: boolean;
  onFilesChange: (files: File[]) => void;
  onUnlock: (id: string, file: File, password: string) => void;
  onRemove: (id: string) => void;
  onDownloadAllSeparately: () => void;
}

export function RotateBatchDropzone({
  items,
  isProcessing,
  onFilesChange,
  onUnlock,
  onRemove,
}: Pick<RotateBatchPanelProps, 'items' | 'isProcessing' | 'onFilesChange' | 'onUnlock' | 'onRemove'>) {
  const { t } = useI18n();
  return (
    <div className="space-y-[var(--space-4)]">
      <FileDropzone
        files={items.map((item) => item.file)}
        onFilesChange={onFilesChange}
        accept="application/pdf,.pdf"
        multiple
        disabled={isProcessing}
        showFileList={false}
        label={
          items.length > 0
            ? t('rotatePdf.batch.dropzoneAddMore')
            : t('rotatePdf.batch.dropzoneChoose')
        }
        hint={t('rotatePdf.batch.dropzoneHint')}
      />
      <RotateBatchFileList
        items={items}
        disabled={isProcessing}
        onUnlock={onUnlock}
        onRemove={onRemove}
      />
    </div>
  );
}

export function RotateBatchSettings({
  angle,
  isProcessing,
  onAngleChange,
}: Pick<RotateBatchPanelProps, 'angle' | 'isProcessing' | 'onAngleChange'>) {
  const { t } = useI18n();
  const options: ReadonlyArray<{ value: RotateAngle; label: string }> = [
    { value: 90, label: t('rotatePdf.batch.angle90') },
    { value: 180, label: t('rotatePdf.batch.angle180') },
    { value: 270, label: t('rotatePdf.batch.angle270') },
  ];

  return (
    <div className="space-y-[var(--space-2)]">
      <span
        className="block font-medium"
        style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
      >
        {t('rotatePdf.batch.angleLabel')}
      </span>
      <div
        role="group"
        aria-label={t('rotatePdf.batch.angleLabel')}
        className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] border p-1"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        {options.map((opt) => {
          const active = angle === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={active}
              disabled={isProcessing}
              onClick={() => onAngleChange(opt.value)}
              className="min-h-[44px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
              style={{
                backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function RotateBatchResult({
  status,
  progress,
  statusMessage,
  results,
  zipBlob,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: Pick<
  RotateBatchPanelProps,
  | 'status'
  | 'progress'
  | 'statusMessage'
  | 'results'
  | 'zipBlob'
  | 'downloadMode'
  | 'onDownloadModeChange'
  | 'onDownloadAllSeparately'
>) {
  const { t } = useI18n();
  const totalBytes = results.reduce((sum, item) => sum + item.blob.size, 0);
  const totalPages = results.reduce((sum, item) => sum + item.pageCount, 0);
  const single = results.length === 1 ? results[0] : null;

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
                {t(single.pageCount === 1 ? 'rotatePdf.pageSingular' : 'rotatePdf.pagePlural')} ·{' '}
                {formatFileSize(single.blob.size)}
              </>
            ) : (
              <>
                {results.length} {t('rotatePdf.batch.filesLabel')} · {totalPages}{' '}
                {t(totalPages === 1 ? 'rotatePdf.pageSingular' : 'rotatePdf.pagePlural')} ·{' '}
                {formatFileSize(totalBytes)}
                {zipBlob ? ` · ZIP ${formatFileSize(zipBlob.size)}` : ''}
              </>
            )}
          </p>
          <BatchDownloadControls
            items={results.map((item) => ({ name: item.name, blob: item.blob }))}
            zipBlob={results.length > 1 ? zipBlob : null}
            zipFilename={ROTATE_ZIP_NAME}
            downloadMode={downloadMode}
            onDownloadModeChange={onDownloadModeChange}
            onDownloadAllSeparately={onDownloadAllSeparately}
            editableName
            singleDownloadLabel={t('rotatePdf.downloadPdf')}
          />
        </div>
      )}
    </div>
  );
}
