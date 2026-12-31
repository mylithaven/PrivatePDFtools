import { BatchDownloadControls } from '../../components/BatchDownloadControls';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { PageToolsQueueList } from './pageTools/PageToolsQueueList';
import { PageToolsSettingsPanel } from './pageTools/PageToolsSettingsPanel';
import { usePageToolsState } from './pageTools/usePageToolsState';

export interface PageToolsToolProps {
  onBack: () => void;
}

export function PageToolsTool({ onBack }: PageToolsToolProps) {
  const { t } = useI18n();
  const state = usePageToolsState();
  const hasItems = state.items.length > 0;
  const readyForSettings = state.isBatchMode
    ? state.items.some((item) => item.pageCount !== null && !item.metaError)
    : Boolean(state.singleItem?.pageCount && !state.singleItem.metaError && !state.singleItem.needsPassword);
  const totalBytes = state.results.reduce((sum, item) => sum + item.blob.size, 0);
  const totalPages = state.results.reduce((sum, item) => sum + item.pageCount, 0);
  const singleResult = state.results.length === 1 ? state.results[0] : null;

  return (
    <ToolLayout
      title={t('pageTools.title')}
      description={t('pageTools.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={hasItems || state.results.length > 0 ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={state.files}
            onFilesChange={state.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple
            disabled={state.isProcessing}
            showFileList={false}
            label={hasItems ? t('pageTools.dropzone.addMore') : t('pageTools.dropzone.choose')}
            hint={t('pageTools.dropzone.hint')}
          />

          {hasItems && (
            <PageToolsQueueList
              items={state.items}
              disabled={state.isProcessing}
              showRemove={hasItems}
              onRemove={state.handleRemoveItem}
              onUnlock={state.loadItemMeta}
            />
          )}
        </div>
      }
      settings={
        readyForSettings ? (
          <PageToolsSettingsPanel
            pageCount={state.singleItem?.pageCount ?? 1}
            batchMode={state.isBatchMode}
            isProcessing={state.isProcessing}
            insertEnabled={state.insertEnabled}
            onToggleInsert={() => {
              state.setInsertEnabled((v) => !v);
              state.clearResult();
            }}
            placement={state.placement}
            onPlacementChange={(next) => {
              state.setPlacement(next);
              state.clearResult();
            }}
            targetPage={state.targetPage}
            onTargetPageChange={(next) => {
              state.setTargetPage(next);
              state.clearResult();
            }}
            blankCount={state.blankCount}
            onBlankCountChange={(next) => {
              state.setBlankCount(next);
              state.clearResult();
            }}
            blankSize={state.blankSize}
            onBlankSizeChange={(next) => {
              state.setBlankSize(next);
              state.clearResult();
            }}
            isBlankCountValid={state.isBlankCountValid}
            isTargetPageValid={state.isTargetPageValid}
            resizeEnabled={state.resizeEnabled}
            onToggleResize={() => {
              state.setResizeEnabled((v) => !v);
              state.clearResult();
            }}
            resizeTarget={state.resizeTarget}
            onResizeTargetChange={(next) => {
              state.setResizeTarget(next);
              state.clearResult();
            }}
            keepOrientation={state.keepOrientation}
            onToggleKeepOrientation={() => {
              state.setKeepOrientation((v) => !v);
              state.clearResult();
            }}
          />
        ) : undefined
      }
      actions={
        readyForSettings ? (
          <div className="flex flex-col gap-[var(--space-2)] sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => void state.handleApply()}
              disabled={!state.canApply}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {state.isProcessing
                ? t('pageTools.actionBuilding')
                : state.isBatchMode
                  ? t('pageTools.actionResizeMany').replace('{count}', String(state.items.length))
                  : t('pageTools.actionApply')}
            </button>
            {state.isProcessing && (
              <button
                type="button"
                onClick={state.handleCancel}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-5)] py-[var(--space-2)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-sm)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t('pageTools.cancel')}
              </button>
            )}
          </div>
        ) : undefined
      }
      result={
        state.status !== 'idle' || state.results.length > 0 ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus
              state={state.status}
              progress={state.progress}
              message={state.statusMessage}
            />
            {state.results.length > 0 && state.status === 'success' && (
              <div className="space-y-[var(--space-4)]">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {singleResult ? (
                    <>
                      {singleResult.name} · {formatFileSize(singleResult.blob.size)} ·{' '}
                      {singleResult.pageCount}{' '}
                      {t(
                        singleResult.pageCount === 1
                          ? 'pageTools.pageSingular'
                          : 'pageTools.pagePlural'
                      )}
                    </>
                  ) : (
                    <>
                      {state.results.length} {t('pageTools.batchFilesLabel')} · {totalPages}{' '}
                      {t(totalPages === 1 ? 'pageTools.pageSingular' : 'pageTools.pagePlural')} ·{' '}
                      {formatFileSize(totalBytes)}
                      {state.zipBlob ? ` · ZIP ${formatFileSize(state.zipBlob.size)}` : ''}
                    </>
                  )}
                </p>
                <BatchDownloadControls
                  items={state.results.map((item) => ({ name: item.name, blob: item.blob }))}
                  zipBlob={state.results.length > 1 ? state.zipBlob : null}
                  zipFilename="resized-pdfs.zip"
                  downloadMode={state.downloadMode}
                  onDownloadModeChange={state.setDownloadMode}
                  onDownloadAllSeparately={state.handleDownloadAllSeparately}
                  editableName
                  singleDownloadLabel={t('pageTools.downloadPdf')}
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default PageToolsTool;
