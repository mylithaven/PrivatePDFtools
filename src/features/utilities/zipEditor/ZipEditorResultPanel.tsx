import { CheckCircle2 } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';
import { formatSizeDelta } from '../../../lib/zipPaths';
import type { ZipExportResult } from '../../../services/zipEditService';

export interface ZipEditorResultPanelProps {
  exported: ZipExportResult;
  outputFilename: string;
  lastExportRemovedCount: number | null;
}

export function ZipEditorResultPanel({
  exported,
  outputFilename,
  lastExportRemovedCount,
}: ZipEditorResultPanelProps) {
  const { t } = useI18n();

  return (
    <div
      className="space-y-3 rounded-[var(--radius-lg)] border p-4"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex items-start gap-2.5">
        <CheckCircle2
          size={20}
          strokeWidth={1.75}
          className="mt-0.5 shrink-0"
          style={{ color: 'var(--color-success)' }}
          aria-hidden="true"
        />
        <div className="min-w-0 space-y-1">
          <p
            className="break-all font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {outputFilename}
          </p>
          <p
            className="tabular-nums"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
          >
            {formatFileSize(exported.archiveBytesBefore)}
            {' → '}
            <strong style={{ color: 'var(--color-text)' }}>
              {formatFileSize(exported.archiveBytesAfter)}
            </strong>
            {' ('}
            {formatSizeDelta(exported.archiveBytesBefore, exported.archiveBytesAfter)}
            {') · '}
            {exported.fileCount}{' '}
            {exported.fileCount === 1 ? t('zipEditor.fileWord') : t('zipEditor.filesWord')}
          </p>
          {lastExportRemovedCount !== null && lastExportRemovedCount > 0 && (
            <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-success)' }}>
              {lastExportRemovedCount === 1
                ? t('zipEditor.removedCountOne').replace('{count}', String(lastExportRemovedCount))
                : t('zipEditor.removedCountMany').replace('{count}', String(lastExportRemovedCount))}
            </p>
          )}
        </div>
      </div>

      <DownloadButton
        blob={exported.blob}
        filename={outputFilename}
        label={t('zipEditor.download')}
        showSize
        editableName
      />
    </div>
  );
}
