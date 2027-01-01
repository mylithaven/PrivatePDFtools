import { AlertTriangle } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { EditorPreview } from './editor/EditorPreview';
import { EditorSettingsPanel } from './editor/EditorSettingsPanel';
import { useImageEditorState } from './editor/useImageEditorState';

export interface ImageEditorToolProps {
  onBack: () => void;
}

export function ImageEditorTool({ onBack }: ImageEditorToolProps) {
  const { t } = useI18n();
  const {
    files,
    file,
    previewUrl,
    orientedW,
    orientedH,
    swapSides,
    tab,
    setTab,
    rotation,
    flipX,
    flipY,
    brightness,
    contrast,
    grayscale,
    crop,
    aspectId,
    format,
    sizeMode,
    quality,
    targetValue,
    targetUnit,
    isLossyFormat,
    canSave,
    status,
    progress,
    statusMessage,
    result,
    isProcessing,
    mpWarning,
    filterCss,
    outCropW,
    outCropH,
    hasAnyCrop,
    handleFilesChange,
    resetEdits,
    applyRotation,
    selectAspect,
    updateCropWidth,
    updateCropHeight,
    updateCropX,
    updateCropY,
    toggleFlipX,
    toggleFlipY,
    updateBrightness,
    updateContrast,
    toggleGrayscale,
    updateFormat,
    updateSizeMode,
    updateQuality,
    updateTargetValue,
    updateTargetUnit,
    handleSave,
    handleResetAll,
  } = useImageEditorState();

  const hasImage = Boolean(file && orientedW > 0);
  const hasPreview = Boolean(file && previewUrl && orientedW > 0 && orientedH > 0);

  const renderSaveButton = (mobile: boolean) => (
    <button
      type="button"
      onClick={handleSave}
      disabled={!canSave}
      className={`min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 ${
        mobile ? 'inline-flex w-full sm:w-auto' : 'hidden w-full lg:inline-flex'
      }`}
      style={{
        backgroundColor: 'var(--color-accent)',
        color: '#ffffff',
        fontSize: 'var(--text-sm)',
        outlineColor: 'var(--color-accent)',
      }}
    >
      {isProcessing ? t('imageEditor.actionSaving') : t('imageEditor.actionSave')}
    </button>
  );

  return (
    <ToolLayout
      title={t('imageEditor.title')}
      description={t('imageEditor.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={file || result ? handleResetAll : undefined}
      railSticky
      rail={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="image/*"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? t('imageEditor.dropzone.replace') : t('imageEditor.dropzone.choose')}
            hint={t('imageEditor.dropzone.hint')}
          />

          {mpWarning && (
            <div
              role="alert"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-3)] py-[var(--space-2)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                color: 'var(--color-warning)',
                fontSize: 'var(--text-xs)',
              }}
            >
              <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">{mpWarning.message}</p>
            </div>
          )}

          {hasImage && (
            <div
              className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <EditorSettingsPanel
                tab={tab}
                onTabChange={setTab}
                crop={crop}
                aspectId={aspectId}
                flipX={flipX}
                flipY={flipY}
                brightness={brightness}
                contrast={contrast}
                grayscale={grayscale}
                format={format}
                sizeMode={sizeMode}
                quality={quality}
                targetValue={targetValue}
                targetUnit={targetUnit}
                disabled={isProcessing}
                onSelectAspect={selectAspect}
                onCropWidthChange={updateCropWidth}
                onCropHeightChange={updateCropHeight}
                onCropXChange={updateCropX}
                onCropYChange={updateCropY}
                onRotate={applyRotation}
                onToggleFlipX={toggleFlipX}
                onToggleFlipY={toggleFlipY}
                onBrightnessChange={updateBrightness}
                onContrastChange={updateContrast}
                onToggleGrayscale={toggleGrayscale}
                onFormatChange={updateFormat}
                onSizeModeChange={updateSizeMode}
                onQualityChange={updateQuality}
                onTargetValueChange={updateTargetValue}
                onTargetUnitChange={updateTargetUnit}
              />

              {renderSaveButton(false)}
            </div>
          )}

          {(status !== 'idle' || result) && (
            <div className="space-y-[var(--space-4)]">
              <ProcessingStatus state={status} progress={progress} message={statusMessage} />
              {result && status === 'success' && (
                <div
                  className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {result.name} · {result.width}×{result.height} · {formatFileSize(result.newSize)}
                    {isLossyFormat && sizeMode === 'target' && result.usedQuality !== undefined
                      ? ` · q=${Math.round(result.usedQuality * 100)}%`
                      : ''}
                  </p>
                  <DownloadButton
                    blob={result.blob}
                    filename={result.name}
                    label={t('imageEditor.download')}
                    editableName
                  />
                  {result.targetMet === false && (
                    <div
                      role="alert"
                      className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-3)] py-[var(--space-2)]"
                      style={{
                        backgroundColor: 'var(--color-warning-soft)',
                        color: 'var(--color-warning)',
                        fontSize: 'var(--text-xs)',
                      }}
                    >
                      <AlertTriangle
                        size={16}
                        strokeWidth={1.75}
                        className="mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <p className="leading-snug">
                        {t('imageEditor.targetNotMet').replace(
                          '{size}',
                          formatFileSize(result.newSize)
                        )}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      }
      main={
        hasPreview ? (
          <EditorPreview
            previewUrl={previewUrl!}
            orientedW={orientedW}
            orientedH={orientedH}
            swapSides={swapSides}
            rotation={rotation}
            flipX={flipX}
            flipY={flipY}
            grayscale={grayscale}
            filterCss={filterCss}
            crop={crop}
            hasAnyCrop={hasAnyCrop}
            outCropW={outCropW}
            outCropH={outCropH}
            isProcessing={isProcessing}
            onResetEdits={resetEdits}
          />
        ) : (
          <ToolEmptyPreview />
        )
      }
      mobileActions={hasImage ? renderSaveButton(true) : undefined}
    />
  );
}

export default ImageEditorTool;
