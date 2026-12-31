import { Play, X } from 'lucide-react';
import {
  BatchDownloadControls,
  type BatchDownloadMode,
} from '../../../components/BatchDownloadControls';
import { DownloadButton } from '../../../components/DownloadButton';
import { FileDropzone } from '../../../components/FileDropzone';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';
import { localizeCsvJsonError } from '../devI18nHelpers';
import {
  CSV_TO_JSON_ZIP_NAME,
  JSON_TO_CSV_ZIP_NAME,
  type CsvJsonDirection,
} from './csvJsonBatchHelpers';
import type { CsvJsonQueueItem } from './useCsvJsonBatchState';

interface CsvJsonBatchPanelProps {
  direction: CsvJsonDirection;
  files: File[];
  onFilesChange: (files: File[]) => void;
  items: CsvJsonQueueItem[];
  doneItems: Array<{ name: string; blob: Blob }>;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  isConverting: boolean;
  cancelled: boolean;
  progressDone: number;
  progressTotal: number;
  zipBlob: Blob | null;
  onConvert: () => void;
  onCancel: () => void;
  onRemoveAt: (index: number) => void;
}

export function CsvJsonBatchPanel({
  direction,
  files,
  onFilesChange,
  items,
  doneItems,
  downloadMode,
  onDownloadModeChange,
  isConverting,
  cancelled,
  progressDone,
  progressTotal,
  zipBlob,
  onConvert,
  onCancel,
  onRemoveAt,
}: CsvJsonBatchPanelProps) {
  const { t } = useI18n();
  const progressPct =
    progressTotal > 0 ? Math.round((progressDone / progressTotal) * 100) : 0;
  const downloadLabel =
    direction === 'csv-to-json' ? t('csvJson.downloadJson') : t('csvJson.downloadCsv');
  const zipFilename =
    direction === 'csv-to-json' ? CSV_TO_JSON_ZIP_NAME : JSON_TO_CSV_ZIP_NAME;

  return (
    <div className="space-y-[var(--space-4)]">
      <FileDropzone
        files={files}
        onFilesChange={onFilesChange}
        accept=".csv,.tsv,.txt,.json,text/csv,text/tab-separated-values,application/json,text/plain"
        multiple
        showFileList={false}
        disabled={isConverting}
        label={t('csvJson.batch.dropzoneLabel')}
        hint={t('csvJson.batch.dropzoneHint')}
      />

      {items.length > 0 && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
              {isConverting
                ? t('csvJson.batch.convertingProgress')
                    .replace('{done}', String(Math.min(progressDone + 1, progressTotal)))
                    .replace('{total}', String(progressTotal))
                : doneItems.length > 0 || items.some((item) => item.status === 'error')
                  ? t('csvJson.batch.summary')
                      .replace('{done}', String(doneItems.length))
                      .replace('{total}', String(items.length))
                  : t('csvJson.batch.convertBtn').replace('{count}', String(items.length))}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {isConverting ? (
                <button
                  type="button"
                  onClick={onCancel}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border px-4 text-[var(--text-sm)] font-medium"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  {t('csvJson.batch.cancel')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onConvert}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] px-4 text-[var(--text-sm)] font-medium text-white"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  <Play size={16} aria-hidden="true" />
                  <span>
                    {t('csvJson.batch.convertBtn').replace('{count}', String(items.length))}
                  </span>
                </button>
              )}
            </div>
          </div>

          {isConverting && (
            <div
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-2 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--color-bg)' }}
            >
              <div
                className="h-full transition-[width] duration-150"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: 'var(--color-accent)',
                }}
              />
            </div>
          )}

          {cancelled && !isConverting && (
            <p
              role="status"
              className="rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)] font-medium"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-warning)',
              }}
            >
              {t('csvJson.batch.cancelledNote')}
            </p>
          )}

          <ul className="space-y-2.5">
            {items.map((item, idx) => {
              const rowLabel =
                item.rowCount === 1
                  ? t('csvJson.rowOne').replace('{count}', '1')
                  : t('csvJson.rowMany').replace('{count}', item.rowCount.toLocaleString());
              const colLabel =
                item.columnCount === 1
                  ? t('csvJson.colOne').replace('{count}', '1')
                  : t('csvJson.colMany').replace('{count}', item.columnCount.toLocaleString());

              return (
                <li
                  key={item.id}
                  className="flex flex-col gap-3 rounded-[var(--radius-lg)] border p-3 sm:flex-row sm:items-center sm:justify-between"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor:
                      item.status === 'error' ? 'var(--color-error)' : 'var(--color-border)',
                  }}
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p
                      className="truncate text-[var(--text-sm)] font-medium"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {item.file.name}
                    </p>
                    <p
                      className="text-[var(--text-xs)]"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {formatFileSize(item.file.size)} ·{' '}
                      {item.status === 'pending' && t('csvJson.batch.statusPending')}
                      {item.status === 'converting' && t('csvJson.batch.statusConverting')}
                      {item.status === 'done' && `${rowLabel} · ${colLabel}`}
                    </p>
                    {item.status === 'error' && item.error && (
                      <p
                        role="alert"
                        className="text-[var(--text-xs)] font-medium"
                        style={{ color: 'var(--color-error)' }}
                      >
                        {item.error.line !== null
                          ? item.error.column !== null
                            ? `${t('csvJson.errorHeadingLineCol')
                                .replace('{line}', String(item.error.line))
                                .replace('{col}', String(item.error.column))}: `
                            : `${t('csvJson.errorHeadingLine').replace(
                                '{line}',
                                String(item.error.line)
                              )}: `
                          : ''}
                        {localizeCsvJsonError(item.error.message, t)}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {item.status === 'done' && item.blob && doneItems.length > 1 && (
                      <DownloadButton
                        blob={item.blob}
                        filename={item.outputName}
                        label={downloadLabel}
                        variant="secondary"
                        showSize
                      />
                    )}
                    <button
                      type="button"
                      disabled={isConverting}
                      onClick={() => onRemoveAt(idx)}
                      aria-label={t('csvJson.batch.removeAria').replace('{name}', item.file.name)}
                      className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] border transition-colors disabled:opacity-45"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          {!isConverting && doneItems.length > 0 && (
            <BatchDownloadControls
              items={doneItems}
              zipBlob={doneItems.length > 1 ? zipBlob : null}
              zipFilename={zipFilename}
              downloadMode={downloadMode}
              onDownloadModeChange={onDownloadModeChange}
              editableName
              singleDownloadLabel={downloadLabel}
            />
          )}
        </>
      )}
    </div>
  );
}
