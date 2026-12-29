import { AlertTriangle } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { localizePath, useI18n } from '../../i18n';
import { PdfToTextFileList } from './toText/PdfToTextFileList';
import { PdfToTextResultPanel } from './toText/PdfToTextResultPanel';
import { PdfToTextSettingsPanel } from './toText/PdfToTextSettingsPanel';
import { usePdfToTextState } from './toText/usePdfToTextState';

export interface PdfToTextToolProps {
  onBack: () => void;
}

export function PdfToTextTool({ onBack }: PdfToTextToolProps) {
  const { locale, t } = useI18n();
  const state = usePdfToTextState();
  const showPerFileDownload = state.outputMode === 'per-file' && state.downloadItems.length > 1;
  const showFilename = state.items.length === 1 || (state.items.length > 1 && state.outputMode === 'combined');

  return (
    <ToolLayout
      title={t('pdfToText.title')}
      description={t('pdfToText.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={state.items.length > 0 || state.entries.length > 0 ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div
            role="note"
            className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-warning-soft)',
              borderColor: 'var(--color-warning)',
              color: 'var(--color-warning)',
            }}
          >
            <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="leading-snug">
              {t('pdfToText.scannedWarning')}{' '}
              <a
                href={localizePath('/pdf/ocr', locale)}
                className="font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ outlineColor: 'var(--color-accent)' }}
              >
                {t('pdfToText.scannedLink')}
              </a>
            </p>
          </div>

          <FileDropzone
            files={state.items.map((item) => item.file)}
            onFilesChange={state.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple
            disabled={state.isProcessing}
            showFileList={false}
            label={
              state.items.length > 0
                ? t('pdfToText.dropzone.addMore')
                : t('pdfToText.dropzone.choose')
            }
            hint={t('pdfToText.dropzone.hint')}
          />

          <PdfToTextFileList
            items={state.items}
            disabled={state.isProcessing}
            perFileDownloads={state.perFileDownloads}
            showPerFileDownload={showPerFileDownload}
            onUnlock={state.loadItemMeta}
            onRemove={state.handleRemoveItem}
          />
        </div>
      }
      settings={
        state.items.length > 0 ? (
          <PdfToTextSettingsPanel
            showOutputMode={state.items.length > 1}
            outputMode={state.outputMode}
            onOutputModeChange={state.handleOutputModeChange}
            includePageHeaders={state.includePageHeaders}
            onIncludePageHeadersToggle={state.handleIncludePageHeadersToggle}
            showFilename={showFilename}
            filename={state.filename}
            onFilenameChange={state.setFilename}
            disabled={state.isProcessing}
          />
        ) : undefined
      }
      actions={
        state.items.length > 0 ? (
          <>
            <button
              type="button"
              onClick={() => void state.handleExtract()}
              disabled={!state.canExtract}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {state.isProcessing
                ? t('pdfToText.actionExtracting')
                : state.items.length > 1
                  ? t('pdfToText.actionExtractMany').replace('{count}', String(state.items.length))
                  : t('pdfToText.actionExtract')}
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
        state.status !== 'idle' || state.entries.length > 0 || state.scannedCount > 0 ? (
          <PdfToTextResultPanel
            status={state.status}
            progress={state.progress}
            statusMessage={state.statusMessage}
            outputMode={state.outputMode}
            succeededCount={state.entries.length}
            scannedCount={state.scannedCount}
            totalQueuedInRun={state.totalQueuedInRun}
            totalWords={state.totals.words}
            totalChars={state.totals.chars}
            downloadItems={state.downloadItems}
            zipBlob={state.zipBlob}
            downloadMode={state.downloadMode}
            onDownloadModeChange={state.setDownloadMode}
            onDownloadAllSeparately={state.handleDownloadAllSeparately}
            previewText={state.previewText}
            copied={state.copied}
            onCopy={() => void state.handleCopy()}
          />
        ) : undefined
      }
    />
  );
}

export default PdfToTextTool;
