import { AlertTriangle } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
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

  return (
    <ToolLayout
      title={t('imageEditor.title')}
      description={t('imageEditor.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={file || result ? handleResetAll : undefined}
      dropzone={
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

          {file && previewUrl && orientedW > 0 && orientedH > 0 && (
            <EditorPreview
              previewUrl={previewUrl}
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
          )}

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
        </div>
      }
      settings={
        file && orientedW > 0 ? (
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
        ) : undefined
      }
      actions={
        file && orientedW > 0 ? (
          <button
            type="button"
            onClick={handleSave}
            disabled={!canSave}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing ? t('imageEditor.actionSaving') : t('imageEditor.actionSave')}
          </button>
        ) : undefined
      }
      result={
        status !== 'idle' || result ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {result && status === 'success' && (
              <div className="space-y-[var(--space-3)]">
                <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-end sm:justify-between">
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
                </div>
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
        ) : undefined
      }
    />
  );
}

export default ImageEditorTool;
