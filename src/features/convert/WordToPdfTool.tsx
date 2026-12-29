import { Info } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { WordToPdfFileList } from './wordToPdf/WordToPdfFileList';
import { WordToPdfResultPanel } from './wordToPdf/WordToPdfResultPanel';
import { WordToPdfSettingsPanel } from './wordToPdf/WordToPdfSettingsPanel';
import { useWordToPdfState } from './wordToPdf/useWordToPdfState';

export interface WordToPdfToolProps {
  onBack: () => void;
}

export function WordToPdfTool({ onBack }: WordToPdfToolProps) {
  const { t } = useI18n();
  const state = useWordToPdfState();

  return (
    <ToolLayout
      title={t('wordToPdf.title')}
      description={t('wordToPdf.description')}
      onBack={onBack}
      backLabel={t('nav.convert')}
      onReset={state.items.length > 0 || state.results.length > 0 ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div
            role="note"
            className="flex items-start gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
            style={{
              backgroundColor: 'var(--color-warning-soft)',
              borderColor: 'var(--color-warning)',
              color: 'var(--color-warning)',
            }}
          >
            <Info size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-[var(--text-sm)] font-medium leading-snug">
              {t('wordToPdf.noticeBasic')}
            </p>
          </div>

          <FileDropzone
            files={state.items.map((item) => item.file)}
            onFilesChange={state.handleFilesChange}
            accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            multiple
            disabled={state.isProcessing}
            showFileList={false}
            label={
              state.items.length > 0
                ? t('wordToPdf.dropzone.addMore')
                : t('wordToPdf.dropzone.choose')
            }
            hint={t('wordToPdf.dropzone.hint')}
          />

          <WordToPdfFileList
            items={state.items}
            disabled={state.isProcessing}
            showPerFileDownload={state.results.length > 1}
            onRemove={state.handleRemoveItem}
          />
        </div>
      }
      settings={
        <WordToPdfSettingsPanel
          pageSize={state.pageSize}
          onPageSizeChange={(next) => {
            state.setPageSize(next);
            state.clearResult();
          }}
          marginPt={state.marginPt}
          onMarginPtChange={(next) => {
            state.setMarginPt(next);
            state.clearResult();
          }}
          baseFontSize={state.baseFontSize}
          onBaseFontSizeChange={(next) => {
            state.setBaseFontSize(next);
            state.clearResult();
          }}
          filename={state.filename}
          onFilenameChange={(next) => {
            state.setFilename(next);
            state.clearResult();
          }}
          showFilename={state.items.length <= 1}
          disabled={state.isProcessing}
        />
      }
      actions={
        <>
          <button
            type="button"
            onClick={() => void state.handleConvert()}
            disabled={!state.canConvert}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {state.isProcessing
              ? t('wordToPdf.actionConverting')
              : state.items.length > 1
                ? t('wordToPdf.actionConvertMany').replace('{count}', String(state.items.length))
                : t('wordToPdf.actionConvert')}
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
      }
      result={
        state.status !== 'idle' || state.results.length > 0 ? (
          <WordToPdfResultPanel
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

export default WordToPdfTool;
