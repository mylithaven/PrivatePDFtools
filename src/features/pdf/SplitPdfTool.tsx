import { AlertCircle, FileText, Loader2 } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { SplitPdfResultPanel } from './split/SplitPdfResultPanel';
import { SplitPdfSettingsPanel } from './split/SplitPdfSettingsPanel';
import { useSplitPdfState } from './split/useSplitPdfState';

export interface SplitPdfToolProps {
  onBack: () => void;
}

export function SplitPdfTool({ onBack }: SplitPdfToolProps) {
  const { t } = useI18n();
  const state = useSplitPdfState();

  return (
    <ToolLayout
      title={t('splitPdf.title')}
      description={t('splitPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={state.file || state.outputFiles.length > 0 ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={state.files}
            onFilesChange={state.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={state.isProcessing}
            showFileList={false}
            label={state.file ? t('splitPdf.dropzone.replace') : t('splitPdf.dropzone.choose')}
            hint={t('splitPdf.dropzone.hint')}
          />

          {state.file && (
            <div
              className="flex items-center gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div
                className="flex h-16 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {state.metaLoading && (
                  <Loader2
                    size={16}
                    strokeWidth={2}
                    className="animate-spin"
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                )}
                {!state.metaLoading && state.thumbnailUrl && (
                  <img
                    src={state.thumbnailUrl}
                    alt={`${t('splitPdf.previewAltPrefix')} ${state.file.name}`}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
                {!state.metaLoading && !state.thumbnailUrl && (
                  state.metaError ? (
                    <AlertCircle
                      size={18}
                      strokeWidth={1.75}
                      style={{ color: 'var(--color-error)' }}
                      aria-hidden="true"
                    />
                  ) : (
                    <FileText
                      size={18}
                      strokeWidth={1.75}
                      style={{ color: 'var(--color-text-muted)' }}
                      aria-hidden="true"
                    />
                  )
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className="truncate font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {state.file.name}
                </p>
                <p
                  className="mt-0.5 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {formatFileSize(state.file.size)}
                  {state.pageCount !== null && (
                    <>
                      {' · '}
                      {state.pageCount}{' '}
                      {state.pageCount === 1
                        ? t('splitPdf.pageSingular')
                        : t('splitPdf.pagePlural')}
                    </>
                  )}
                </p>
                {state.metaError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {state.metaError}
                  </p>
                )}
              </div>
            </div>
          )}

          {state.file && state.needsPassword && (
            <PdfPasswordPrompt
              error={state.passwordError}
              busy={state.metaLoading}
              note={t('splitPdf.passwordNote')}
              onSubmit={(pwd) => state.loadPdfMeta(state.file!, pwd)}
            />
          )}
        </div>
      }
      settings={
        state.file && state.pageCount && !state.metaError ? (
          <SplitPdfSettingsPanel
            pageCount={state.pageCount}
            mode={state.mode}
            onModeChange={(next) => {
              state.setMode(next);
              state.clearResult();
            }}
            rangeInput={state.rangeInput}
            onRangeInputChange={(next) => {
              state.setRangeInput(next);
              state.clearResult();
            }}
            rangeError={state.rangePreview.error}
            rangeGroupCount={state.rangePreview.groups?.length ?? null}
            isProcessing={state.isProcessing}
          />
        ) : undefined
      }
      actions={
        state.file && state.pageCount && !state.metaError ? (
          <div className="flex flex-col gap-[var(--space-2)] sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => void state.handleSplit()}
              disabled={!state.canSplit}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {state.isProcessing ? t('splitPdf.actionSplitting') : t('splitPdf.actionSplit')}
            </button>
            {state.isProcessing && (
              <button
                type="button"
                onClick={state.handleCancel}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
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
        ) : undefined
      }
      result={
        <SplitPdfResultPanel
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
      }
    />
  );
}

export default SplitPdfTool;
