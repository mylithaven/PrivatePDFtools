import { FileDropzone } from '../../components/FileDropzone';
import { OcrOfflineCard } from '../../components/OcrOfflineCard';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import type { OcrLanguage } from '../../services/ocrService';
import { ScannedPdfFileCard } from './ocr/ScannedPdfFileCard';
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

  return (
    <ToolLayout
      title={t(state.copy.titleKey)}
      description={t(state.copy.descriptionKey)}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={state.file || state.result ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <OcrOfflineCard language={language} />

          <FileDropzone
            files={state.files}
            onFilesChange={state.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={state.isProcessing}
            showFileList={false}
            label={state.file ? t('pdfOcr.dropzone.replace') : t('pdfOcr.dropzone.choose')}
            hint={t('pdfOcr.dropzone.hint')}
          />

          {state.file && (
            <ScannedPdfFileCard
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
              note={t('pdfOcr.passwordNote')}
              onSubmit={(pwd) => state.loadPdfMeta(state.file!, pwd)}
            />
          )}
        </div>
      }
      settings={
        state.file && state.pageCount && !state.metaError ? (
          <ScannedPdfSettingsPanel
            dpi={state.dpi}
            pageCount={state.pageCount}
            includePageHeaders={state.includePageHeaders}
            isProcessing={state.isProcessing}
            localizedLangName={state.localizedLangName}
            onDpiChange={state.handleDpiChange}
            onTogglePageHeaders={state.handleTogglePageHeaders}
          />
        ) : undefined
      }
      actions={
        state.file && state.pageCount && !state.metaError ? (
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
              {state.isProcessing ? t('pdfOcr.actionRunning') : t('pdfOcr.actionRun')}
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
        state.status !== 'idle' || state.result ? (
          <ScannedPdfResultPanel
            language={language}
            localizedLangName={state.localizedLangName}
            status={state.status}
            progress={state.progress}
            statusMessage={state.statusMessage}
            result={state.result}
            combinedText={state.combinedText}
            txtBlob={state.txtBlob}
            downloadName={state.downloadName}
            copied={state.copied}
            onCopy={() => void state.handleCopy()}
          />
        ) : undefined
      }
    />
  );
}

export default ScannedPdfToTextTool;
