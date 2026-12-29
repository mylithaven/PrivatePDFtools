import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { ReversePdfFileList } from './reverse/ReversePdfFileList';
import { ReversePdfResultPanel } from './reverse/ReversePdfResultPanel';
import { ReversePdfSinglePreview } from './reverse/ReversePdfSinglePreview';
import { useReversePdfState } from './reverse/useReversePdfState';

export interface ReversePdfPagesToolProps {
  onBack: () => void;
}

export function ReversePdfPagesTool({ onBack }: ReversePdfPagesToolProps) {
  const { t } = useI18n();
  const state = useReversePdfState();
  const isSingle = state.items.length === 1;
  const singleReady =
    isSingle &&
    state.items[0].pageCount !== null &&
    !state.items[0].metaError &&
    !state.items[0].needsPassword;

  return (
    <ToolLayout
      title={t('reversePdf.title')}
      description={t('reversePdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={state.items.length > 0 || state.results.length > 0 ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={state.items.map((item) => item.file)}
            onFilesChange={state.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple
            disabled={state.isProcessing}
            showFileList={false}
            label={
              state.items.length > 0
                ? t('reversePdf.dropzone.addMore')
                : t('reversePdf.dropzone.choose')
            }
            hint={t('reversePdf.dropzone.hint')}
          />

          <ReversePdfFileList
            items={state.items}
            disabled={state.isProcessing}
            onUnlock={(id, file, pwd) => state.loadItemMeta(id, file, pwd, state.items.length === 1)}
            onRemove={state.handleRemoveItem}
          />

          {singleReady && (
            <ReversePdfSinglePreview
              thumbnails={state.singleThumbnails}
              reversed={state.reversed}
              disabled={state.isProcessing}
              onToggleReversed={() => {
                state.clearResult();
                state.setReversed((prev) => !prev);
              }}
            />
          )}
        </div>
      }
      settings={
        singleReady ? (
          <div className="space-y-[var(--space-2)]">
            <label
              htmlFor="reverse-filename"
              className="block font-medium"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {t('reversePdf.outputFilenameLabel')}
            </label>
            <div className="flex items-center gap-[var(--space-2)]">
              <input
                id="reverse-filename"
                type="text"
                value={state.outputFilename}
                onChange={(e) => {
                  state.setOutputFilename(e.target.value);
                  state.clearResult();
                }}
                disabled={state.isProcessing}
                placeholder="reversed"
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
        ) : undefined
      }
      actions={
        state.items.length > 0 ? (
          <>
            <button
              type="button"
              onClick={() => void state.handleReverse()}
              disabled={!state.canSave}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {state.isProcessing
                ? t('reversePdf.actionSaving')
                : state.items.length > 1
                  ? t('reversePdf.actionReverseMany').replace(
                      '{count}',
                      String(state.items.length)
                    )
                  : state.reversed
                    ? t('reversePdf.actionReverseSave')
                    : t('reversePdf.actionSave')}
            </button>
            {state.isProcessing && (
              <button
                type="button"
                onClick={state.handleCancel}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-sm)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t('dropzone.cancel')}
              </button>
            )}
          </>
        ) : undefined
      }
      result={
        state.status !== 'idle' || state.results.length > 0 ? (
          <ReversePdfResultPanel
            status={state.status}
            progress={state.progress}
            statusMessage={state.statusMessage}
            results={state.results}
            zipBlob={state.zipBlob}
            downloadMode={state.downloadMode}
            onDownloadModeChange={state.setDownloadMode}
            onDownloadAllSeparately={state.handleDownloadAllSeparately}
          />
        ) : undefined
      }
    />
  );
}

export default ReversePdfPagesTool;
