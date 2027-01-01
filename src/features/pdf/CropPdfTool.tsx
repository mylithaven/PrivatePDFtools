import { AlertCircle, FileText, Info } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { CropCanvas } from './crop/CropCanvas';
import { CropPresetButtons } from './crop/CropPresetButtons';
import { PageRangePanel } from './crop/PageRangePanel';
import { useCropPdfState } from './crop/useCropPdfState';

export interface CropPdfToolProps {
  onBack: () => void;
}

export function CropPdfTool({ onBack }: CropPdfToolProps) {
  const { t } = useI18n();
  const {
    files,
    file,
    needsPassword,
    passwordError,
    metaError,
    currentPage,
    totalPages,
    pagePreview,
    pageLoading,
    cropBox,
    applyMode,
    rangeInput,
    outputFilename,
    status,
    progress,
    statusMessage,
    downloadBlob,
    downloadName,
    croppedCount,
    isProcessing,
    loadPage,
    handleFilesChange,
    handlePageChange,
    updateCropBox,
    updateApplyMode,
    updateRangeInput,
    updateOutputFilename,
    handleCropPdf,
    handleReset,
  } = useCropPdfState();

  return (
    <ToolLayout
      title={t('cropPdf.title')}
      description={t('cropPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={file || downloadBlob ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div
            role="note"
            className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <Info
              size={15}
              strokeWidth={1.75}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              {t('cropPdf.infoBeforeCode')}
              <code>CropBox</code>
              {t('cropPdf.infoAfterCode')}
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? t('cropPdf.dropzone.replace') : t('cropPdf.dropzone.choose')}
            hint={t('cropPdf.dropzone.hint')}
          />

          {file && (
            <div
              className="flex items-center gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {metaError ? (
                  <AlertCircle
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-error)' }}
                    aria-hidden="true"
                  />
                ) : (
                  <FileText
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className="truncate font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {file.name}
                </p>
                <p
                  className="mt-0.5 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {formatFileSize(file.size)}
                  {totalPages > 0 && (
                    <>
                      {' · '}
                      {totalPages} {t(totalPages === 1 ? 'cropPdf.pageSingular' : 'cropPdf.pagePlural')}
                    </>
                  )}
                </p>
                {metaError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {metaError}
                  </p>
                )}
              </div>
            </div>
          )}

          {file && needsPassword && (
            <div className="max-w-xl">
              <PdfPasswordPrompt
                error={passwordError}
                busy={pageLoading}
                note={t('cropPdf.passwordNote')}
                onSubmit={(pwd) => void loadPage(file, 1, pwd)}
              />
            </div>
          )}
        </div>
      }
      settings={
        pageLoading || pagePreview ? (
          <div className="space-y-[var(--space-6)]">
            <CropPresetButtons
              isProcessing={isProcessing}
              pageLoading={pageLoading}
              currentPage={currentPage}
              totalPages={totalPages}
              onSelectCropBox={updateCropBox}
              onPageChange={handlePageChange}
            />

            <CropCanvas
              currentPage={currentPage}
              pagePreview={pagePreview}
              pageLoading={pageLoading}
              cropBox={cropBox}
              onCropBoxChange={updateCropBox}
            />

            <PageRangePanel
              applyMode={applyMode}
              rangeInput={rangeInput}
              outputFilename={outputFilename}
              totalPages={totalPages}
              isProcessing={isProcessing}
              onApplyModeChange={updateApplyMode}
              onRangeInputChange={updateRangeInput}
              onOutputFilenameChange={updateOutputFilename}
            />
          </div>
        ) : undefined
      }
      actions={
        <button
          type="button"
          onClick={() => void handleCropPdf()}
          disabled={!file || !pagePreview || isProcessing}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {isProcessing ? t('cropPdf.actionCropping') : t('cropPdf.actionCrop')}
        </button>
      }
      result={
        status !== 'idle' || downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {downloadBlob && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] lg:flex-row lg:items-end lg:justify-between">
                <p
                  className="min-w-0 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {downloadName} · {formatFileSize(downloadBlob.size)}
                  {croppedCount !== null && (
                    <>
                      {' · '}
                      {t(croppedCount === 1 ? 'cropPdf.croppedCountOne' : 'cropPdf.croppedCountMany').replace(
                        '{count}',
                        String(croppedCount)
                      )}
                    </>
                  )}
                </p>
                <DownloadButton
                  blob={downloadBlob}
                  filename={downloadName}
                  label={t('cropPdf.downloadPdf')}
                  editableName
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default CropPdfTool;
