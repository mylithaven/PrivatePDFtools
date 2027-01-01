import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { ExtractPagesGrid, ExtractPagesSummaryBar } from './extract/ExtractPagesGrid';
import { ExtractPagesResultPanel } from './extract/ExtractPagesResultPanel';
import { useExtractPagesState } from './extract/useExtractPagesState';

export interface ExtractPagesToolProps {
  onBack: () => void;
}

export function ExtractPagesTool({ onBack }: ExtractPagesToolProps) {
  const { t } = useI18n();
  const state = useExtractPagesState();

  const renderPrimaryActions = (mobile: boolean) => (
    <div
      className={
        mobile
          ? 'flex w-full flex-col gap-[var(--space-2)] sm:flex-row sm:justify-end'
          : 'hidden flex-col gap-[var(--space-2)] lg:flex'
      }
    >
      <button
        type="button"
        onClick={() => void state.handleExtract()}
        disabled={state.selectedPages.size === 0 || state.isProcessing}
        className={`inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 ${
          mobile ? 'w-full sm:w-auto' : 'w-full'
        }`}
        style={{
          backgroundColor: 'var(--color-accent)',
          color: '#ffffff',
          fontSize: 'var(--text-sm)',
          outlineColor: 'var(--color-accent)',
        }}
      >
        {state.isProcessing
          ? t('extractPages.actionExtracting')
          : state.selectedPages.size === 0
            ? t('extractPages.actionSelectFirst')
            : t(
                state.selectedPages.size === 1
                  ? 'extractPages.actionExtractOne'
                  : 'extractPages.actionExtractMany'
              ).replace('{count}', String(state.selectedPages.size))}
      </button>
      {state.isProcessing && (
        <button
          type="button"
          onClick={state.handleCancel}
          className={`inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
            mobile ? 'w-full sm:w-auto' : 'w-full'
          }`}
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
    </div>
  );

  return (
    <ToolLayout
      title={t('extractPages.title')}
      description={t('extractPages.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={state.file || state.outputFiles.length > 0 ? state.handleReset : undefined}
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
            label={
              state.file ? t('extractPages.dropzone.replace') : t('extractPages.dropzone.choose')
            }
            hint={t('extractPages.dropzone.hint')}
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
              note={t('extractPages.passwordNote')}
              onSubmit={(pwd) => state.loadThumbnails(state.file!, pwd)}
            />
          )}

          {state.thumbnails.length > 0 && (
            <div
              className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <ExtractPagesSummaryBar
                totalPages={state.thumbnails.length}
                selectedCount={state.selectedPages.size}
                isProcessing={state.isProcessing}
                onSelectAll={state.selectAll}
                onClearSelection={state.clearSelection}
              />

              <div className="space-y-[var(--space-2)] border-t pt-[var(--space-4)]" style={{ borderColor: 'var(--color-border)' }}>
                <span
                  className="block font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {t('extractPages.outputFormatLabel')}
                </span>
                <div
                  role="group"
                  aria-label={t('extractPages.outputFormatLabel')}
                  className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
                  style={{ backgroundColor: 'var(--color-bg)' }}
                >
                  {(
                    [
                      { id: 'single', label: t('extractPages.modeSingle') },
                      { id: 'zip', label: t('extractPages.modeZip') },
                    ] as const
                  ).map((option) => {
                    const active = state.outputMode === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={active}
                        disabled={state.isProcessing}
                        onClick={() => {
                          state.setOutputMode(option.id);
                          state.clearResult();
                        }}
                        className="min-h-[44px] rounded-[var(--radius-sm)] px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                        style={{
                          backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                          color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                          boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                          outlineColor: 'var(--color-accent)',
                        }}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {renderPrimaryActions(false)}
            </div>
          )}

          <ExtractPagesResultPanel
            status={state.status}
            progress={state.progress}
            statusMessage={state.statusMessage}
            outputFiles={state.outputFiles}
            zipBlob={state.zipBlob}
            zipName={state.zipName}
            downloadMode={state.downloadMode}
            onDownloadModeChange={state.setDownloadMode}
            onDownloadAllSeparately={state.handleDownloadAllSeparately}
          />
        </div>
      }
      main={
        state.thumbnails.length > 0 ? (
          <ExtractPagesGrid
            thumbnails={state.thumbnails}
            selectedPages={state.selectedPages}
            isProcessing={state.isProcessing}
            onTogglePage={state.togglePage}
            onSelectAll={state.selectAll}
            onClearSelection={state.clearSelection}
            showSummary={false}
          />
        ) : (
          <ToolEmptyPreview />
        )
      }
      mobileActions={state.thumbnails.length > 0 ? renderPrimaryActions(true) : undefined}
    />
  );
}

export default ExtractPagesTool;
