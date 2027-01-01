import { AlertCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { FileDropzone } from '../../../components/FileDropzone';
import { ProcessingStatus } from '../../../components/ProcessingStatus';
import { ToolEmptyPreview, ToolLayout } from '../../../components/ToolLayout';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import { PassportCropper } from './PassportCropper';
import { PassportSettingsPanel } from './PassportSettingsPanel';
import { PassportSheetPreview } from './PassportSheetPreview';
import { usePassportSheetState } from './usePassportSheetState';

export interface PassportPhotoSheetToolViewProps {
  onBack: () => void;
}

export function PassportPhotoSheetToolView({ onBack }: PassportPhotoSheetToolViewProps) {
  const { t } = useI18n();
  const {
    files,
    sourceImg,
    loadingImage,
    loadError,
    presetId,
    customWidthMm,
    customHeightMm,
    photoSizeMm,
    sheetId,
    copies,
    cutGuides,
    format,
    crop,
    options,
    layoutPreview,
    status,
    progress,
    statusMessage,
    result,
    isProcessing,
    canGenerate,
    handleFilesChange,
    handleReset,
    handleGenerate,
    setPresetId,
    setCustomWidthMm,
    setCustomHeightMm,
    setSheetId,
    setCopies,
    setCutGuides,
    setFormat,
    setCrop,
    resetCrop,
  } = usePassportSheetState();

  const renderGenerateButton = (mobile: boolean) => (
    <button
      type="button"
      onClick={() => void handleGenerate()}
      disabled={!canGenerate}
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
          <Loader2 size={18} className="shrink-0 animate-spin" aria-hidden="true" />
          <span>{t('passportSheet.actionBusy')}</span>
        </>
      ) : (
        <span>
          {t('passportSheet.actionIdle').replace('{format}', format.toUpperCase())}
        </span>
      )}
    </button>
  );

  return (
    <ToolLayout
      title={t('passportSheet.title')}
      description={t('passportSheet.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={sourceImg || result ? handleReset : undefined}
      railSticky
      rail={
        <div className="space-y-[var(--space-4)]">
          <div
            role="note"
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
            <p>
              <strong>{t('passportSheet.printNoteStrong')}</strong>{' '}
              {t('passportSheet.printNoteBeforeStrong')}{' '}
              <strong>{t('passportSheet.printNotePrintScaleStrong')}</strong>{' '}
              {t('passportSheet.printNoteAfterStrong')}
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp"
            multiple={false}
            disabled={isProcessing}
            label={sourceImg ? t('passportSheet.dropzone.replace') : t('passportSheet.dropzone.choose')}
            hint={t('passportSheet.dropzone.hint')}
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
              <Loader2 size={16} className="shrink-0 animate-spin" aria-hidden="true" />
              <span>{t('passportSheet.loadingImage')}</span>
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

          {sourceImg && (
            <div
              className="space-y-[var(--space-5)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <PassportSettingsPanel
                presetId={presetId}
                customWidthMm={customWidthMm}
                customHeightMm={customHeightMm}
                sheetId={sheetId}
                copies={copies}
                cutGuides={cutGuides}
                format={format}
                disabled={isProcessing}
                onPresetChange={setPresetId}
                onCustomWidthChange={setCustomWidthMm}
                onCustomHeightChange={setCustomHeightMm}
                onSheetChange={setSheetId}
                onCopiesChange={setCopies}
                onCutGuidesChange={setCutGuides}
                onFormatChange={setFormat}
              />

              {renderGenerateButton(false)}
            </div>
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
                      {t('passportSheet.resultSummary')
                        .replace('{count}', String(result.placedCopies))
                        .replace('{w}', String(result.widthPx))
                        .replace('{h}', String(result.heightPx))}{' '}
                      · {formatFileSize(result.blob.size)}
                    </p>
                  </div>
                  <DownloadButton
                    blob={result.blob}
                    filename={result.name}
                    label={t('passportSheet.downloadAgain')}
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
        sourceImg ? (
          <div
            className="grid min-w-0 grid-cols-1 gap-[var(--space-6)] rounded-[var(--radius-lg)] border p-[var(--space-4)] md:p-[var(--space-5)] xl:grid-cols-[minmax(260px,300px)_minmax(0,1fr)] xl:items-start"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <PassportCropper
              sourceImg={sourceImg}
              frameWidthMm={photoSizeMm.widthMm}
              frameHeightMm={photoSizeMm.heightMm}
              crop={crop}
              disabled={isProcessing}
              onCropChange={setCrop}
              onResetCrop={resetCrop}
            />

            <PassportSheetPreview
              sourceImg={sourceImg}
              options={options}
              layoutPreview={layoutPreview}
            />
          </div>
        ) : (
          <ToolEmptyPreview />
        )
      }
      mobileActions={sourceImg ? renderGenerateButton(true) : undefined}
    />
  );
}
