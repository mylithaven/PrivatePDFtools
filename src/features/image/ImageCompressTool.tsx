import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { ImageCompressFileList } from './compress/ImageCompressFileList';
import { ImageCompressResultPanel } from './compress/ImageCompressResultPanel';
import { ImageCompressSettings } from './compress/ImageCompressSettings';
import { useImageCompress } from './compress/useImageCompress';

export interface ImageCompressToolProps {
  onBack: () => void;
}

export function ImageCompressTool({ onBack }: ImageCompressToolProps) {
  const { t } = useI18n();
  const {
    items,
    format,
    setFormat,
    mode,
    setMode,
    quality,
    setQuality,
    targetValue,
    setTargetValue,
    targetUnit,
    setTargetUnit,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    zipBlob,
    zipFilename,
    isProcessing,
    canCompress,
    clearResults,
    handleFilesChange,
    removeItem,
    handleCompress,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  } = useImageCompress();

  const hasOutput = items.some((item) => item.result !== null) || zipBlob !== null;

  return (
    <ToolLayout
      title={t('imageCompress.title')}
      description={t('imageCompress.description')}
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
            label={t('imageCompress.dropzone.label')}
            hint={t('imageCompress.dropzone.hint')}
          />

          <ImageCompressFileList
            items={items}
            disabled={isProcessing}
            isTargetMode={mode === 'target'}
            onRemove={removeItem}
          />
        </div>
      }
      settings={
        items.length > 0 ? (
          <ImageCompressSettings
            format={format}
            mode={mode}
            quality={quality}
            targetValue={targetValue}
            targetUnit={targetUnit}
            disabled={isProcessing}
            onFormatChange={(next) => {
              setFormat(next);
              clearResults();
            }}
            onModeChange={(next) => {
              setMode(next);
              clearResults();
            }}
            onQualityChange={(next) => {
              setQuality(next);
              clearResults();
            }}
            onTargetValueChange={(next) => {
              setTargetValue(next);
              clearResults();
            }}
            onTargetUnitChange={(next) => {
              setTargetUnit(next);
              clearResults();
            }}
          />
        ) : undefined
      }
      actions={
        items.length > 0 ? (
          <>
            <button
              type="button"
              onClick={() => void handleCompress()}
              disabled={!canCompress}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {isProcessing
                ? t('imageCompress.actionCompressing')
                : items.length === 1
                  ? t('imageCompress.actionCompressOne')
                  : `${t('imageCompress.actionCompressManyPrefix')} ${items.length} ${t('imageCompress.actionCompressManySuffix')}`}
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
          <ImageCompressResultPanel
            status={status}
            progress={progress}
            statusMessage={statusMessage}
            items={items}
            zipBlob={zipBlob}
            zipFilename={zipFilename}
            downloadMode={downloadMode}
            onDownloadModeChange={setDownloadMode}
            onDownloadAllSeparately={handleDownloadAllSeparately}
          />
        ) : undefined
      }
    />
  );
}

export default ImageCompressTool;
