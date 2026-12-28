import { AlertTriangle, Info } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { MarkdownEditorPanel } from './markdownToPdf/MarkdownEditorPanel';
import { MarkdownOptionsPanel } from './markdownToPdf/MarkdownOptionsPanel';
import { useMarkdownToPdfState } from './markdownToPdf/useMarkdownToPdfState';

export interface MarkdownToPdfToolProps {
  onBack: () => void;
}

export function MarkdownToPdfTool({ onBack }: MarkdownToPdfToolProps) {
  const { t } = useI18n();
  const state = useMarkdownToPdfState();

  return (
    <ToolLayout
      title={t('markdownToPdf.title')}
      description={t('markdownToPdf.description')}
      onBack={onBack}
      backLabel={t('nav.convert')}
      onReset={state.hasContent || state.files.length > 0 || state.result ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          {/* Clear basic-layout notice */}
          <div
            role="note"
            className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <Info size={16} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
            <span>
              <strong style={{ color: 'var(--color-text)' }}>{t('markdownToPdf.noticeTitle')}</strong>{' '}
              {t('markdownToPdf.noticeBody')}
            </span>
          </div>

          <FileDropzone
            files={state.files}
            onFilesChange={state.handleFilesChange}
            accept=".md,.markdown,.txt,text/markdown,text/plain"
            multiple={false}
            disabled={state.isProcessing}
            label={t('markdownToPdf.dropzone.label')}
            hint={t('markdownToPdf.dropzone.hint')}
            showFileList={true}
          />
        </div>
      }
      settings={
        <div className="space-y-[var(--space-5)]">
          <MarkdownEditorPanel
            markdown={state.markdown}
            onMarkdownChange={(next) => {
              state.setMarkdown(next);
              state.clearResult();
            }}
            mobileTab={state.mobileTab}
            onMobileTabChange={state.setMobileTab}
            onLoadSample={state.handleLoadSample}
            isProcessing={state.isProcessing}
          />

          <MarkdownOptionsPanel
            pageSize={state.pageSize}
            onPageSizeChange={(next) => {
              state.setPageSize(next);
              state.clearResult();
            }}
            marginPreset={state.marginPreset}
            onMarginPresetChange={(next) => {
              state.setMarginPreset(next);
              state.clearResult();
            }}
            fontSize={state.fontSize}
            onFontSizeChange={(next) => {
              state.setFontSize(next);
              state.clearResult();
            }}
            outputFilename={state.outputFilename}
            onOutputFilenameChange={(next) => {
              state.setOutputFilename(next);
              state.clearResult();
            }}
            pageNumbers={state.pageNumbers}
            onPageNumbersChange={(next) => {
              state.setPageNumbers(next);
              state.clearResult();
            }}
            isProcessing={state.isProcessing}
          />
        </div>
      }
      actions={
        <div className="flex flex-wrap items-center gap-[var(--space-3)]">
          <button
            type="button"
            onClick={() => void state.handleExport()}
            disabled={!state.hasContent || state.isProcessing}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              fontSize: 'var(--text-sm)',
            }}
          >
            <span>
              {state.isProcessing ? t('markdownToPdf.actionExporting') : t('markdownToPdf.actionExport')}
            </span>
          </button>
          {!state.hasContent && (
            <span className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('markdownToPdf.emptyHint')}
            </span>
          )}
        </div>
      }
      result={
        <>
          <ProcessingStatus
            state={state.status}
            progress={state.progress}
            message={state.statusMessage}
          />
          {state.result && state.status === 'success' && (
            <div className="mt-[var(--space-4)] space-y-[var(--space-3)]">
              <div
                className="flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:flex-row sm:items-center sm:justify-between"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div className="text-[var(--text-sm)]">
                  <p className="font-medium" style={{ color: 'var(--color-text)' }}>
                    {state.result.name}
                  </p>
                  <p className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                    {state.result.pageCount}{' '}
                    {state.result.pageCount === 1
                      ? t('markdownToPdf.pageSingular')
                      : t('markdownToPdf.pagePlural')}{' '}
                    · {formatFileSize(state.result.blob.size)}
                  </p>
                </div>
                <DownloadButton
                  blob={state.result.blob}
                  filename={state.result.name}
                  label={t('markdownToPdf.downloadPdf')}
                  showSize={true}
                />
              </div>

              {state.result.replacedUnsupportedChars > 0 && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2.5 text-[var(--text-xs)]"
                  style={{
                    backgroundColor: 'var(--color-warning-soft)',
                    borderColor: 'var(--color-warning)',
                    color: 'var(--color-warning)',
                  }}
                >
                  <AlertTriangle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    {state.result.replacedUnsupportedChars === 1
                      ? t('markdownToPdf.replacedCharsOne')
                      : t('markdownToPdf.replacedCharsMany').replace(
                          '{count}',
                          String(state.result.replacedUnsupportedChars)
                        )}
                  </span>
                </div>
              )}
            </div>
          )}
        </>
      }
    />
  );
}

export default MarkdownToPdfTool;
