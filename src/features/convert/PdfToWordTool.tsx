import { AlertTriangle, Info } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { localizePath, useI18n } from '../../i18n';
import { PdfToWordFileList } from './pdfToWord/PdfToWordFileList';
import { PdfToWordResultPanel } from './pdfToWord/PdfToWordResultPanel';
import { PdfToWordSettingsPanel } from './pdfToWord/PdfToWordSettingsPanel';
import { usePdfToWordState } from './pdfToWord/usePdfToWordState';

export interface PdfToWordToolProps {
  onBack: () => void;
}

export function PdfToWordTool({ onBack }: PdfToWordToolProps) {
  const { locale, t } = useI18n();
  const state = usePdfToWordState();
  const downloadableCount = state.results.filter((item) => item.hasText && item.blob).length;

  return (
    <ToolLayout
      title={t('pdfToWord.title')}
      description={t('pdfToWord.description')}
      onBack={onBack}
      backLabel={t('nav.convert')}
      onReset={state.items.length > 0 || state.results.length > 0 ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div className="space-y-[var(--space-2)]">
            <div
              role="note"
              className="flex items-start gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <Info
                size={16}
                strokeWidth={1.75}
                className="mt-0.5 shrink-0"
                style={{ color: 'var(--color-accent)' }}
                aria-hidden="true"
              />
              <p className="text-[var(--text-sm)] font-medium leading-snug">
                {t('pdfToWord.noticeTextOnly')}
              </p>
            </div>

            <div
              role="alert"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-warning)',
              }}
            >
              <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">
                {t('pdfToWord.noticeScannedBefore')}{' '}
                <a
                  href={localizePath('/pdf/ocr', locale)}
                  className="font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ outlineColor: 'var(--color-accent)' }}
                >
                  {t('pdfToWord.noticeScannedLink')}
                </a>{' '}
                {t('pdfToWord.noticeScannedAfter')}
              </p>
            </div>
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
                ? t('pdfToWord.dropzone.addMore')
                : t('pdfToWord.dropzone.choose')
            }
            hint={t('pdfToWord.dropzone.hint')}
          />

          <PdfToWordFileList
            items={state.items}
            disabled={state.isProcessing}
            showPerFileDownload={downloadableCount > 1}
            onUnlock={state.loadItemMeta}
            onRemove={state.handleRemoveItem}
          />
        </div>
      }
      settings={
        state.items.length > 0 ? (
          <PdfToWordSettingsPanel
            pageBreaks={state.pageBreaks}
            onPageBreaksToggle={state.handlePageBreaksToggle}
            includePageLabels={state.includePageLabels}
            onIncludePageLabelsToggle={state.handleIncludePageLabelsToggle}
            filename={state.filename}
            onFilenameChange={state.setFilename}
            onFilenameBlur={() => void state.rebuildSingleDocx({ outputFilename: state.filename })}
            showFilename={state.items.length <= 1}
            disabled={state.isProcessing}
          />
        ) : undefined
      }
      actions={
        state.items.length > 0 ? (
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
                ? t('pdfToWord.actionConverting')
                : state.items.length > 1
                  ? t('pdfToWord.actionConvertMany').replace('{count}', String(state.items.length))
                  : t('pdfToWord.actionConvert')}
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
        state.status !== 'idle' || state.results.length > 0 || state.scannedCount > 0 ? (
          <PdfToWordResultPanel
            status={state.status}
            progress={state.progress}
            statusMessage={state.statusMessage}
            results={state.results}
            scannedCount={state.scannedCount}
            totalQueuedInRun={state.totalQueuedInRun}
            previewText={state.previewText}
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

export default PdfToWordTool;
