import { Info } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { MarkdownEditorPanel } from './markdownToPdf/MarkdownEditorPanel';
import { MarkdownFileList } from './markdownToPdf/MarkdownFileList';
import { MarkdownOptionsPanel } from './markdownToPdf/MarkdownOptionsPanel';
import { MarkdownResultPanel } from './markdownToPdf/MarkdownResultPanel';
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
      onReset={
        state.hasContent || state.items.length > 0 || state.results.length > 0 || state.status !== 'idle'
          ? state.handleReset
          : undefined
      }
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
            files={state.items.map((item) => item.file)}
            onFilesChange={state.handleFilesChange}
            accept=".md,.markdown,.txt,text/markdown,text/plain"
            multiple
            disabled={state.isProcessing}
            label={
              state.items.length > 0
                ? t('markdownToPdf.dropzone.addMore')
                : t('markdownToPdf.dropzone.label')
            }
            hint={t('markdownToPdf.dropzone.hint')}
            showFileList={false}
          />

          <MarkdownFileList
            items={state.items}
            disabled={state.isProcessing}
            showPerFileDownload={state.results.length > 1}
            onRemove={state.handleRemoveItem}
          />

          {state.hasBatchFiles && (
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('markdownToPdf.multiFileNote')}
            </p>
          )}
        </div>
      }
      settings={
        <div className="space-y-[var(--space-5)]">
          {!state.hasBatchFiles && (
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
          )}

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
            showFilename={!state.hasBatchFiles}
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
              {state.isProcessing
                ? t('markdownToPdf.actionExporting')
                : state.hasBatchFiles
                  ? t('markdownToPdf.actionExportMany').replace('{count}', String(state.items.length))
                  : t('markdownToPdf.actionExport')}
            </span>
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
          {!state.hasContent && (
            <span className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('markdownToPdf.emptyHint')}
            </span>
          )}
        </div>
      }
      result={
        state.status !== 'idle' || state.results.length > 0 ? (
          <MarkdownResultPanel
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

export default MarkdownToPdfTool;
