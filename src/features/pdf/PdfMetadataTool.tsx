import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { MetadataFieldsPanel } from './metadata/MetadataFieldsPanel';
import { MetadataFileList } from './metadata/MetadataFileList';
import { MetadataResultPanel } from './metadata/MetadataResultPanel';
import { usePdfMetadataState } from './metadata/usePdfMetadataState';

export interface PdfMetadataToolProps {
  onBack: () => void;
}

export function PdfMetadataTool({ onBack }: PdfMetadataToolProps) {
  const { t } = useI18n();
  const state = usePdfMetadataState();

  return (
    <ToolLayout
      title={t('pdfMetadata.title')}
      description={t('pdfMetadata.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={state.items.length > 0 || state.results.length > 0 ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={state.items.map((item) => item.file)}
            onFilesChange={state.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple
            disabled={state.isProcessing}
            showFileList={false}
            label={
              state.items.length > 0
                ? t('pdfMetadata.dropzone.addMore')
                : t('pdfMetadata.dropzone.choose')
            }
            hint={t('pdfMetadata.dropzone.hint')}
          />

          <MetadataFileList
            items={state.items}
            disabled={state.isProcessing}
            onUnlock={(id, file, pwd) => state.loadItemMetadata(id, file, pwd)}
            onRemove={state.handleRemoveItem}
          />
        </div>
      }
      settings={
        state.readyMetas.length > 0 ? (
          <MetadataFieldsPanel
            readyMetas={state.readyMetas}
            selectedFields={state.selectedFields}
            disabled={state.isProcessing}
            onToggleField={state.toggleField}
            onSelectAll={state.selectAllFields}
            onClearSelection={state.clearSelection}
          />
        ) : undefined
      }
      actions={
        state.items.length > 0 ? (
          <>
            <button
              type="button"
              onClick={() => void state.handleClear()}
              disabled={!state.canClear}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {state.isProcessing
                ? t('pdfMetadata.actionClearing')
                : state.selectedFields.size === 0
                  ? t('pdfMetadata.actionSelectFirst')
                  : state.items.length > 1
                    ? t('pdfMetadata.actionClearBatch').replace(
                        '{count}',
                        String(state.items.length)
                      )
                    : t(
                        state.selectedFields.size === 1
                          ? 'pdfMetadata.actionClearOne'
                          : 'pdfMetadata.actionClearMany'
                      ).replace('{count}', String(state.selectedFields.size))}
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
        state.status !== 'idle' || state.results.length > 0 ? (
          <MetadataResultPanel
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

export default PdfMetadataTool;
