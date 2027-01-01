import { BatchDownloadControls, type BatchDownloadMode } from '../../../components/BatchDownloadControls';
import { FileDropzone } from '../../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import {
  JsonFormatterBatchList,
  type JsonBatchItem,
} from './JsonFormatterBatchList';
import type { IndentOption, JsonBatchAction } from './jsonFormatterUtils';

export type { JsonBatchItem };

export interface JsonFormatterBatchControlsProps {
  files: File[];
  itemCount: number;
  action: JsonBatchAction;
  onActionChange: (next: JsonBatchAction) => void;
  indent: IndentOption;
  onIndentChange: (next: IndentOption) => void;
  sortKeys: boolean;
  onSortKeysChange: (next: boolean) => void;
  isProcessing: boolean;
  onFilesChange: (files: File[]) => void;
  onClearRunState: (resetItems?: boolean) => void;
  onRunBatch: () => void;
  onCancel: () => void;
}

export function JsonFormatterBatchControls({
  files,
  itemCount,
  action,
  onActionChange,
  indent,
  onIndentChange,
  sortKeys,
  onSortKeysChange,
  isProcessing,
  onFilesChange,
  onClearRunState,
  onRunBatch,
  onCancel,
}: JsonFormatterBatchControlsProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <FileDropzone
        files={files}
        onFilesChange={onFilesChange}
        accept=".json,application/json,text/json"
        multiple
        disabled={isProcessing}
        showFileList={false}
        label={itemCount > 0 ? t('jsonFormatter.batch.addMore') : t('jsonFormatter.batch.choose')}
        hint={t('jsonFormatter.batch.hint')}
      />

      {itemCount > 0 && (
        <>
          <div
            className="flex flex-col gap-3 rounded-[var(--radius-lg)] border p-[var(--space-4)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div className="flex flex-wrap items-center gap-2">
              {(['format', 'minify', 'validate'] as const).map((opt) => {
                const active = action === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={active}
                    disabled={isProcessing}
                    onClick={() => {
                      onActionChange(opt);
                      onClearRunState(true);
                    }}
                    className="min-h-[40px] rounded-[var(--radius-md)] border px-3.5 text-[var(--text-xs)] font-medium transition-colors disabled:opacity-45"
                    style={{
                      backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                      borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                      color: active ? 'var(--color-accent)' : 'var(--color-text)',
                    }}
                  >
                    {t(`jsonFormatter.action.${opt}`)}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {action === 'format' && (
                <label
                  htmlFor="json-batch-indent"
                  className="flex items-center gap-2 text-[var(--text-xs)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  <span>{t('jsonFormatter.indentLabel')}</span>
                  <select
                    id="json-batch-indent"
                    value={indent}
                    disabled={isProcessing}
                    onChange={(e) => {
                      onIndentChange(e.target.value as IndentOption);
                      onClearRunState(true);
                    }}
                    className="min-h-[34px] rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)]"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                  >
                    <option value="2">{t('jsonFormatter.indent.two')}</option>
                    <option value="4">{t('jsonFormatter.indent.four')}</option>
                    <option value="tab">{t('jsonFormatter.indent.tab')}</option>
                  </select>
                </label>
              )}

              {action !== 'validate' && (
                <label
                  className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  <input
                    type="checkbox"
                    checked={sortKeys}
                    disabled={isProcessing}
                    onChange={(e) => {
                      onSortKeysChange(e.target.checked);
                      onClearRunState(true);
                    }}
                    className="h-4 w-4 accent-[var(--color-accent)]"
                  />
                  <span>{t('jsonFormatter.sortKeysLabel')}</span>
                </label>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <button
              type="button"
              disabled={isProcessing}
              onClick={onRunBatch}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] text-[var(--text-sm)] font-medium text-white transition-opacity disabled:opacity-45 sm:w-auto"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              {t('jsonFormatter.batch.run').replace('{count}', String(itemCount))}
            </button>
            {isProcessing && (
              <button
                type="button"
                onClick={onCancel}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-5)] text-[var(--text-sm)] font-medium sm:w-auto"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              >
                {t('jsonFormatter.batch.cancel')}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export interface JsonFormatterBatchOutputProps {
  items: readonly JsonBatchItem[];
  action: JsonBatchAction;
  isProcessing: boolean;
  onRemove: (id: string) => void;
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  validOutputs: Array<{ name: string; blob: Blob }>;
  zipBlob: Blob | null;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
}

export function JsonFormatterBatchOutput({
  items,
  action,
  isProcessing,
  onRemove,
  status,
  progress,
  statusMessage,
  validOutputs,
  zipBlob,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: JsonFormatterBatchOutputProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <JsonFormatterBatchList
        items={items}
        action={action}
        isProcessing={isProcessing}
        onRemove={onRemove}
      />

      {status !== 'idle' && (
        <div className="space-y-[var(--space-4)]">
          <ProcessingStatus state={status} progress={progress} message={statusMessage} />
          {action !== 'validate' && validOutputs.length > 0 && status === 'success' && (
            <BatchDownloadControls
              items={validOutputs}
              zipBlob={validOutputs.length > 1 ? zipBlob : null}
              zipFilename={action === 'minify' ? 'minified-json.zip' : 'formatted-json.zip'}
              downloadMode={downloadMode}
              onDownloadModeChange={onDownloadModeChange}
              onDownloadAllSeparately={onDownloadAllSeparately}
              editableName
              singleDownloadLabel={t('jsonFormatter.download')}
            />
          )}
        </div>
      )}
    </div>
  );
}
