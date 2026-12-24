import { AlertCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { FileDropzone } from '../../../components/FileDropzone';
import { ProcessingStatus } from '../../../components/ProcessingStatus';
import { ToolLayout } from '../../../components/ToolLayout';
import { formatFileSize } from '../../../lib';
import { PassportCropper } from './PassportCropper';
import { PassportSettingsPanel } from './PassportSettingsPanel';
import { PassportSheetPreview } from './PassportSheetPreview';
import { usePassportSheetState } from './usePassportSheetState';

export interface PassportPhotoSheetToolViewProps {
  onBack: () => void;
}

export function PassportPhotoSheetToolView({ onBack }: PassportPhotoSheetToolViewProps) {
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

  return (
    <ToolLayout
      title="Passport Photo Sheet"
      description="Crop one portrait to 35×45 mm, 2×2 inch, or a custom size and tile 6, 8, or 12 copies on a 300 DPI 4×6 inch or A4 sheet."
      onBack={onBack}
      backLabel="Image Tools"
      onReset={sourceImg || result ? handleReset : undefined}
      dropzone={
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
              <strong>Check the size your form requires.</strong> Print at <strong>Actual size / 100%</strong>{' '}
              (do not scale to fit) so the photos match exact millimetre dimensions.
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp"
            multiple={false}
            disabled={isProcessing}
            label={sourceImg ? 'Replace photo' : 'Choose a photo'}
            hint="Supports JPG, PNG, WebP, and BMP. Processed locally at 300 DPI."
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
              <span>Loading photo…</span>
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
        </div>
      }
      settings={
        sourceImg ? (
          <div className="space-y-[var(--space-6)]">
            <PassportCropper
              sourceImg={sourceImg}
              frameWidthMm={photoSizeMm.widthMm}
              frameHeightMm={photoSizeMm.heightMm}
              crop={crop}
              disabled={isProcessing}
              onCropChange={setCrop}
              onResetCrop={resetCrop}
            />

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

            <PassportSheetPreview
              sourceImg={sourceImg}
              options={options}
              layoutPreview={layoutPreview}
            />
          </div>
        ) : null
      }
      actions={
        sourceImg ? (
          <button
            type="button"
            onClick={() => void handleGenerate()}
            disabled={!canGenerate}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium text-white transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing ? (
              <>
                <Loader2 size={18} className="shrink-0 animate-spin" aria-hidden="true" />
                <span>Generating…</span>
              </>
            ) : (
              <span>Download {format.toUpperCase()} (300 DPI)</span>
            )}
          </button>
        ) : null
      }
      result={
        <>
          <ProcessingStatus state={status} progress={progress} message={statusMessage} />
          {result && status === 'success' && (
            <div
              className="mt-[var(--space-4)] flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:flex-row sm:items-center sm:justify-between"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="space-y-0.5 text-[var(--text-sm)]">
                <p className="font-medium" style={{ color: 'var(--color-text)' }}>
                  {result.name}
                </p>
                <p className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {result.placedCopies} copies · {result.widthPx} × {result.heightPx} px (300 DPI) ·{' '}
                  {formatFileSize(result.blob.size)}
                </p>
              </div>
              <DownloadButton
                blob={result.blob}
                filename={result.name}
                label="Download again"
                showSize={true}
              />
            </div>
          )}
        </>
      }
    />
  );
}
