import {
  AlertCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Loader2,
  Type,
} from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { LogoWatermarkPanel } from './watermark/LogoWatermarkPanel';
import { OutputOptionsPanel } from './watermark/OutputOptionsPanel';
import { PositionGrid } from './watermark/PositionGrid';
import { ResultList } from './watermark/ResultList';
import { TextWatermarkPanel } from './watermark/TextWatermarkPanel';
import { useImageWatermarkState } from './watermark/useImageWatermarkState';

export interface ImageWatermarkToolProps {
  onBack: () => void;
}

export function ImageWatermarkTool({ onBack }: ImageWatermarkToolProps) {
  const { t } = useI18n();
  const {
    files,
    previewIndex,
    previewImage,
    previewLoading,
    previewError,
    mpWarning,
    mode,
    text,
    color,
    logoFiles,
    logoImage,
    logoPreviewUrl,
    logoError,
    position,
    sizePercent,
    opacityPercent,
    marginPercent,
    rotationDeg,
    outputFormat,
    sizeMode,
    quality,
    targetValue,
    targetUnit,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    batchResult,
    isProcessing,
    canApply,
    isTargetMode,
    canvasRef,
    handleFilesChange,
    handleLogoChange,
    handleModeChange,
    updateText,
    updateColor,
    updatePosition,
    selectTilePosition,
    updateSizePercent,
    updateOpacityPercent,
    updateRotationDeg,
    updateMarginPercent,
    updateOutputFormat,
    updateSizeMode,
    updateQuality,
    updateTargetValue,
    updateTargetUnit,
    handlePrevPreview,
    handleNextPreview,
    handleApply,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  } = useImageWatermarkState();

  return (
    <ToolLayout
      title={t('imageWatermark.title')}
      description={t('imageWatermark.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={files.length > 0 || batchResult ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp"
            multiple={true}
            disabled={isProcessing}
            label={t('imageWatermark.dropzone.label')}
            hint={t('imageWatermark.dropzone.hint')}
            showFileList={true}
          />

          {previewLoading && (
            <div
              className="flex items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <Loader2 size={16} className="animate-spin shrink-0" aria-hidden="true" />
              <span>{t('imageWatermark.previewLoading')}</span>
            </div>
          )}

          {previewError && (
            <div
              role="alert"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                borderColor: 'var(--color-error)',
                color: 'var(--color-error)',
              }}
            >
              <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{previewError}</span>
            </div>
          )}

          {mpWarning && (
            <div
              role="status"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-warning)',
              }}
            >
              <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{mpWarning.message}</span>
            </div>
          )}
        </div>
      }
      settings={
        files.length > 0 ? (
          <div className="space-y-[var(--space-5)]">
            <div
              className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex flex-wrap gap-[var(--space-2)]">
                <button
                  type="button"
                  onClick={() => handleModeChange('text')}
                  disabled={isProcessing}
                  className="inline-flex min-h-[44px] items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors"
                  style={{
                    backgroundColor: mode === 'text' ? 'var(--color-accent)' : 'var(--color-bg)',
                    borderColor: mode === 'text' ? 'var(--color-accent)' : 'var(--color-border)',
                    color: mode === 'text' ? '#ffffff' : 'var(--color-text)',
                  }}
                  aria-pressed={mode === 'text'}
                >
                  <Type size={16} aria-hidden="true" />
                  <span>{t('imageWatermark.mode.text')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleModeChange('logo')}
                  disabled={isProcessing}
                  className="inline-flex min-h-[44px] items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors"
                  style={{
                    backgroundColor: mode === 'logo' ? 'var(--color-accent)' : 'var(--color-bg)',
                    borderColor: mode === 'logo' ? 'var(--color-accent)' : 'var(--color-border)',
                    color: mode === 'logo' ? '#ffffff' : 'var(--color-text)',
                  }}
                  aria-pressed={mode === 'logo'}
                >
                  <ImageIcon size={16} aria-hidden="true" />
                  <span>{t('imageWatermark.mode.logo')}</span>
                </button>
              </div>

              {mode === 'text' ? (
                <TextWatermarkPanel
                  text={text}
                  color={color}
                  disabled={isProcessing}
                  onTextChange={updateText}
                  onColorChange={updateColor}
                />
              ) : (
                <LogoWatermarkPanel
                  logoFiles={logoFiles}
                  logoPreviewUrl={logoPreviewUrl}
                  logoError={logoError}
                  disabled={isProcessing}
                  onLogoChange={handleLogoChange}
                />
              )}
            </div>

            <PositionGrid
              position={position}
              sizePercent={sizePercent}
              opacityPercent={opacityPercent}
              rotationDeg={rotationDeg}
              marginPercent={marginPercent}
              disabled={isProcessing}
              onSelectPosition={updatePosition}
              onSelectTile={selectTilePosition}
              onSizeChange={updateSizePercent}
              onOpacityChange={updateOpacityPercent}
              onRotationChange={updateRotationDeg}
              onMarginChange={updateMarginPercent}
            />

            {previewImage && (
              <div
                className="space-y-[var(--space-2)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div
                  className="flex flex-wrap items-center justify-between gap-2 text-[var(--text-xs)]"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  <span className="truncate font-medium" style={{ color: 'var(--color-text)' }}>
                    {t('imageWatermark.previewHeader')
                      .replace('{name}', previewImage.name)
                      .replace('{w}', String(previewImage.width))
                      .replace('{h}', String(previewImage.height))}
                  </span>
                  {files.length > 1 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={t('imageWatermark.prevPreviewAria')}
                        onClick={handlePrevPreview}
                        disabled={previewIndex === 0}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-40"
                        style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                      >
                        <ChevronLeft size={16} aria-hidden="true" />
                      </button>
                      <span className="tabular-nums">
                        {previewIndex + 1} / {files.length}
                      </span>
                      <button
                        type="button"
                        aria-label={t('imageWatermark.nextPreviewAria')}
                        onClick={handleNextPreview}
                        disabled={previewIndex >= files.length - 1}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-40"
                        style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                      >
                        <ChevronRight size={16} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
                <div
                  className="flex justify-center overflow-hidden rounded-[var(--radius-md)]"
                  style={{ backgroundColor: 'var(--color-bg)' }}
                >
                  <canvas
                    ref={canvasRef}
                    className="block max-h-[60vh] max-w-full h-auto w-auto"
                    aria-label={t('imageWatermark.previewCanvasAria')}
                  />
                </div>
              </div>
            )}

            <OutputOptionsPanel
              outputFormat={outputFormat}
              sizeMode={sizeMode}
              quality={quality}
              targetValue={targetValue}
              targetUnit={targetUnit}
              disabled={isProcessing}
              onFormatChange={updateOutputFormat}
              onSizeModeChange={updateSizeMode}
              onQualityChange={updateQuality}
              onTargetValueChange={updateTargetValue}
              onTargetUnitChange={updateTargetUnit}
            />
          </div>
        ) : null
      }
      actions={
        files.length > 0 ? (
          <div className="flex flex-wrap items-center gap-[var(--space-3)]">
            <button
              type="button"
              onClick={() => void handleApply()}
              disabled={!canApply}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                fontSize: 'var(--text-sm)',
              }}
            >
              {isProcessing ? (
                <>
                  <Loader2 size={18} className="animate-spin shrink-0" aria-hidden="true" />
                  <span>{t('imageWatermark.actionBusy')}</span>
                </>
              ) : (
                <span>
                  {files.length === 1
                    ? t('imageWatermark.actionSingle')
                    : t('imageWatermark.actionMultiple').replace('{count}', String(files.length))}
                </span>
              )}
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
            {mode === 'logo' && !logoImage && (
              <span className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
                {t('imageWatermark.needLogoHint')}
              </span>
            )}
          </div>
        ) : null
      }
      result={
        <ResultList
          status={status}
          progress={progress}
          statusMessage={statusMessage}
          batchResult={batchResult}
          downloadMode={downloadMode}
          isTargetMode={isTargetMode}
          onDownloadModeChange={setDownloadMode}
          onDownloadAllSeparately={handleDownloadAllSeparately}
        />
      }
    />
  );
}

export default ImageWatermarkTool;
