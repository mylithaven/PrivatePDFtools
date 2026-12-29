import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { ImageResizeFileList } from './resize/ImageResizeFileList';
import { ImageResizeResultPanel } from './resize/ImageResizeResultPanel';
import { ImageResizeSettings } from './resize/ImageResizeSettings';
import { useImageResize } from './resize/useImageResize';

export interface ImageResizeToolProps {
  onBack: () => void;
}

export function ImageResizeTool({ onBack }: ImageResizeToolProps) {
  const { t } = useI18n();
  const {
    items,
    mode,
    setMode,
    keepAspect,
    setKeepAspect,
    targetWidth,
    targetHeight,
    percentage,
    setPercentage,
    selectedPresetId,
    setSelectedPresetId,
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
    canResize,
    refOrigW,
    refOrigH,
    computeDimsForImage,
    clearResults,
    handleFilesChange,
    removeItem,
    handleWidthChange,
    handleHeightChange,
    handleResize,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  } = useImageResize();

  const hasOutput = items.some((item) => item.result !== null) || zipBlob !== null;

  return (
    <ToolLayout
      title={t('imageResize.title')}
      description={t('imageResize.description')}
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
            label={t('imageResize.dropzone.label')}
            hint={t('imageResize.dropzone.hintMultiple')}
          />

          <ImageResizeFileList
            items={items}
            disabled={isProcessing}
            isTargetMode={(format === 'image/jpeg' || format === 'image/webp') && sizeMode === 'target'}
            getExpectedDims={computeDimsForImage}
            onRemove={removeItem}
          />
        </div>
      }
      settings={
        items.length > 0 ? (
          <ImageResizeSettings
            mode={mode}
            keepAspect={keepAspect}
            targetWidth={targetWidth}
            targetHeight={targetHeight}
            percentage={percentage}
            selectedPresetId={selectedPresetId}
            format={format}
            sizeMode={sizeMode}
            quality={quality}
            targetValue={targetValue}
            targetUnit={targetUnit}
            refOrigW={refOrigW}
            refOrigH={refOrigH}
            disabled={isProcessing}
            onModeChange={(next) => {
              setMode(next);
              clearResults();
            }}
            onKeepAspectToggle={() => {
              const next = !keepAspect;
              setKeepAspect(next);
              if (next && refOrigW && refOrigH) {
                const w = Number(targetWidth);
                if (w > 0 && Number.isFinite(w)) {
                  handleWidthChange(String(w));
                  return;
                }
              }
              clearResults();
            }}
            onWidthChange={handleWidthChange}
            onHeightChange={handleHeightChange}
            onPercentageChange={(next) => {
              setPercentage(next);
              clearResults();
            }}
            onPresetChange={(next) => {
              setSelectedPresetId(next);
              clearResults();
            }}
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
              onClick={() => void handleResize()}
              disabled={!canResize}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {isProcessing
                ? t('imageResize.actionResizing')
                : items.length === 1
                  ? t('imageResize.actionResize')
                  : t('imageResize.actionResizeMany').replace('{count}', String(items.length))}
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
          <ImageResizeResultPanel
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

export default ImageResizeTool;
