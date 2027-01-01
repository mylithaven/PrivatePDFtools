import { AlertCircle, Loader2 } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { FileDropzone } from '../../../components/FileDropzone';
import { ProcessingStatus } from '../../../components/ProcessingStatus';
import { ToolLayout } from '../../../components/ToolLayout';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import { IdCardPreviewCanvas } from './IdCardPreviewCanvas';
import { IdCardSettingsPanel } from './IdCardSettingsPanel';
import { useIdCardMergerState } from './useIdCardMergerState';

// Note: kept under src/features/image/idCardMerger/; thin wrapper at src/features/image/IdCardMergerTool.tsx re-exports this.
export interface IdCardMergerToolViewProps {
  onBack: () => void;
}

export function IdCardMergerToolView({ onBack }: IdCardMergerToolViewProps) {
  const { t } = useI18n();
  const {
    frontFiles,
    backFiles,
    frontImg,
    backImg,
    loadingSlot,
    loadError,
    layout,
    sizing,
    marginMm,
    gapMm,
    purposeText,
    showCardBorders,
    format,
    options,
    layoutPreview,
    status,
    progress,
    statusMessage,
    result,
    isProcessing,
    canGenerate,
    handleFrontFilesChange,
    handleBackFilesChange,
    handleSwapSides,
    handleInsertTemplate,
    handleReset,
    setLayout,
    setSizing,
    setMarginMm,
    setGapMm,
    setPurposeText,
    setShowCardBorders,
    setFormat,
    handleGenerate,
  } = useIdCardMergerState();

  const hasAny = Boolean(frontImg || backImg || result);

  return (
    <ToolLayout
      title={t('idCardMerger.title')}
      description={t('idCardMerger.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={hasAny ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div className="grid min-w-0 grid-cols-1 gap-[var(--space-4)] lg:grid-cols-2">
            <div className="min-w-0 space-y-[var(--space-2)]">
              <p className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                {t('idCardMerger.frontHeading')}
              </p>
              <FileDropzone
                files={frontFiles}
                onFilesChange={handleFrontFilesChange}
                accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp"
                multiple={false}
                disabled={isProcessing}
                label={frontImg ? t('idCardMerger.frontReplace') : t('idCardMerger.frontChoose')}
                hint={t('idCardMerger.fileHint')}
                showFileList={true}
              />
            </div>

            <div className="min-w-0 space-y-[var(--space-2)]">
              <p className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                {t('idCardMerger.backHeading')}
              </p>
              <FileDropzone
                files={backFiles}
                onFilesChange={handleBackFilesChange}
                accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp"
                multiple={false}
                disabled={isProcessing}
                label={backImg ? t('idCardMerger.backReplace') : t('idCardMerger.backChoose')}
                hint={t('idCardMerger.fileHint')}
                showFileList={true}
              />
            </div>
          </div>

          {loadingSlot && (
            <div
              className="flex items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <Loader2 size={16} className="shrink-0 animate-spin" aria-hidden="true" />
              <span>
                {loadingSlot === 'front'
                  ? t('idCardMerger.loadingFront')
                  : t('idCardMerger.loadingBack')}
              </span>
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
        frontImg || backImg ? (
          <div className="space-y-[var(--space-6)]">
            <IdCardSettingsPanel
              layout={layout}
              sizing={sizing}
              marginMm={marginMm}
              gapMm={gapMm}
              purposeText={purposeText}
              showCardBorders={showCardBorders}
              format={format}
              hasBothImages={Boolean(frontImg && backImg)}
              disabled={isProcessing}
              onLayoutChange={setLayout}
              onSizingChange={setSizing}
              onMarginChange={setMarginMm}
              onGapChange={setGapMm}
              onPurposeTextChange={setPurposeText}
              onInsertTemplate={handleInsertTemplate}
              onShowCardBordersChange={setShowCardBorders}
              onFormatChange={setFormat}
              onSwapSides={handleSwapSides}
            />

            <IdCardPreviewCanvas
              frontImg={frontImg}
              backImg={backImg}
              options={options}
              layoutPreview={layoutPreview}
            />
          </div>
        ) : null
      }
      actions={
        frontImg || backImg ? (
          <div className="flex flex-wrap items-center gap-[var(--space-3)]">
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
                  <span>{t('idCardMerger.actionBusy')}</span>
                </>
              ) : (
                <span>
                  {t('idCardMerger.actionIdle').replace('{format}', format.toUpperCase())}
                </span>
              )}
            </button>

            {(!frontImg || !backImg) && (
              <span className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
                {t('idCardMerger.needBothHint')}
              </span>
            )}
          </div>
        ) : null
      }
      result={
        <>
          <ProcessingStatus state={status} progress={progress} message={statusMessage} />
          {result && status === 'success' && (
            <div
              className="mt-[var(--space-4)] flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)] lg:flex-row lg:items-end lg:justify-between"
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
                  {result.pageWidthMm} × {result.pageHeightMm} mm · {result.widthPx} × {result.heightPx} px ·{' '}
                  {formatFileSize(result.blob.size)}
                </p>
              </div>
              <DownloadButton
                blob={result.blob}
                filename={result.name}
                label={t('idCardMerger.downloadAgain')}
                showSize={true}
                editableName
              />
            </div>
          )}
        </>
      }
    />
  );
}
