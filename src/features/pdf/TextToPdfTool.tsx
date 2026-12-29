import { Info } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { TextToPdfFileList } from './textToPdf/TextToPdfFileList';
import { TextToPdfResultPanel } from './textToPdf/TextToPdfResultPanel';
import { TextToPdfSettingsPanel } from './textToPdf/TextToPdfSettingsPanel';
import { useTextToPdfState } from './textToPdf/useTextToPdfState';

export interface TextToPdfToolProps {
  onBack: () => void;
}

export function TextToPdfTool({ onBack }: TextToPdfToolProps) {
  const { t } = useI18n();
  const state = useTextToPdfState();
  const wordCount = state.text.trim() ? state.text.trim().split(/\s+/).filter(Boolean).length : 0;

  return (
    <ToolLayout
      title={t('textToPdf.title')}
      description={t('textToPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={
        state.text || state.items.length > 0 || state.results.length > 0 || state.status !== 'idle'
          ? state.handleReset
          : undefined
      }
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={state.items.map((item) => item.file)}
            onFilesChange={state.handleFilesChange}
            accept="text/plain,.txt"
            multiple
            disabled={state.isProcessing}
            showFileList={false}
            label={
              state.items.length > 0
                ? t('textToPdf.dropzone.addMore')
                : t('textToPdf.dropzone.choose')
            }
            hint={t('textToPdf.dropzone.hint')}
          />

          <TextToPdfFileList
            items={state.items}
            disabled={state.isProcessing}
            showPerFileDownload={state.results.length > 1}
            onRemove={state.handleRemoveItem}
          />

          {state.hasBatchFiles ? (
            <div
              role="note"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <Info
                size={15}
                className="mt-0.5 shrink-0"
                style={{ color: 'var(--color-accent)' }}
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p>{t('textToPdf.multiFileNote')}</p>
                <p>{t('textToPdf.fontNote')}</p>
              </div>
            </div>
          ) : (
            <div
              className="space-y-[var(--space-2)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex items-baseline justify-between gap-[var(--space-2)]">
                <label
                  htmlFor="text-to-pdf-input"
                  className="font-semibold"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {t('textToPdf.contentLabel')}
                </label>
                <span
                  className="tabular-nums text-[var(--text-xs)]"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {wordCount.toLocaleString()}{' '}
                  {t(wordCount === 1 ? 'textToPdf.wordSingular' : 'textToPdf.wordPlural')} ·{' '}
                  {state.text.length.toLocaleString()} {t('textToPdf.charsLabel')}
                </span>
              </div>

              <textarea
                id="text-to-pdf-input"
                value={state.text}
                onChange={(e) => {
                  state.setText(e.target.value);
                  state.clearResult();
                }}
                disabled={state.isProcessing}
                rows={9}
                placeholder={t('textToPdf.placeholder')}
                className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-sm)',
                  fontFamily: 'var(--font-mono)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
              <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                {t('textToPdf.fontNote')}
              </p>
            </div>
          )}
        </div>
      }
      settings={
        <TextToPdfSettingsPanel
          fontSize={state.fontSize}
          onFontSizeChange={(next) => {
            state.setFontSize(next);
            state.clearResult();
          }}
          marginPt={state.marginPt}
          onMarginPtChange={(next) => {
            state.setMarginPt(next);
            state.clearResult();
          }}
          pageSize={state.pageSize}
          onPageSizeChange={(next) => {
            state.setPageSize(next);
            state.clearResult();
          }}
          filename={state.filename}
          onFilenameChange={(next) => {
            state.setFilename(next);
            state.clearResult();
          }}
          showFilename={!state.hasBatchFiles}
          disabled={state.isProcessing}
        />
      }
      actions={
        <>
          <button
            type="button"
            onClick={() => void state.handleBuildPdf()}
            disabled={!state.canBuild}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {state.isProcessing
              ? t('textToPdf.actionCreating')
              : state.hasBatchFiles
                ? t('textToPdf.actionCreateMany').replace('{count}', String(state.items.length))
                : t('textToPdf.actionCreate')}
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
          <TextToPdfResultPanel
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

export default TextToPdfTool;
