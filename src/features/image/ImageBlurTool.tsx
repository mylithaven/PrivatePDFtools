import { AlertCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { BlurCanvas } from './blur/BlurCanvas';
import { BlurEffectControls, BlurSettingsPanel } from './blur/BlurSettingsPanel';
import { useImageBlurState } from './blur/useImageBlurState';

export interface ImageBlurToolProps {
  onBack: () => void;
}

export function ImageBlurTool({ onBack }: ImageBlurToolProps) {
  const { t } = useI18n();
  const {
    files,
    file,
    loadedImage,
    loadingImage,
    loadError,
    mpWarning,
    previewDimensions,
    mode,
    strength,
    regions,
    history,
    selectedId,
    selectedRegion,
    hasWeakEffect,
    outputFormat,
    quality,
    outputFilename,
    status,
    progress,
    statusMessage,
    result,
    isProcessing,
    setSelectedId,
    handleFilesChange,
    handleReset,
    handleModeSelect,
    handleStrengthChange,
    handleUndo,
    handleDeleteSelected,
    handleClearAll,
    beginRegionMove,
    addRegion,
    moveRegionPreview,
    commitRegionMove,
    updateOutputFormat,
    updateOutputFilename,
    updateQuality,
    handleExport,
  } = useImageBlurState();

  const renderApplyButton = (mobile: boolean) => (
    <button
      type="button"
      onClick={() => void handleExport(true)}
      disabled={isProcessing || regions.length === 0}
      className={`min-h-[44px] items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium text-white transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 ${
        mobile ? 'inline-flex w-full sm:w-auto' : 'hidden w-full lg:inline-flex'
      }`}
      style={{
        backgroundColor: 'var(--color-accent)',
        fontSize: 'var(--text-sm)',
        outlineColor: 'var(--color-accent)',
      }}
    >
      {isProcessing ? (
        <>
          <Loader2 size={18} className="animate-spin shrink-0" aria-hidden="true" />
          <span>{t('imageBlur.actionProcessing')}</span>
        </>
      ) : (
        <span>{t('imageBlur.actionApply')}</span>
      )}
    </button>
  );

  return (
    <ToolLayout
      title={t('imageBlur.title')}
      description={t('imageBlur.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={file || result ? handleReset : undefined}
      railSticky
      rail={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp"
            multiple={false}
            disabled={isProcessing}
            label={t('imageBlur.dropzone.choose')}
            hint={t('imageBlur.dropzone.hint')}
            showFileList={true}
          />

          {loadingImage && (
            <div
              className="flex items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <Loader2 size={16} className="animate-spin shrink-0" aria-hidden="true" />
              <span>{t('imageBlur.loadingPreview')}</span>
            </div>
          )}

          {loadError && (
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
              <span>{loadError}</span>
            </div>
          )}

          {mpWarning && (
            <div
              role="status"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-text)',
              }}
            >
              <AlertTriangle
                size={16}
                className="mt-0.5 shrink-0"
                style={{ color: 'var(--color-warning)' }}
                aria-hidden="true"
              />
              <span>{mpWarning.message}</span>
            </div>
          )}

          {loadedImage && (
            <>
              <BlurEffectControls
                mode={mode}
                strength={strength}
                regions={regions}
                selectedRegion={selectedRegion}
                selectedId={selectedId}
                hasWeakEffect={hasWeakEffect}
                canUndo={history.length > 0}
                isProcessing={isProcessing}
                onModeSelect={handleModeSelect}
                onStrengthChange={handleStrengthChange}
                onUndo={handleUndo}
                onDeleteSelected={handleDeleteSelected}
                onClearAll={handleClearAll}
              />

              <BlurSettingsPanel
                outputFormat={outputFormat}
                outputFilename={outputFilename}
                quality={quality}
                isProcessing={isProcessing}
                onOutputFormatChange={updateOutputFormat}
                onOutputFilenameChange={updateOutputFilename}
                onQualityChange={updateQuality}
              />

              <div className="hidden space-y-2 lg:block">
                {renderApplyButton(false)}
                {regions.length === 0 && (
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {t('imageBlur.drawFirstHint')}
                  </p>
                )}
              </div>
            </>
          )}

          {(status !== 'idle' || result) && (
            <div className="space-y-[var(--space-4)]">
              <ProcessingStatus state={status} progress={progress} message={statusMessage} />
              {result && status === 'success' && (
                <div
                  className="flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <div className="min-w-0 space-y-0.5 text-[var(--text-sm)]">
                    <p className="font-medium" style={{ color: 'var(--color-text)' }}>
                      {result.name}
                    </p>
                    <p className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                      {result.width} × {result.height} px · {formatFileSize(result.blob.size)} ·{' '}
                      {(result.regionCount === 1
                        ? t('imageBlur.regionsAppliedOne')
                        : t('imageBlur.regionsAppliedMany')
                      ).replace('{count}', String(result.regionCount))}
                    </p>
                  </div>
                  <DownloadButton
                    blob={result.blob}
                    filename={result.name}
                    label={t('imageBlur.downloadAgain')}
                    showSize={true}
                    editableName
                  />
                </div>
              )}
            </div>
          )}
        </div>
      }
      main={
        loadedImage ? (
          <div className="min-w-0 space-y-[var(--space-4)]">
            <div
              role="note"
              className="flex items-start gap-[var(--space-3)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)] leading-relaxed"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-text)',
              }}
            >
              <AlertTriangle
                size={18}
                className="mt-0.5 shrink-0"
                style={{ color: 'var(--color-warning)' }}
                aria-hidden="true"
              />
              <p>
                <strong>{t('imageBlur.securityNoteTitle')}</strong>{' '}
                {t('imageBlur.securityNoteBefore')}{' '}
                <strong>{t('imageBlur.securityNoteBold')}</strong>{' '}
                {t('imageBlur.securityNoteAfter')}
              </p>
            </div>

            <BlurCanvas
              loadedImage={loadedImage}
              previewDimensions={previewDimensions}
              regions={regions}
              selectedId={selectedId}
              mode={mode}
              strength={strength}
              outputFormat={outputFormat}
              isProcessing={isProcessing}
              onSelectRegion={setSelectedId}
              onBeginRegionMove={beginRegionMove}
              onAddRegion={addRegion}
              onMoveRegionPreview={moveRegionPreview}
              onCommitRegionMove={commitRegionMove}
            />
          </div>
        ) : (
          <ToolEmptyPreview />
        )
      }
      mobileActions={loadedImage ? renderApplyButton(true) : undefined}
    />
  );
}

export default ImageBlurTool;
