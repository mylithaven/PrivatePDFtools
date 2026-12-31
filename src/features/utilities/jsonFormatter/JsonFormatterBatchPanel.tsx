import { useEffect, useRef, useState } from 'react';
import {
  BatchDownloadControls,
  type BatchDownloadMode,
} from '../../../components/BatchDownloadControls';
import { FileDropzone } from '../../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { buildSuffixedFilename, dedupeOutputFilenames } from '../../../lib/batchNames';
import { runSequentialBatch } from '../../../lib/batchRunner';
import { downloadFilesSequentially } from '../../../lib/download';
import { createZipBlob } from '../../../services/zipService';
import {
  JsonFormatterBatchList,
  type JsonBatchItem,
} from './JsonFormatterBatchList';
import {
  processJsonText,
  type IndentOption,
  type JsonBatchAction,
} from './jsonFormatterUtils';

export type { JsonBatchItem };

export interface JsonFormatterBatchPanelProps {
  items: readonly JsonBatchItem[];
  onItemsChange: (items: JsonBatchItem[]) => void;
  indent: IndentOption;
  onIndentChange: (next: IndentOption) => void;
  sortKeys: boolean;
  onSortKeysChange: (next: boolean) => void;
}

export function JsonFormatterBatchPanel({
  items,
  onItemsChange,
  indent,
  onIndentChange,
  sortKeys,
  onSortKeysChange,
}: JsonFormatterBatchPanelProps) {
  const { t } = useI18n();
  const [action, setAction] = useState<JsonBatchAction>('format');
  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [downloadMode, setDownloadMode] = useState<BatchDownloadMode>('zip');

  const idCounter = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const cancelDownloadsRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      cancelDownloadsRef.current?.();
      cancelDownloadsRef.current = null;
    };
  }, []);

  const isProcessing = status === 'processing';
  const files = items.map((item) => item.file);
  const validOutputs = items
    .filter((item) => item.status === 'valid' && item.outputBlob && item.outputName)
    .map((item) => ({ name: item.outputName!, blob: item.outputBlob! }));

  const clearRunState = (resetItems = false) => {
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = null;
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setZipBlob(null);
    if (resetItems && items.some((item) => item.status !== 'pending' || item.outputBlob || item.error)) {
      onItemsChange(
        items.map((item) => ({
          ...item,
          status: 'pending',
          error: null,
          outputName: null,
          outputBlob: null,
        }))
      );
    }
  };

  const handleFilesChange = (incoming: File[]) => {
    const existing = new Set(items.map((item) => item.file));
    const added = incoming.filter((file) => !existing.has(file));
    if (added.length === 0) return;

    abortRef.current?.abort();
    clearRunState();

    const resetExisting: JsonBatchItem[] = items.map((item) => ({
      ...item,
      status: 'pending',
      error: null,
      outputName: null,
      outputBlob: null,
    }));
    const nextItems: JsonBatchItem[] = added.map((file) => {
      idCounter.current += 1;
      return {
        id: `json-${idCounter.current}`,
        file,
        status: 'pending',
        error: null,
        outputName: null,
        outputBlob: null,
      };
    });
    onItemsChange([...resetExisting, ...nextItems]);
  };

  const handleRemoveItem = (id: string) => {
    if (isProcessing) return;
    clearRunState();
    onItemsChange(items.filter((item) => item.id !== id));
  };

  const handleRunBatch = async () => {
    if (items.length === 0 || isProcessing) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearRunState();
    setStatus('processing');
    setProgress(4);
    setStatusMessage(t('jsonFormatter.batch.processing'));

    const suffix = action === 'format' ? '-formatted' : action === 'minify' ? '-minified' : '';
    const outputNames = dedupeOutputFilenames(
      items.map((item) => item.file.name),
      (rawName) => buildSuffixedFilename(rawName, suffix, '.json', 'data')
    );

    const updatedItems: JsonBatchItem[] = items.map((item) => ({
      ...item,
      status: 'pending',
      error: null,
      outputName: null,
      outputBlob: null,
    }));

    const batchOutcome = await runSequentialBatch(
      items,
      async (item, index) => {
        try {
          const text = await item.file.text();
          const res = processJsonText(text, action, indent, sortKeys);
          if (res.ok) {
            const blob = new Blob([res.outputText], { type: 'application/json;charset=utf-8' });
            updatedItems[index] = {
              ...item,
              status: 'valid',
              error: null,
              outputName: outputNames[index],
              outputBlob: blob,
            };
          } else {
            updatedItems[index] = {
              ...item,
              status: 'invalid',
              error: res.error,
              outputName: null,
              outputBlob: null,
            };
          }
        } catch {
          updatedItems[index] = {
            ...item,
            status: 'invalid',
            error: {
              message: t('jsonFormatter.batch.readError'),
              line: null,
              column: null,
              snippet: null,
            },
            outputName: null,
            outputBlob: null,
          };
        }
        return updatedItems[index];
      },
      {
        signal: controller.signal,
        onProgress: (p) => {
          if (!controller.signal.aborted) {
            setProgress(Math.round(p.percent * 0.9));
            setStatusMessage(
              t('jsonFormatter.batch.progress')
                .replace('{done}', String(p.completed))
                .replace('{total}', String(p.total))
            );
          }
        },
      }
    );

    if (batchOutcome.aborted || controller.signal.aborted) {
      clearRunState(true);
      return;
    }

    onItemsChange(updatedItems);
    const valid = updatedItems.filter((item) => item.status === 'valid' && item.outputBlob && item.outputName);
    const invalidCount = updatedItems.length - valid.length;

    if (valid.length > 1 && action !== 'validate') {
      try {
        const archive = await createZipBlob(
          valid.map((item) => ({ name: item.outputName!, blob: item.outputBlob! }))
        );
        if (!controller.signal.aborted) {
          setZipBlob(archive);
        }
      } catch {
        setZipBlob(null);
      }
    }

    if (abortRef.current === controller) {
      abortRef.current = null;
    }

    setProgress(100);
    setStatus(valid.length > 0 ? 'success' : 'error');
    setStatusMessage(
      invalidCount === 0
        ? t('jsonFormatter.batch.summaryAllValid').replace('{count}', String(valid.length))
        : t('jsonFormatter.batch.summaryMixed')
            .replace('{valid}', String(valid.length))
            .replace('{invalid}', String(invalidCount))
    );
  };

  const handleDownloadAllSeparately = () => {
    if (validOutputs.length === 0) return;
    cancelDownloadsRef.current?.();
    cancelDownloadsRef.current = downloadFilesSequentially(validOutputs, 180);
  };

  return (
    <div className="space-y-[var(--space-5)]">
      <FileDropzone
        files={files}
        onFilesChange={handleFilesChange}
        accept=".json,application/json,text/json"
        multiple
        disabled={isProcessing}
        showFileList={false}
        label={items.length > 0 ? t('jsonFormatter.batch.addMore') : t('jsonFormatter.batch.choose')}
        hint={t('jsonFormatter.batch.hint')}
      />

      {items.length > 0 && (
        <>
          <div
            className="flex flex-col gap-3 rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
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
                      setAction(opt);
                      clearRunState(true);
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
                      clearRunState(true);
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
                      clearRunState(true);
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
              onClick={() => void handleRunBatch()}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] text-[var(--text-sm)] font-medium text-white transition-opacity disabled:opacity-45 sm:w-auto"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              {t('jsonFormatter.batch.run').replace('{count}', String(items.length))}
            </button>
            {isProcessing && (
              <button
                type="button"
                onClick={() => abortRef.current?.abort()}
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

          <JsonFormatterBatchList
            items={items}
            action={action}
            isProcessing={isProcessing}
            onRemove={handleRemoveItem}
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
                  onDownloadModeChange={setDownloadMode}
                  onDownloadAllSeparately={handleDownloadAllSeparately}
                  editableName
                  singleDownloadLabel={t('jsonFormatter.download')}
                />
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
