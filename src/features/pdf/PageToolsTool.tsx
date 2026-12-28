import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { PageToolsFileCard } from './pageTools/PageToolsFileCard';
import { PageToolsSettingsPanel } from './pageTools/PageToolsSettingsPanel';
import { usePageToolsState } from './pageTools/usePageToolsState';

export interface PageToolsToolProps {
  onBack: () => void;
}

export function PageToolsTool({ onBack }: PageToolsToolProps) {
  const { t } = useI18n();
  const state = usePageToolsState();

  return (
    <ToolLayout
      title={t('pageTools.title')}
      description={t('pageTools.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={state.file || state.downloadBlob ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={state.files}
            onFilesChange={state.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={state.isProcessing}
            showFileList={false}
            label={state.file ? t('pageTools.dropzone.replace') : t('pageTools.dropzone.choose')}
            hint={t('pageTools.dropzone.hint')}
          />

          {state.file && (
            <PageToolsFileCard
              file={state.file}
              pageCount={state.pageCount}
              thumbnailUrl={state.thumbnailUrl}
              metaLoading={state.metaLoading}
              metaError={state.metaError}
            />
          )}

          {state.file && state.needsPassword && (
            <PdfPasswordPrompt
              error={state.passwordError}
              busy={state.metaLoading}
              note={t('pageTools.passwordNote')}
              onSubmit={(pwd) => state.loadPdfMeta(state.file!, pwd)}
            />
          )}
        </div>
      }
      settings={
        state.file && state.pageCount && !state.metaError ? (
          <PageToolsSettingsPanel
            pageCount={state.pageCount}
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
        state.file && state.pageCount && !state.metaError ? (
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
            {state.isProcessing ? t('pageTools.actionBuilding') : t('pageTools.actionApply')}
          </button>
        ) : undefined
      }
      result={
        state.status !== 'idle' || state.downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus
              state={state.status}
              progress={state.progress}
              message={state.statusMessage}
            />
            {state.downloadBlob && state.status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {state.downloadName} · {formatFileSize(state.downloadBlob.size)}
                  {state.resultPageCount !== null && (
                    <>
                      {' · '}
                      {state.resultPageCount}{' '}
                      {t(
                        state.resultPageCount === 1
                          ? 'pageTools.pageSingular'
                          : 'pageTools.pagePlural'
                      )}
                    </>
                  )}
                </p>
                <DownloadButton
                  blob={state.downloadBlob}
                  filename={state.downloadName}
                  label={t('pageTools.downloadPdf')}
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
