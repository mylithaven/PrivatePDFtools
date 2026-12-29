import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { ImageConvertFileList } from './convert/ImageConvertFileList';
import { ImageConvertResultPanel } from './convert/ImageConvertResultPanel';
import { ImageConvertSettings } from './convert/ImageConvertSettings';
import { useImageConvert } from './convert/useImageConvert';

export interface ImageConvertToolProps {
  onBack: () => void;
}

export function ImageConvertTool({ onBack }: ImageConvertToolProps) {
  const { t } = useI18n();
  const {
    items,
    format,
    setFormat,
    sizeMode,
    setSizeMode,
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
    canConvert,
    selectedFormatLabel,
    clearResults,
    handleFilesChange,
    removeItem,
    handleConvert,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  } = useImageConvert();

  const hasOutput = items.some((item) => item.result !== null) || zipBlob !== null;
  const hasAnyTransparency = items.some((item) => item.hasTransparency);

  return (
    <ToolLayout
      title={t('imageConvert.title')}
      description={t('imageConvert.description')}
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
            label={t('imageConvert.dropzone.label')}
            hint={t('imageConvert.dropzone.hintMultiple')}
          />

          <ImageConvertFileList
            items={items}
            disabled={isProcessing}
            isTargetMode={(format === 'image/jpeg' || format === 'image/webp') && sizeMode === 'target'}
            onRemove={removeItem}
          />
        </div>
      }
      settings={
        items.length > 0 ? (
          <ImageConvertSettings
            format={format}
            selectedFormatLabel={selectedFormatLabel}
            sizeMode={sizeMode}
            quality={quality}
            targetValue={targetValue}
            targetUnit={targetUnit}
            hasAnyTransparency={hasAnyTransparency}
            disabled={isProcessing}
            onFormatChange={(next) => {
              setFormat(next);
              clearResults();
            }}
            onSizeModeChange={(next) => {
              setSizeMode(next);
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
              onClick={() => void handleConvert()}
              disabled={!canConvert}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {isProcessing
                ? t('imageConvert.actionConverting')
                : items.length === 1
                  ? t('imageConvert.actionConvert').replace('{format}', selectedFormatLabel)
                  : t('imageConvert.actionConvertMany')
                      .replace('{count}', String(items.length))
                      .replace('{format}', selectedFormatLabel)}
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
          <ImageConvertResultPanel
            status={status}
            progress={progress}
            statusMessage={statusMessage}
            items={items}
            selectedFormatLabel={selectedFormatLabel}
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

export default ImageConvertTool;
