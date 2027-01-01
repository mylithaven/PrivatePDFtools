import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { PageEditorFilenameField } from './pageEditor/PageEditorFilenameField';
import { PageEditorGrid } from './pageEditor/PageEditorGrid';
import { PageEditorToolbar } from './pageEditor/PageEditorToolbar';
import { usePageEditorState } from './pageEditor/usePageEditorState';

export interface PageEditorToolProps {
  onBack: () => void;
}

export function PageEditorTool({ onBack }: PageEditorToolProps) {
  const { t } = useI18n();
  const state = usePageEditorState();

  const renderSaveButton = (mobile: boolean) => (
    <button
      type="button"
      onClick={state.handleSave}
      disabled={state.pages.length === 0 || state.isProcessing}
      className={`min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 ${
        mobile ? 'inline-flex w-full sm:w-auto' : 'hidden w-full lg:inline-flex'
      }`}
      style={{
        backgroundColor: 'var(--color-accent)',
        color: '#ffffff',
        fontSize: 'var(--text-sm)',
        outlineColor: 'var(--color-accent)',
      }}
    >
      {state.isProcessing ? t('pageEditor.saveBusy') : t('pageEditor.saveIdle')}
    </button>
  );

  return (
    <ToolLayout
      title={t('pageEditor.title')}
      description={t('pageEditor.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={state.file || state.downloadBlob ? state.handleReset : undefined}
      railSticky
      rail={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={state.files}
            onFilesChange={state.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={state.isProcessing}
            showFileList={false}
            label={state.file ? t('pageEditor.dropzone.replace') : t('pageEditor.dropzone.choose')}
            hint={t('pageEditor.dropzone.hint')}
          />

          {state.thumbStatus !== 'idle' && (
            <ProcessingStatus
              state={state.thumbStatus}
              progress={state.thumbStatus === 'processing' ? state.thumbProgress : undefined}
              message={state.thumbMessage}
            />
          )}

          {state.file && state.needsPassword && (
            <PdfPasswordPrompt
              fileName={state.file.name}
              error={state.passwordError}
              busy={state.thumbStatus === 'processing'}
              note={t('pageEditor.passwordNote')}
              onSubmit={(pwd) => state.loadThumbnails(state.file!, pwd)}
            />
          )}

          {state.hasLoadedPages && (
            <div
              className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <PageEditorToolbar
                pageCount={state.pages.length}
                isProcessing={state.isProcessing}
                onRotateAll={state.rotateAll}
                onReverseOrder={state.reverseOrder}
                onRestoreOriginal={state.restoreOriginal}
              />

              {state.pages.length > 0 && (
                <div
                  className="border-t pt-[var(--space-4)]"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  <PageEditorFilenameField
                    outputName={state.outputName}
                    isProcessing={state.isProcessing}
                    onChange={(value) => {
                      state.setOutputName(value);
                      state.clearResult();
                    }}
                  />
                </div>
              )}

              {renderSaveButton(false)}
            </div>
          )}

          {(state.status !== 'idle' || state.downloadBlob) && (
            <div className="space-y-[var(--space-4)]">
              <ProcessingStatus
                state={state.status}
                progress={state.progress}
                message={state.statusMessage}
              />
              {state.downloadBlob && state.status === 'success' && (
                <div
                  className="flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <p
                    className="min-w-0 tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {state.downloadName} ·{' '}
                    {(state.resultPages === 1
                      ? t('pageEditor.pageCountOne')
                      : t('pageEditor.pageCountMany')
                    ).replace('{count}', String(state.resultPages))}{' '}
                    · {formatFileSize(state.downloadBlob.size)}
                  </p>
                  <DownloadButton
                    blob={state.downloadBlob}
                    filename={state.downloadName}
                    label={t('pageEditor.download')}
                    editableName
                  />
                </div>
              )}
            </div>
          )}
        </div>
      }
      main={
        state.hasLoadedPages ? (
          <PageEditorGrid
            pages={state.pages}
            isProcessing={state.isProcessing}
            onMovePage={state.movePage}
            onRotatePage={state.rotatePage}
            onDuplicatePage={state.duplicatePage}
            onDeletePage={state.deletePage}
            onRestoreOriginal={state.restoreOriginal}
          />
        ) : (
          <ToolEmptyPreview />
        )
      }
      mobileActions={state.hasLoadedPages ? renderSaveButton(true) : undefined}
    />
  );
}

export default PageEditorTool;
