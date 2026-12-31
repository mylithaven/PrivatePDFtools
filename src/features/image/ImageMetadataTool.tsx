import { BatchDownloadControls } from '../../components/BatchDownloadControls';
import { BatchResultSummary } from '../../components/BatchResultSummary';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { MetadataFileList } from './metadata/MetadataFileList';
import { MetadataInspectorCard } from './metadata/MetadataInspectorCard';
import { MetadataSettingsPanel } from './metadata/MetadataSettingsPanel';
import { useImageMetadata } from './metadata/useImageMetadata';

export interface ImageMetadataToolProps {
  onBack: () => void;
}

export function ImageMetadataTool({ onBack }: ImageMetadataToolProps) {
  const { t } = useI18n();
  const {
    items,
    selectedItem,
    setSelectedId,
    outputFormat,
    setOutputFormat,
    quality,
    setQuality,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    zipBlob,
    zipFilename,
    isProcessing,
    canStrip,
    readableCount,
    clearResults,
    handleFilesChange,
    removeItem,
    handleStrip,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  } = useImageMetadata();

  const completedResults = items
    .map((item) => item.result)
    .filter((res): res is NonNullable<typeof res> => res !== null);
  const hasOutput = completedResults.length > 0 || zipBlob !== null;
  const totalOriginal = completedResults.reduce((sum, res) => sum + res.originalSize, 0);
  const totalOutput = completedResults.reduce((sum, res) => sum + res.newSize, 0);

  return (
    <ToolLayout
      title={t('imageMetadata.title')}
      description={t('imageMetadata.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={items.length > 0 || hasOutput ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={items.map((item) => item.file)}
            onFilesChange={handleFilesChange}
            accept="image/*"
            multiple
            disabled={isProcessing}
            showFileList={false}
            label={t('imageMetadata.dropzone.label')}
            hint={t('imageMetadata.dropzone.hintMultiple')}
          />

          <MetadataFileList
            items={items}
            selectedId={selectedItem?.id ?? null}
            disabled={isProcessing}
            onSelect={setSelectedId}
            onRemove={removeItem}
          />

          <MetadataInspectorCard item={selectedItem} showFilename={items.length > 1} />
        </div>
      }
      settings={
        readableCount > 0 ? (
          <MetadataSettingsPanel
            outputFormat={outputFormat}
            quality={quality}
            disabled={isProcessing}
            onFormatChange={(next) => {
              setOutputFormat(next);
              clearResults();
            }}
            onQualityChange={(next) => {
              setQuality(next);
              clearResults();
            }}
          />
        ) : undefined
      }
      actions={
        readableCount > 0 ? (
          <>
            <button
              type="button"
              onClick={() => void handleStrip()}
              disabled={!canStrip}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {isProcessing
                ? readableCount === 1
                  ? t('imageMetadata.actionRemoving')
                  : t('imageMetadata.actionRemovingMany')
                : readableCount === 1
                  ? t('imageMetadata.actionRemove')
                  : t('imageMetadata.actionRemoveMany').replace('{count}', String(readableCount))}
            </button>
            {isProcessing && (
              <button
                type="button"
                onClick={handleCancel}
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
        status !== 'idle' || hasOutput ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {completedResults.length > 0 && status === 'success' && (
              <div className="space-y-[var(--space-4)]">
                <BatchResultSummary
                  originalSize={totalOriginal}
                  resultSize={totalOutput}
                  fileCount={completedResults.length}
                />
                <BatchDownloadControls
                  items={completedResults.map((res) => ({ blob: res.blob, name: res.name }))}
                  zipBlob={completedResults.length > 1 ? zipBlob : null}
                  zipFilename={zipFilename || 'cleaned-images.zip'}
                  downloadMode={downloadMode}
                  onDownloadModeChange={setDownloadMode}
                  onDownloadAllSeparately={handleDownloadAllSeparately}
                  editableName
                  singleDownloadLabel={t('imageMetadata.downloadClean')}
                  zipDownloadLabel={t('imageMetadata.downloadZip')}
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default ImageMetadataTool;
