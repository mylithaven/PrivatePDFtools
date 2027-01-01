import { DownloadButton } from '../../../components/DownloadButton';
import { ProcessingStatus, type ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import { RotateSingleToolbar } from './RotateSingleGrid';

export interface RotateSingleControlsCardProps {
  pageCount: number;
  rotatedCount: number;
  outputName: string;
  disabled: boolean;
  isProcessing: boolean;
  onRotateAll: (delta: number) => void;
  onResetRotations: () => void;
  onOutputNameChange: (name: string) => void;
  desktopSaveAction: React.ReactNode;
}

export function RotateSingleControlsCard({
  pageCount,
  rotatedCount,
  outputName,
  disabled,
  isProcessing,
  onRotateAll,
  onResetRotations,
  onOutputNameChange,
  desktopSaveAction,
}: RotateSingleControlsCardProps) {
  const { t } = useI18n();

  return (
    <div
      className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <RotateSingleToolbar
        pageCount={pageCount}
        rotatedCount={rotatedCount}
        disabled={disabled}
        onRotateAll={onRotateAll}
        onResetRotations={onResetRotations}
      />

      <div
        className="space-y-[var(--space-2)] border-t pt-[var(--space-4)]"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <label
          htmlFor="rotate-filename"
          className="block font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('rotatePdf.outputFilenameLabel')}
        </label>
        <div className="flex items-center gap-[var(--space-2)]">
          <input
            id="rotate-filename"
            type="text"
            value={outputName}
            onChange={(e) => onOutputNameChange(e.target.value)}
            disabled={isProcessing}
            placeholder="rotated"
            className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
          <span
            className="shrink-0 font-medium"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            .pdf
          </span>
        </div>
      </div>

      {desktopSaveAction}
    </div>
  );
}

export interface RotateSingleResultCardProps {
  saveStatus: ProcessingState;
  saveProgress: number;
  saveMessage: string;
  downloadBlob: Blob | null;
  downloadName: string;
  resultPages: number;
}

export function RotateSingleResultCard({
  saveStatus,
  saveProgress,
  saveMessage,
  downloadBlob,
  downloadName,
  resultPages,
}: RotateSingleResultCardProps) {
  const { t } = useI18n();

  if (saveStatus === 'idle' && !downloadBlob) return null;

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={saveStatus} progress={saveProgress} message={saveMessage} />
      {downloadBlob && saveStatus === 'success' && (
        <div
          className="flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <p
            className="tabular-nums"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {downloadName} · {resultPages}{' '}
            {resultPages === 1 ? t('rotatePdf.pageSingular') : t('rotatePdf.pagePlural')} ·{' '}
            {formatFileSize(downloadBlob.size)}
          </p>
          <DownloadButton
            blob={downloadBlob}
            filename={downloadName}
            label={t('rotatePdf.downloadPdf')}
            editableName
          />
        </div>
      )}
    </div>
  );
}
