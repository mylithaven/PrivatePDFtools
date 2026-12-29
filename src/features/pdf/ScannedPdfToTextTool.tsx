import { AlertTriangle } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { OcrOfflineCard } from '../../components/OcrOfflineCard';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import type { OcrLanguage } from '../../services/ocrService';
import { ScannedPdfFileList } from './ocr/ScannedPdfFileList';
import { ScannedPdfResultPanel } from './ocr/ScannedPdfResultPanel';
import { ScannedPdfSettingsPanel } from './ocr/ScannedPdfSettingsPanel';
import { useScannedPdfOcrState } from './ocr/useScannedPdfOcrState';

export interface ScannedPdfToTextToolProps {
  onBack: () => void;
  language?: OcrLanguage;
}

export function ScannedPdfToTextTool({ onBack, language = 'eng' }: ScannedPdfToTextToolProps) {
  const { t } = useI18n();
  const state = useScannedPdfOcrState(language);

  const runLabel = state.isProcessing
    ? t('pdfOcr.actionRunning')
    : state.readyCount > 1
      ? t('pdfOcr.actionRunMany').replace('{count}', String(state.readyCount))
      : t('pdfOcr.actionRun');

  const showResult =
    state.status !== 'idle' || state.downloadItems.length > 0 || state.noTextCount > 0;

  return (
    <ToolLayout
      title={t(state.copy.titleKey)}
      description={t(state.copy.descriptionKey)}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={state.items.length > 0 || showResult ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <OcrOfflineCard language={language} />

          <div
            className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-warning-soft)',
              borderColor: 'var(--color-warning)',
              color: 'var(--color-warning)',
            }}
          >
            <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="leading-snug">{t('pdfOcr.accuracyWarning')}</p>
          </div>

          <FileDropzone
            files={state.files}
            onFilesChange={state.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple
            disabled={state.isProcessing}
            showFileList={false}
            label={
              state.items.length > 0
                ? t('pdfOcr.dropzone.addMore')
                : t('pdfOcr.dropzone.choose')
            }
            hint={t('pdfOcr.dropzone.hint')}
          />

          <ScannedPdfFileList
            items={state.items}
            disabled={state.isProcessing}
            perFileDownloads={state.perFileDownloads}
            showPerFileDownload={
              state.status === 'success' &&
              state.outputMode === 'per-file' &&
              state.downloadItems.length > 1
            }
            onUnlock={state.handleUnlock}
            onRemove={state.handleRemove}
          />
        </div>
      }
      settings={
        state.items.length > 0 ? (
          <ScannedPdfSettingsPanel
            dpi={state.dpi}
            queueCount={state.items.length}
            hasMultiPagePdf={state.hasMultiPagePdf}
            hasLargePdf={state.hasLargePdf}
            includePageHeaders={state.includePageHeaders}
            outputMode={state.outputMode}
            outputFilename={state.outputFilename}
            isProcessing={state.isProcessing}
            localizedLangName={state.localizedLangName}
            onDpiChange={state.handleDpiChange}
            onTogglePageHeaders={state.handleTogglePageHeaders}
            onOutputModeChange={state.handleOutputModeChange}
            onOutputFilenameChange={state.handleOutputFilenameChange}
          />
        ) : undefined
      }
      actions={
        state.readyCount > 0 ? (
          <>
            <button
              type="button"
              onClick={() => void state.handleRunOcr()}
              disabled={!state.canRun}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {runLabel}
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
                {t('pdfOcr.cancel')}
              </button>
            )}
          </>
        ) : undefined
      }
      result={
        showResult ? (
          <ScannedPdfResultPanel
            language={language}
            localizedLangName={state.localizedLangName}
            status={state.status}
            progress={state.progress}
            statusMessage={state.statusMessage}
            outputMode={state.outputMode}
            succeededCount={state.succeededCount}
            noTextCount={state.noTextCount}
            singlePageCount={state.singlePageCount}
            totalQueuedInRun={state.totalQueuedInRun}
            wordCount={state.stats.wordCount}
            avgConfidence={state.stats.avgConfidence}
            downloadItems={state.downloadItems}
            zipBlob={state.zipBlob}
            zipFilename={state.copy.zipName}
            downloadMode={state.downloadMode}
            onDownloadModeChange={state.handleDownloadModeChange}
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

export default ScannedPdfToTextTool;
