import {
  BatchDownloadControls,
  type BatchDownloadMode,
} from '../../../components/BatchDownloadControls';
import { DownloadButton } from '../../../components/DownloadButton';
import { ProcessingStatus, type ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { ScreenshotSplitResult } from '../../../services/screenshotSplitterService';

export interface ScreenshotSplitterResultPanelProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  exportResult: ScreenshotSplitResult | null;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
}

export function ScreenshotSplitterResultPanel({
  status,
  progress,
  statusMessage,
  exportResult,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: ScreenshotSplitterResultPanelProps) {
  const { t } = useI18n();

  if (status === 'idle' && !exportResult) {
    return null;
  }

  const tiles = exportResult?.tiles ?? [];

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />

      {exportResult && status === 'success' && (
        <div className="space-y-[var(--space-4)]">
          <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {t('screenshotSplitter.exportedSummary').replace(
              '{count}',
              String(exportResult.tileCount)
            )}
          </p>

          {exportResult.format === 'pdf' ? (
            <BatchDownloadControls
              items={[{ blob: exportResult.blob, name: exportResult.name }]}
              zipBlob={null}
              editableName
              singleDownloadLabel={t('screenshotSplitter.downloadPdf')}
            />
          ) : (
            <>
              <BatchDownloadControls
                items={
                  tiles.length > 0
                    ? tiles.map((tile) => ({ blob: tile.blob, name: tile.name }))
                    : [{ blob: exportResult.blob, name: exportResult.name }]
                }
                zipBlob={tiles.length > 1 ? exportResult.blob : null}
                zipFilename={exportResult.name}
                downloadMode={downloadMode}
                onDownloadModeChange={onDownloadModeChange}
                onDownloadAllSeparately={onDownloadAllSeparately}
                editableName={tiles.length <= 1}
                singleDownloadLabel={t('screenshotSplitter.downloadTile')}
                zipDownloadLabel={t('screenshotSplitter.downloadZip')}
              />

              {tiles.length > 1 && (
                <ul className="space-y-[var(--space-2)]">
                  {tiles.map((tile) => (
                    <li
                      key={tile.name}
                      className="flex flex-col gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        borderColor: 'var(--color-border)',
                      }}
                    >
                      <div className="min-w-0 text-[var(--text-sm)]">
                        <p className="truncate font-medium" style={{ color: 'var(--color-text)' }}>
                          {tile.name}
                        </p>
                        <p
                          className="tabular-nums text-[var(--text-xs)]"
                          style={{ color: 'var(--color-text-muted)' }}
                        >
                          {tile.width} × {tile.height} px · {formatFileSize(tile.blob.size)}
                        </p>
                      </div>
                      <DownloadButton
                        blob={tile.blob}
                        filename={tile.name}
                        label={t('screenshotSplitter.downloadTile')}
                        variant="secondary"
                      />
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
